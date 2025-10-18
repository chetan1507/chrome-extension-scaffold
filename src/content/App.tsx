import { useState } from "react";
import "./content.css"; // ensures Tailwind classes are included in this chunk
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export default function App() {
  const [open, setOpen] = useState(true);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <Button
        className="fixed bottom-4 right-4 z-[2147483647]"
        onClick={() => setOpen(true)}
      >
        Open Modal
      </Button>
      <DialogContent className="sm:max-w-[520px]">
        <DialogHeader>
          <DialogTitle className="text-lg">Page Overlay Modal</DialogTitle>
        </DialogHeader>
        <div className="space-y-3">
          <p className="text-sm text-muted-foreground">
            This UI is injected via a content script, isolated in a shadow DOM.
          </p>
          <Button onClick={() => setOpen(false)}>Close</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
