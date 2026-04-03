import { useDraggable } from "@dnd-kit/core";
import { PALETTE_SNIPPETS } from "@/lib/snippets";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

function DraggableItem({
  id,
  label,
  description,
}: {
  id: string;
  label: string;
  description: string;
}) {
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({ id });

  const style = transform
    ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` }
    : undefined;

  return (
    <button
      ref={setNodeRef}
      type="button"
      style={style}
      {...listeners}
      {...attributes}
      className={cn(
        "flex w-full flex-col gap-0.5 rounded-md border border-border bg-background px-2.5 py-2 text-left text-sm transition-colors hover:bg-accent/50",
        isDragging && "cursor-grabbing opacity-60 ring-1 ring-ring",
        !isDragging && "cursor-grab",
      )}
    >
      <span className="font-medium leading-tight text-foreground">{label}</span>
      <span className="text-[11px] leading-snug text-muted-foreground">
        {description}
      </span>
    </button>
  );
}

export function SidebarPalette() {
  return (
    <Card className="border-border/80 shadow-none">
      <CardHeader className="p-3 pb-0">
        <CardTitle className="text-xs font-medium text-muted-foreground">
          Blocks
        </CardTitle>
        <p className="pt-1 text-[11px] leading-snug text-muted-foreground">
          Drag onto canvas. Inserts before{" "}
          <code className="rounded bg-muted px-1 py-0.5">&lt;/body&gt;</code>.
        </p>
      </CardHeader>
      <CardContent className="p-3 pt-2">
        <ScrollArea className="h-[280px]">
          <div className="flex flex-col gap-2 pr-3">
            {PALETTE_SNIPPETS.map((s) => (
              <DraggableItem
                key={s.id}
                id={`palette:${s.id}`}
                label={s.label}
                description={s.description}
              />
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
