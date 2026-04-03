import {
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import { useCallback, useEffect, useState } from "react";
import { Copy, RotateCcw } from "lucide-react";
import { CanvasWorkspace, type CanvasTab } from "./components/CanvasWorkspace";
import { MetaPanel } from "./components/MetaPanel";
import { SidebarPalette } from "./components/SidebarPalette";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { PALETTE_SNIPPETS, insertBeforeClosingBody } from "@/lib/snippets";

const DEFAULT_TEMPLATE_URL = "/email-template.html";

async function loadDefaultTemplate(): Promise<string> {
  const res = await fetch(DEFAULT_TEMPLATE_URL);
  if (!res.ok) {
    throw new Error(`Failed to load ${DEFAULT_TEMPLATE_URL}`);
  }
  return res.text();
}

export default function App() {
  const [html, setHtml] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [tab, setTab] = useState<CanvasTab>("preview");

  useEffect(() => {
    let cancelled = false;
    loadDefaultTemplate()
      .then((text) => {
        if (!cancelled) {
          setHtml(text);
          setLoadError(null);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setLoadError(`Could not load ${DEFAULT_TEMPLATE_URL}.`);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
  );

  const onDragEnd = useCallback((event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || over.id !== "canvas-drop") {
      return;
    }
    const raw = String(active.id);
    if (!raw.startsWith("palette:")) {
      return;
    }
    const snippetId = raw.slice("palette:".length);
    const snippet = PALETTE_SNIPPETS.find((s) => s.id === snippetId);
    if (!snippet) {
      return;
    }
    setHtml((prev) => insertBeforeClosingBody(prev, snippet.html));
    setTab("code");
  }, []);

  return (
    <DndContext sensors={sensors} onDragEnd={onDragEnd}>
      <div className="flex h-full min-h-screen flex-col">
        <header className="flex h-12 shrink-0 items-center justify-between border-b border-border px-4">
          <span className="text-sm font-medium tracking-tight">Email</span>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              className="h-8 gap-1.5 px-2 text-xs"
              onClick={() => {
                void loadDefaultTemplate().then(setHtml).catch(() => undefined);
              }}
            >
              <RotateCcw className="size-3.5" />
              Reset
            </Button>
            <Button
              size="sm"
              className="h-8 gap-1.5 px-2 text-xs"
              onClick={() => {
                void navigator.clipboard.writeText(html);
              }}
            >
              <Copy className="size-3.5" />
              Copy
            </Button>
          </div>
        </header>

        {loadError && !html && (
          <Alert variant="destructive" className="mx-4 mt-3 rounded-md">
            {loadError} Add <code className="mx-0.5">email-template.html</code>{" "}
            under <code className="mx-0.5">public/</code>.
          </Alert>
        )}

        {loading && (
          <p className="px-4 pt-3 text-xs text-muted-foreground">Loading…</p>
        )}

        <div className="flex min-h-0 flex-1 gap-3 p-3">
          <aside className="flex min-h-0 w-[260px] shrink-0 flex-col gap-3 overflow-y-auto">
            <MetaPanel html={html} onHtmlChange={setHtml} />
            <Separator />
            <SidebarPalette />
          </aside>

          <main className="flex min-w-0 flex-1 flex-col">
            <CanvasWorkspace
              tab={tab}
              onTabChange={setTab}
              html={html}
              onHtmlChange={setHtml}
            />
          </main>
        </div>
      </div>
    </DndContext>
  );
}
