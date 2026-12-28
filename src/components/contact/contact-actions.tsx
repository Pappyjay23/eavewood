"use client";

import { useEffect, useRef, useState } from "react";
import { ActionPill } from "@/components/ui/action-pill";
import { CheckIcon, CopyIcon } from "@/components/ui/icons";
import { contactContent } from "@/content/contact";

const { actions } = contactContent;

type CopyState = "idle" | "copied" | "error";

/**
 * Copy the studio address to the clipboard, with a legacy selection fallback
 * for non-secure contexts (e.g. a LAN address over a forwarded port). The
 * address remains a normal mailto link above, so the page works without JS.
 */
async function copyText(text: string) {
  if (
    typeof navigator !== "undefined" &&
    navigator.clipboard &&
    typeof navigator.clipboard.writeText === "function"
  ) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to the legacy path below.
    }
  }

  if (typeof document === "undefined") return false;
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.top = "0";
  area.style.left = "-9999px";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.select();
  area.setSelectionRange(0, text.length);
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  document.body.removeChild(area);
  return ok;
}

/**
 * The single contact action row: cream mailto pill + quiet copy-address
 * button with a polite status note. Reduced motion is instant (colour only).
 */
export function ContactActions({ address }: { address: string }) {
  const [state, setState] = useState<CopyState>("idle");
  const timerRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    },
    [],
  );

  const onCopy = async () => {
    const ok = await copyText(address);
    setState(ok ? "copied" : "error");
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(
      () => {
        timerRef.current = null;
        setState("idle");
      },
      ok ? 2400 : 3600,
    );
  };

  const note =
    state === "copied"
      ? actions.copiedNote
      : state === "error"
        ? actions.errorNote
        : actions.copyNote;

  return (
    <div className="flex flex-col items-start gap-3">
      <div className="flex flex-wrap items-center gap-3">
        <ActionPill
          href={`mailto:${address}`}
          variant="action"
          prefetch={false}
          className="min-h-11"
        >
          {actions.write}
        </ActionPill>

        <button
          type="button"
          onClick={onCopy}
          aria-describedby="copy-address-note"
          className="cursor-pointer inline-flex min-h-11 min-w-42 items-center justify-center gap-2 rounded-full border border-control-border px-6 font-sans text-[12px] leading-4 font-medium tracking-[0.14em] text-ui uppercase transition-colors duration-200 hover:border-edge-hover hover:text-accent-solid focus-visible:text-accent-solid motion-reduce:transition-none"
        >
          {state === "copied" ? (
            <CheckIcon className="block h-4 w-4 text-accent-solid" />
          ) : (
            <CopyIcon className="block h-4 w-4" />
          )}
          {state === "copied" ? actions.copied : actions.copy}
        </button>
      </div>

      <p
        id="copy-address-note"
        role="status"
        aria-live="polite"
        className="m-0 min-h-5 font-sans text-[12px] leading-5 text-muted"
      >
        {note}
      </p>
    </div>
  );
}
