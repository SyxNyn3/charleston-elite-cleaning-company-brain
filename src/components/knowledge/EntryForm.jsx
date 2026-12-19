import { useEffect, useState } from "react";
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
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { CATEGORIES } from "@/lib/knowledge";

const EMPTY = {
  title: "",
  category: "Services",
  content: "",
  keywords: "",
  needs_confirmation: false,
  public_visible: false,
};

export default function EntryForm({ open, onOpenChange, entry, onSave }) {
  const [values, setValues] = useState(EMPTY);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open) return;
    setValues(
      entry
        ? {
            title: entry.title ?? "",
            category: entry.category ?? "Services",
            content: entry.content ?? "",
            keywords: entry.keywords ?? "",
            needs_confirmation: !!entry.needs_confirmation,
            public_visible: !!entry.public_visible,
          }
        : EMPTY,
    );
  }, [open, entry]);

  const set = (key, value) => setValues((current) => ({ ...current, [key]: value }));
  const valid = values.title.trim() && values.content.trim();

  const submit = async (event) => {
    event.preventDefault();
    if (!valid || saving) return;
    setSaving(true);
    try {
      const ok = await onSave({
        title: values.title.trim(),
        category: values.category,
        content: values.content.trim(),
        keywords: values.keywords.trim(),
        needs_confirmation: values.needs_confirmation,
        public_visible: values.public_visible,
      });
      if (ok !== false) onOpenChange(false);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-heading text-lg font-extrabold tracking-tight">
            {entry ? "Edit entry" : "New knowledge entry"}
          </DialogTitle>
          <DialogDescription>
            Only what is written here can be answered in chat. Keep it to confirmed facts.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={submit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="entry-title">Title</Label>
            <Input
              id="entry-title"
              value={values.title}
              onChange={(event) => set("title", event.target.value)}
              placeholder="e.g. Move-in / move-out cleaning"
              maxLength={120}
            />
          </div>

          <div className="space-y-1.5">
            <Label>Category</Label>
            <Select value={values.category} onValueChange={(value) => set("category", value)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {CATEGORIES.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="entry-content">What the brain should say</Label>
            <Textarea
              id="entry-content"
              value={values.content}
              onChange={(event) => set("content", event.target.value)}
              rows={5}
              maxLength={2000}
              placeholder="Plain facts. No prices unless they are confirmed."
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="entry-keywords">Keywords (optional)</Label>
            <Input
              id="entry-keywords"
              value={values.keywords}
              onChange={(event) => set("keywords", event.target.value)}
              placeholder="move out, moving, end of lease"
              maxLength={200}
            />
          </div>

          <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-3">
            <div>
              <p className="text-[13px] font-semibold text-slate-800">Confirm with Neide</p>
              <p className="text-[11.5px] text-slate-500">Marks a demo placeholder that still needs her sign-off.</p>
            </div>
            <Switch
              checked={values.needs_confirmation}
              onCheckedChange={(checked) => set("needs_confirmation", checked)}
            />
          </div>

          <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-3">
            <div>
              <p className="text-[13px] font-semibold text-slate-800">Show on public website</p>
              <p className="text-[11.5px] text-slate-500">
                Puts this entry on the customer site. Team procedures stay off.
              </p>
            </div>
            <Switch
              checked={values.public_visible}
              onCheckedChange={(checked) => set("public_visible", checked)}
            />
          </div>

          <DialogFooter className="gap-2 pt-1">
            <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={!valid || saving} className="bg-sky-600 hover:bg-sky-700">
              {saving ? "Saving…" : entry ? "Save changes" : "Add entry"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}