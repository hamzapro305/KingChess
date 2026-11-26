import type { SVGProps } from "react";

export default function SymbolIcon({
  name,
  ...props
}: SVGProps<SVGSVGElement> & { name: string }) {
  return (
    <svg aria-hidden="true" {...props}>
      <use href={`#${name}`} />
    </svg>
  );
}
