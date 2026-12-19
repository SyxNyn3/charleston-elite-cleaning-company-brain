import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireUser } from "@/lib/auth-middleware";

export const CATEGORIES = ["Services", "Area", "Booking", "Offers", "Team"];

const ANSWER_SCHEMA = {
  type: "object",
  properties: {
    answered: { type: "boolean" },
    category: { type: "string", enum: [...CATEGORIES, "Unknown"] },
    answer: { type: "string" },
    source: { type: "string" },
  },
  required: ["answered", "category", "answer", "source"],
};

const PRICE = /\$\s?\d[\d,.]*/g;
const normalizePrice = (value) => value.replace(/\s/g, "");

async function logGap(base44, question) {
  const questionKey = question
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const existing = await base44.asServiceRole.entities.Gap.filter({ question_key: questionKey }, { limit: 1 });
  const hit = existing?.items?.[0];

  if (hit) {
    await base44.asServiceRole.entities.Gap.update(hit.id, {
      times_asked: (hit.times_asked || 1) + 1,
      question,
    });
    return;
  }

  await base44.asServiceRole.entities.Gap.create({
    question,
    question_key: questionKey,
    status: "open",
    times_asked: 1,
  });
}

export const askBrain = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(z.object({ question: z.string().trim().min(2).max(500) }))
  .handler(async ({ data, context }) => {
    const base44 = context.getBase44();
    const entries = (await base44.asServiceRole.entities.KnowledgeEntry.list()).filter((e) => e.title && e.content);

    if (!entries.length) {
      await logGap(base44, data.question);
      return { answered: false, category: null, answer: "", source: null, needsConfirmation: false };
    }

    const kb = entries
      .map((e) => `- [${e.category}] ${e.title}${e.keywords ? ` (keywords: ${e.keywords})` : ""}: ${e.content}`)
      .join("\n");

    const result = await base44.asServiceRole.integrations.Core.InvokeLLM({
      prompt: `You are the "Company Brain" for Charleston Elite Cleaning, a family-run residential and commercial cleaning company in South Carolina. You answer questions from the cleaning team.

KNOWLEDGE BASE — the only facts you may use:
${kb}

HOW TO ANSWER
- Use ONLY facts written in the knowledge base above. Never add outside knowledge, assumptions, or general cleaning advice.
- Answer in one to three short, warm, plain sentences.
- Never state a price, rate, fee, or cost that is not written word-for-word in the knowledge base. If asked what a service costs, say prices are quoted per home and to message for a free quote.
- Choose the single best category for the answer from: Services, Area, Booking, Offers, Team.
- Set "source" to the title of the knowledge base entry you answered from.
- If the knowledge base does not contain the answer, set answered to false, category to "Unknown", answer to "" and source to "".

TEAM MEMBER QUESTION: ${data.question}`,
      response_json_schema: ANSWER_SCHEMA,
    });

    const parsed = result && typeof result === "object" ? result : {};
    const answer = typeof parsed.answer === "string" ? parsed.answer.trim() : "";

    // Guardrail: refuse any money figure that is not literally in the knowledge base.
    const knownPrices = new Set((kb.match(PRICE) ?? []).map(normalizePrice));
    const inventedPrice = (answer.match(PRICE) ?? []).some((price) => !knownPrices.has(normalizePrice(price)));

    const answered = parsed.answered === true && answer.length > 0 && !inventedPrice && CATEGORIES.includes(parsed.category);

    if (!answered) {
      await logGap(base44, data.question);
      return { answered: false, category: null, answer: "", source: null, needsConfirmation: false };
    }

    const source = typeof parsed.source === "string" && parsed.source.trim() ? parsed.source.trim() : null;
    const matched = source ? entries.find((entry) => entry.title === source) : null;

    return {
      answered: true,
      category: parsed.category,
      answer,
      source,
      needsConfirmation: !!matched?.needs_confirmation,
    };
  });

const publicEntry = (entry) => ({ title: entry.title, category: entry.category, content: entry.content });

/**
 * The public website's only content source: knowledge entries explicitly flagged for it.
 * Team procedures are never flagged, so they can never reach a visitor.
 */
export const getPublicSite = createServerFn({ method: "GET" }).handler(async ({ context }) => {
  const page = await context
    .getBase44()
    .asServiceRole.entities.KnowledgeEntry.filter({ public_visible: true }, { limit: 100 });

  const entries = page?.items ?? [];
  const inCategory = (category) => entries.filter((entry) => entry.category === category).map(publicEntry);

  return {
    about: inCategory("Team"),
    services: inCategory("Services"),
    area: inCategory("Area"),
    offers: inCategory("Offers"),
    booking: inCategory("Booking"),
  };
});

const QuoteInput = z.object({
  name: z.string().trim().min(1).max(80),
  contact: z.string().trim().min(3).max(120),
  city: z.string().trim().max(60).optional().default(""),
  service: z.string().trim().max(80).optional().default(""),
  home_size: z.string().trim().max(80).optional().default(""),
  timing: z.string().trim().max(120).optional().default(""),
  notes: z.string().trim().max(1000).optional().default(""),
});

/**
 * Deliberately public: customers never need an account. Input is bounded and the only
 * effect is creating a new request — nothing existing is read or changed.
 */
export const submitQuoteRequest = createServerFn({ method: "POST" })
  .validator(QuoteInput)
  .handler(async ({ data, context }) => {
    await context.getBase44().asServiceRole.entities.QuoteRequest.create({ ...data, status: "New" });
    return { ok: true };
  });

const redactRequest = (request) => ({
  id: request.id,
  created_date: request.created_date,
  city: request.city,
  service: request.service,
  home_size: request.home_size,
  timing: request.timing,
  status: request.status,
  name: null,
  contact: null,
  notes: "",
});

/** The inbox: the owner sees contact details, everyone else sees the work without them. */
export const listQuoteRequests = createServerFn({ method: "GET" })
  .middleware([requireUser])
  .handler(async ({ context }) => {
    const isOwner = context.user?.role === "admin";
    const page = await context
      .getBase44()
      .asServiceRole.entities.QuoteRequest.list({ sort: "-created_date", limit: 200 });
    const requests = page?.items ?? [];
    return { isOwner, requests: isOwner ? requests : requests.map(redactRequest) };
  });

/** Only the owner moves a request along its pipeline. */
export const updateQuoteStatus = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator(z.object({ id: z.string().min(1), status: z.enum(["New", "Contacted", "Booked", "Done"]) }))
  .handler(async ({ data, context }) => {
    if (context.user?.role !== "admin") {
      const error = new Error("Only the owner can move quote requests.");
      error.status = 403;
      throw error;
    }
    await context.getBase44().asServiceRole.entities.QuoteRequest.update(data.id, { status: data.status });
    return { ok: true };
  });