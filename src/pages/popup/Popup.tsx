
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function Popup() {
  return (
    <div className="w-[480px] p-3 bg-teal-100">
      <Card className="rounded-2xl">
        <CardContent className="p-4 space-y-3">
          <h1 className="text-2xl font-semibold text-red-500">Hello from Popup</h1>
          <p className="text-sm text-muted-foreground">
            React + Tailwind + shadcn/ui
          </p>
          <Button>Do a thing</Button>
        </CardContent>
      </Card>
    </div>
  );
}
