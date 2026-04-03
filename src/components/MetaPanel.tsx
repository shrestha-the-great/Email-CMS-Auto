import { useMemo } from "react";
import type { DocumentMeta } from "@/lib/documentMeta";
import { applyDocumentMeta, parseDocumentMeta } from "@/lib/documentMeta";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Props = {
  html: string;
  onHtmlChange: (next: string) => void;
};

export function MetaPanel({ html, onHtmlChange }: Props) {
  const meta = useMemo(() => parseDocumentMeta(html), [html]);

  const patch = (partial: Partial<DocumentMeta>) => {
    onHtmlChange(applyDocumentMeta(html, partial));
  };

  const field = (
    name: string,
    value: string,
    key: keyof DocumentMeta,
    placeholder?: string,
  ) => (
    <div key={key} className="grid gap-1.5">
      <Label htmlFor={`meta-${key}`}>{name}</Label>
      <Input
        id={`meta-${key}`}
        value={value}
        placeholder={placeholder}
        onChange={(e) =>
          patch({ [key]: e.target.value } as Partial<DocumentMeta>)
        }
      />
    </div>
  );

  return (
    <Card className="border-border/80 shadow-none">
      <CardHeader className="p-3 pb-0">
        <CardTitle className="text-xs font-medium text-muted-foreground">
          Meta
        </CardTitle>
      </CardHeader>
      <CardContent className="grid gap-3 p-3 pt-3">
        {field("Title", meta.title, "title", "Subject")}
        {field("Lang", meta.lang, "lang", "en")}
        {field("Charset", meta.charset, "charset", "utf-8")}
        {field("Viewport", meta.viewport, "viewport")}
        {field("Description", meta.description, "description")}
        {field("Content-Type", meta.contentType, "contentType")}
        {field("X-UA-Compatible", meta.xUaCompatible, "xUaCompatible")}
        <p className="text-[11px] leading-snug text-muted-foreground">
          Other <code className="rounded bg-muted px-1 py-0.5">&lt;head&gt;</code>{" "}
          tags stay in source.
        </p>
      </CardContent>
    </Card>
  );
}
