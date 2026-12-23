"use client";

import { Modal } from "./Modal";
import { LegalDocument } from "@/data/legal";

interface LegalModalProps {
  document: LegalDocument | null;
  onClose: () => void;
}

export function LegalModal({ document, onClose }: LegalModalProps) {
  return (
    <Modal
      open={Boolean(document)}
      onClose={onClose}
      title={document?.title ?? ""}
      subtitle={document ? `Last updated: ${document.updatedAt}` : undefined}
      maxWidthClass="max-w-2xl"
    >
      {document && (
        <div className="space-y-6 text-sm leading-relaxed text-[#D1D5DB]">
          {document.sections.map((section) => (
            <div key={section.heading} className="space-y-2.5">
              <h3 className="font-display text-base font-semibold text-[#F5F5F7]">
                {section.heading}
              </h3>
              {section.body.map((paragraph, idx) => (
                <p key={idx} className="text-[#9CA3AF]">
                  {paragraph}
                </p>
              ))}
            </div>
          ))}
        </div>
      )}
    </Modal>
  );
}
