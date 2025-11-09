"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useToast } from "@/components/ui/Toast";
import Link from "next/link";
import { HiArrowPath, HiEye, HiTrash } from "react-icons/hi2";

export const DashboardActions: React.FC<{ jobId: string }> = ({ jobId }) => {
  const [loading, setLoading] = useState(false);
  const { show, Toast } = useToast();
  const router = useRouter();

  const handleDelete = async () => {
    if (!confirm("Delete this job? This cannot be undone.")) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/jobs/${jobId}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed");
      router.push("/");
      router.refresh();
    } catch {
      show("Failed to delete job");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="flex items-center gap-2">
          <Link
            href={`/jobs/${jobId}`}
            className="inline-flex items-center gap-1 rounded-lg border border-neutral-200 px-2.5 py-1.5 text-xs font-medium text-neutral-600 hover:bg-neutral-100 transition"
          >
            <HiEye className="h-4 w-4" />
          </Link>

          <button
            onClick={() => handleDelete()}
            className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-2.5 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 transition cursor-pointer"
          >
            {loading ? <HiArrowPath className="h-4 w-4 animate-spin" /> : <HiTrash className="h-4 w-4" />}
          </button>
        </div>
      <Toast />
    </>
  );
};
