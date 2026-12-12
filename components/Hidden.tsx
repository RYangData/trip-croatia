import { Fragment, type ReactNode } from "react";

// Personal details (booking references, PINs, phone numbers, street addresses,
// seat numbers, prices paid) are not in this project's deployed source. Where
// one used to be, the data carries a marker like [[hidden:booking reference]]
// and the page shows this chip so it reads as hidden on purpose.
export function Hidden({ what }: { what: string }) {
  return (
    <span className="private">
      {what} hidden<span className="sr-only"> for privacy</span>
    </span>
  );
}

const MARK = /\[\[hidden:([^\]]+)\]\]/g;

/** Render a data string, turning each [[hidden:…]] marker into the chip. */
export function withHidden(text: string | undefined): ReactNode {
  if (!text) return text;
  if (!text.includes("[[hidden:")) return text;
  const out: ReactNode[] = [];
  let last = 0;
  let i = 0;
  for (const m of text.matchAll(MARK)) {
    if (m.index! > last) out.push(text.slice(last, m.index));
    out.push(<Hidden key={i++} what={m[1]} />);
    last = m.index! + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <Fragment>{out}</Fragment>;
}
