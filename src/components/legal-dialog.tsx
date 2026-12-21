"use client";

import { useCallback, useEffect, useId, useRef } from "react";
import { X } from "lucide-react";
import type { LegalId, SiteCopy } from "@/content/copy";

let supportsDisplayTransitionCache: boolean | undefined;

function canTransitionDisplay(): boolean {
  if (supportsDisplayTransitionCache !== undefined) return supportsDisplayTransitionCache;
  if (
    typeof window === "undefined" ||
    !window.CSS?.supports?.("transition-behavior", "allow-discrete") ||
    !document.body
  ) {
    return false;
  }
  const probe = document.createElement("div");
  probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  void getComputedStyle(probe).display;
  probe.style.display = "none";
  supportsDisplayTransitionCache = getComputedStyle(probe).display === "block";
  probe.remove();
  return supportsDisplayTransitionCache;
}

function supportsTopLayerExit(): boolean {
  return (
    typeof window !== "undefined" &&
    Boolean(window.CSS?.supports?.("overlay", "auto")) &&
    canTransitionDisplay()
  );
}

export function LegalDialog({
  docId,
  copy,
  closeLabel,
  onClose,
}: {
  docId: LegalId | null;
  copy: SiteCopy["legal"];
  closeLabel: string;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const closingRef = useRef(false);

  const animatedClose = useCallback(async () => {
    const dialog = dialogRef.current;
    if (!dialog || !dialog.open || closingRef.current) return;
    closingRef.current = true;
    try {
      if (!supportsTopLayerExit()) {
        dialog.setAttribute("data-closing", "");
        const animations = dialog.getAnimations({ subtree: true });
        if (animations.length > 0) {
          await Promise.race([
            Promise.allSettled(animations.map((a) => a.finished)),
            new Promise((r) => setTimeout(r, 400)),
          ]);
        }
        dialog.removeAttribute("data-closing");
      }
      if (dialog.open) dialog.close();
    } finally {
      closingRef.current = false;
    }
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (docId && !dialog.open) {
      dialog.removeAttribute("data-closing");
      dialog.showModal();
    } else if (!docId && dialog.open) {
      void animatedClose();
    }
  }, [docId, animatedClose]);

  // Native cancel routing + Safari fallback for closedby="any"
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      onClose();
    };

    const handleCancel = (event: Event) => {
      if (!supportsTopLayerExit()) {
        event.preventDefault();
        void animatedClose();
      }
    };

    dialog.addEventListener("close", handleClose);
    dialog.addEventListener("cancel", handleCancel);

    // Fallback light-dismiss where `closedby` is not natively supported (e.g. Safari)
    const hasNativeClosedBy = "closedBy" in HTMLDialogElement.prototype;
    let pressedOutside = false;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };

    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        void animatedClose();
      }
      pressedOutside = false;
    };

    if (!hasNativeClosedBy) {
      dialog.addEventListener("pointerdown", onPointerDown);
      dialog.addEventListener("pointerup", onPointerUp);
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("cancel", handleCancel);
      if (!hasNativeClosedBy) {
        dialog.removeEventListener("pointerdown", onPointerDown);
        dialog.removeEventListener("pointerup", onPointerUp);
      }
    };
  }, [onClose, animatedClose]);

  const activeDoc = docId ? copy[docId] : null;

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as Record<string, string>)}
      aria-labelledby={titleId}
      className="somicus-dialog w-full"
    >
      {activeDoc ? (
        <div className="flex max-h-[82dvh] flex-col overflow-hidden rounded-2xl border border-white/14 bg-[#0d0e0f]/95 shadow-[0_32px_90px_rgba(0,0,0,0.75)] backdrop-blur-2xl">
          <div className="flex items-start justify-between gap-4 border-b border-white/10 px-6 py-5">
            <div>
              <p className="text-[0.75rem] text-[#858585]">{activeDoc.updated}</p>
              <h1
                id={titleId}
                className="font-display mt-1 text-[1.5rem] leading-[1.15] font-normal tracking-[-0.03em] text-white"
              >
                {activeDoc.title}
              </h1>
            </div>
            <button
              type="button"
              onClick={() => void animatedClose()}
              aria-label={closeLabel}
              className="flex size-8 shrink-0 items-center justify-center rounded-full border border-white/14 bg-white/[0.04] text-[#dedede] transition hover:border-white/30 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>

          <div className="subtle-scroll space-y-5 overflow-y-auto px-6 py-5 text-[0.875rem] leading-[1.6] text-[#c7c7c7]">
            <p className="text-pretty text-white/90">{activeDoc.intro}</p>
            {activeDoc.sections.map((section) => (
              <section key={section.heading} className="space-y-2">
                <h2 className="font-display text-[1rem] font-normal tracking-[-0.02em] text-white">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="whitespace-pre-line text-pretty text-[#9e9e9e]"
                  >
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
