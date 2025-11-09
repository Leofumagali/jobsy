"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useToast } from "@/components/ui/Toast";

export const AdminActions: React.FC<{ jobId: string }> = ({ jobId }) => {
  const [loading, setLoading] = useState(false);
  const { show, Toast } = useToast();
  const router = useRouter();

  const onDelete = async () => {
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
      <button
        onClick={onDelete}
        disabled={loading}
        className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-700 shadow-sm hover:bg-red-200 disabled:opacity-60 cursor-pointer"
      >
        {loading ? "Deleting..." : "Delete"}
      </button>
      <Toast />
    </>
  );
};
