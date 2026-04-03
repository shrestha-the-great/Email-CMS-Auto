import CodeMirror from "@uiw/react-codemirror";
import { html } from "@codemirror/lang-html";
import { githubLight } from "@uiw/codemirror-theme-github";
import { cn } from "@/lib/utils";

type Props = {
  value: string;
  onChange: (v: string) => void;
  className?: string;
};

export function HtmlCodeEditor({ value, onChange, className }: Props) {
  return (
    <CodeMirror
      value={value}
      height="100%"
      theme={githubLight}
      extensions={[html()]}
      onChange={onChange}
      className={cn(
        "min-h-[480px] overflow-hidden rounded-md border border-border text-[13px]",
        className,
      )}
    />
  );
}
