"use client";

import React from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

type StickyStepActionsProps = {
  backLabel: string;
  onBack: () => void;
  nextLabel: string;
  onNext: () => void;
  nextDisabled?: boolean;
  nextLoading?: boolean;
};

export function StickyStepActions({
  backLabel,
  onBack,
  nextLabel,
  onNext,
  nextDisabled = false,
  nextLoading = false,
}: StickyStepActionsProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-gray-200 bg-white/95 backdrop-blur-md shadow-[0_-10px_24px_rgba(15,23,42,0.08)]">
      <div className="max-w-6xl mx-auto px-4 py-3">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-[0.95fr_1.25fr]">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white px-4 text-[15px] font-semibold text-gray-700 transition-all hover:border-gray-400 hover:bg-gray-50"
            >
              <ArrowLeft size={16} />
              {backLabel}
            </button>
            <button
              type="button"
              onClick={onNext}
              disabled={nextDisabled || nextLoading}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-linear-to-r from-emerald-600 to-green-600 px-4 text-[15px] font-bold text-white transition-all hover:from-emerald-700 hover:to-green-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {nextLoading ? "Please wait..." : nextLabel}
              {!nextLoading && <ArrowRight size={16} />}
            </button>
        </div>
      </div>
    </div>
  );
}
