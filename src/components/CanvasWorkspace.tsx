import { useDroppable } from "@dnd-kit/core";
import { HtmlCodeEditor } from "./HtmlCodeEditor";
import { htmlForPreview } from "@/lib/previewHtml";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

export type CanvasTab = "preview" | "code";

type Props = {
  tab: CanvasTab;
  onTabChange: (t: CanvasTab) => void;
  html: string;
  onHtmlChange: (v: string) => void;
};

export function CanvasWorkspace({
  tab,
  onTabChange,
  html,
  onHtmlChange,
}: Props) {
  const { setNodeRef, isOver } = useDroppable({ id: "canvas-drop" });

  return (
    <Card className="flex min-h-0 flex-1 flex-col overflow-hidden border-border/80 shadow-none">
      <Tabs
        value={tab}
        onValueChange={(v) => onTabChange(v as CanvasTab)}
        className="flex min-h-0 flex-1 flex-col p-3"
      >
        <TabsList className="grid w-full max-w-[200px] grid-cols-2">
          <TabsTrigger value="preview">Preview</TabsTrigger>
          <TabsTrigger value="code">HTML</TabsTrigger>
        </TabsList>

        <div
          ref={setNodeRef}
          className={cn(
            "relative mt-0 flex min-h-[520px] flex-1 flex-col overflow-hidden rounded-md border transition-colors",
            isOver ? "border-primary ring-1 ring-ring" : "border-border",
          )}
        >
          {isOver && (
            <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-background/80">
              <span className="rounded-md border border-border bg-card px-3 py-1.5 text-xs font-medium shadow-sm">
                Drop to insert
              </span>
            </div>
          )}

          <TabsContent
            value="preview"
            className="m-0 flex min-h-0 flex-1 flex-col focus-visible:ring-0 data-[state=inactive]:hidden"
          >
            <iframe
              title="Email preview"
              sandbox="allow-same-origin"
              className="min-h-[520px] w-full flex-1 border-0 bg-white"
              srcDoc={htmlForPreview(html)}
            />
          </TabsContent>

          <TabsContent
            value="code"
            className="m-0 flex min-h-0 min-h-[520px] flex-1 flex-col p-2 focus-visible:ring-0 data-[state=inactive]:hidden"
          >
            <HtmlCodeEditor
              value={html}
              onChange={onHtmlChange}
              className="min-h-0 flex-1 border-0"
            />
          </TabsContent>
        </div>
      </Tabs>
    </Card>
  );
}
