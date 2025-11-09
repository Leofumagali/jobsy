"use client";
import { useState } from "react";
import { HiShare, HiLink, HiBookmark } from "react-icons/hi2";
import type { Job } from "@/features/jobs/schemas";
import { useToast } from "@/components/ui/Toast";

export const JobActions: React.FC<{ job: Job }> = ({ job }) => {
  const [saved, setSaved] = useState(false);
  const { show, Toast } = useToast();

  const onShare = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: job.title, text: `${job.title} @ ${job.company}`, url });
      } else {
        await navigator.clipboard.writeText(url);
        show("Link copied to clipboard!");
      }
    } catch {}
  };

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      show("Link copied to clipboard!");
    } catch {}
  };

  const onSave = () => {
    setSaved((s) => !s);
  };

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={onShare}
        className="inline-flex items-center gap-2 rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm text-neutral-700 shadow-sm hover:bg-neutral-50 cursor-pointer"
      >
        <HiShare className="h-4 w-4" />
        Share
      </button>
      <button
        onClick={onCopy}
        className="inline-flex items-center gap-2 rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm text-neutral-700 shadow-sm hover:bg-neutral-50 cursor-pointer"
      >
        <HiLink className="h-4 w-4" />
        Copy link
      </button>
      <button
        onClick={onSave}
        className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm shadow-sm cursor-pointer ${
          saved
            ? "border-blue-200 bg-blue-50 text-blue-700"
            : "border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50"
        }`}
      >
        <HiBookmark className="h-4 w-4" />
        {saved ? "Saved" : "Save"}
      </button>
      <Toast />
    </div>
  );
};
