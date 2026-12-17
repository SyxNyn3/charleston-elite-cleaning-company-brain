import { useEffect, useState } from "react";
import { toast } from "sonner";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { CATEGORIES } from "@/lib/knowledge";

const capitalize = (text = "") => (text ? text.charAt(0).toUpperCase() + text.slice(1) : "");

export default function GapToEntryDialog({ gap, open, onOpenChange, onConverted }) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Services");
  const [content, setContent] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open || !gap) return;
    setTitle(capitalize(gap.question).replace(/\?$/, ""));
    setCategory("Services");
    setContent("");
  }, [open, gap]);

  const submit = async (event) => {
    event.preventDefault();
    if (!gap || !title.trim() || !content.trim() || saving) return;
    setSaving(true);
    try {
      await base44.entities.KnowledgeEntry.create({
        title: title.trim(),
        category,
        content: content.trim(),
        keywords: "",
        needs_confirmation: false,
      });
      await base44.entities.Gap.update(gap.id, { status: "converted" });
      toast.success("Added to the brain");
      onConverted();
      onOpenChange(false);
    } catch {
      toast.error("That didn't save. Try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-heading text-lg font-extrabold tracking-tight">Turn gap into entry</DialogTitle>
          <DialogDescription>
            Write the confirmed answer. From then on the brain can reply to “{gap?.question}”.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={submit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="gap-title">Title</Label>
            <Input id="gap-title" value={title} onChange={(event) => setTitle(event.target.value)} maxLength={120} />
          </div>

          <div className="space-y-1.5">
            <Label>Category</Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {CATEGORIES.map((name) => (
                  <SelectItem key={name} value={name}>
                    {name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="gap-content">The confirmed answer</Label>
            <Textarea
              id="gap-content"
              value={content}
              onChange={(event) => setContent(event.target.value)}
              rows={5}
              maxLength={2000}
              placeholder="Only what Neide has confirmed — no prices unless they're approved."
            />
          </div>

          <DialogFooter className="gap-2 pt-1">
            <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={!title.trim() || !content.trim() || saving}
              className="bg-sky-600 hover:bg-sky-700"
            >
              {saving ? "Saving…" : "Add to knowledge"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}