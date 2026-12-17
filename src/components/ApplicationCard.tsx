"use client";

import { JobApplication } from "@/types/application";

interface ApplicationCardProps {
  application: JobApplication;
  onUpdateStatus: (id: number, status: JobApplication["status"]) => void;
  onDeleteApplication: (id: number) => void;
  onEditApplication: (id: number) => void;
}
export default function ApplicationCard({
  application,
  onUpdateStatus,
  onDeleteApplication,
  onEditApplication,
}: ApplicationCardProps) {
  const statusStyles = {
    Applied: "bg-blue-100 text-blue-700",
    Interview: "bg-orange-100 text-orange-700",
    Offer: "bg-green-100 text-green-700",
    Rejected: "bg-red-100 text-red-700",
  };

  return (
    <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5">
      <div>
        <h3 className="font-bold text-slate-800">{application.company}</h3>
        <p className="text-sm text-slate-500">{application.position}</p>
      </div>

      <span
        className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[application.status]}`}
      >
        {application.status}
      </span>
      <select
        value={application.status}
        onChange={(event) =>
          onUpdateStatus(
            application.id,
            event.target.value as JobApplication["status"],
          )
        }
        className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
      >
        <option value="Applied">Applied</option>
        <option value="Interview">Interview</option>
        <option value="Offer">Offer</option>
        <option value="Rejected">Rejected</option>
      </select>
      <button
        onClick={() => onDeleteApplication(application.id)}
        className="rounded-lg bg-red-600 px-3 py-2 text-sm font-medium text-white hover:bg-red-700"
      >
        Delete
      </button>
      <button
        onClick={() => onEditApplication(application.id)}
        className="rounded-lg bg-yellow-500 px-3 py-2 text-sm font-medium text-white hover:bg-yellow-600"
      >
        Edit
      </button>
    </div>
  );
}
