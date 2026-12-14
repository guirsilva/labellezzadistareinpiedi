"use client";

import { useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type SponsorStoryProps = {
  name: string;
  intro: string;
  more: string;
  readMore: string;
  readLess: string;
};

/** Relato do perfil: início visível e o resto aberto por "Saiba mais". */
export function SponsorStory({
  name,
  intro,
  more,
  readMore,
  readLess,
}: SponsorStoryProps) {
  const [expanded, setExpanded] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const moreId = useId();

  function toggle() {
    setExpanded((value) => !value);
    if (expanded) buttonRef.current?.scrollIntoView({ block: "nearest" });
  }

  return (
    <div className="mb-3.5">
      <p
        className={cn(
          "mt-2.5 mb-1 leading-[1.55] text-[#495d50] min-[721px]:leading-[1.6] min-[721px]:text-[inherit]",
          expanded ? "[text-wrap:pretty]" : "[text-wrap:balance]",
        )}
      >
        {intro}
        <span id={moreId} hidden={!expanded}>
          {` ${more}`}
        </span>
      </p>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={expanded}
        aria-controls={moreId}
        onClick={toggle}
        className={cn(
          "block min-h-9 cursor-pointer py-[5px] text-forest underline underline-offset-4",
          expanded ? "text-sm font-medium" : "font-semibold",
        )}
      >
        {expanded ? readLess : readMore}
        <span className="sr-only"> · {name}</span>
      </button>
    </div>
  );
}
