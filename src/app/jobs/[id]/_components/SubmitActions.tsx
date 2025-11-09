"use client";
import { useToast } from "@/components/ui/Toast";

export const SubmitActions: React.FC = () => {
  const { show, Toast } = useToast();

  const applySubmit = () => {
    show('Thank you for applying!')
  }

  return (
    <>
      <aside className="space-y-6">
        <div className="sticky top-24 rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
          <h3 className="text-base font-semibold text-neutral-900">Apply for this job</h3>
          <p className="mt-1 text-sm text-neutral-600">
            Send your resume and a short note about why you’re a great fit.
          </p>
          <button onClick={() => applySubmit()} className="mt-4 w-full rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 cursor-pointer">
            Apply Now
          </button>
        </div>
      </aside>
      <Toast />
    </>
  );
};