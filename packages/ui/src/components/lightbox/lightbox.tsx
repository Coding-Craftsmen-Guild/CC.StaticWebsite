"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { X } from "lucide-react";
import { cn } from "../../lib/utils";
import { Button } from "../button";

interface LightboxProps {
  open: boolean;
  /** Called by the close button, a click on the scrim and the Escape key. */
  onClose: () => void;
  /** Accessible name of the dialog. */
  label: string;
  closeLabel?: string;
  /** Classes for the panel (close button and framed content), e.g. a max width. */
  className?: string;
  children: React.ReactNode;
}

const EASE_ARRIVE = [0.16, 1, 0.3, 1] as const;

/**
 * A modal popup for media (a video, an image) on a dark scrim. It is a native
 * `<dialog>` opened with `showModal()`, so the page behind is inert, focus
 * stays inside and returns to the trigger on close. Always the dark palette
 * (`data-has-background`), like every media zone. The content is mounted only
 * while open, so a video inside stops when the popup closes.
 */
const Lightbox: React.FC<LightboxProps> = ({
  open,
  onClose,
  label,
  closeLabel = "Close",
  className,
  children,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && dialog && !dialog.open) dialog.showModal();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-label={label}
      data-has-background
      // Escape: close through state, so the exit animation runs before the dialog closes.
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      // The browser closed it on its own (a second Escape): bring the state in line.
      onClose={() => {
        if (open) onClose();
      }}
      className="fixed inset-0 m-0 size-full max-h-none max-w-none border-0 bg-transparent p-0 text-foreground backdrop:bg-transparent"
    >
      <MotionConfig reducedMotion="user">
        <AnimatePresence onExitComplete={() => dialogRef.current?.close()}>
          {open && (
            <div key="lightbox" className="flex size-full items-center justify-center p-sm md:p-lg">
              <motion.div
                aria-hidden="true"
                className="absolute inset-0 bg-media-scrim-strong backdrop-blur-sm"
                onClick={onClose}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              />
              <motion.div
                className={cn("relative flex max-h-full w-full max-w-container flex-col items-end gap-xs", className)}
                initial={{ opacity: 0, scale: 0.97, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97, y: 12, transition: { duration: 0.2 } }}
                transition={{ duration: 0.4, ease: EASE_ARRIVE }}
              >
                <Button variant="ghost" color="neutral" size="sm" aria-label={closeLabel} onClick={onClose}>
                  <X className="size-5" aria-hidden="true" />
                </Button>
                {/* The transparent border is where edge-foil draws its outline. */}
                <div className="edge-foil w-full rounded-sm border border-transparent bg-background shadow-overlay">
                  {children}
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </MotionConfig>
    </dialog>
  );
};

export { Lightbox };
export type { LightboxProps };
