interface ApplicationFormProps {
  company: string;
  position: string;
  setCompany: (value: string) => void;
  setPosition: (value: string) => void;
  editingApplicationId: number | null;
  onSubmit: () => void;
  onCancel: () => void;
}

export default function ApplicationForm({
  company,
  position,
  setCompany,
  setPosition,
  editingApplicationId,
  onSubmit,
  onCancel,
}: ApplicationFormProps) {
  return (
    <section className="mb-6 rounded-2xl bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-xl font-bold text-slate-900">
        {editingApplicationId !== null
          ? "Edit Application"
          : "Add New Application"}
      </h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Company Name
          </label>

          <input
            type="text"
            value={company}
            onChange={(event) => setCompany(event.target.value)}
            placeholder="e.g. Google"
            className="w-full rounded-lg border border-slate-300 px-4 py-3"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Job Position
          </label>

          <input
            type="text"
            value={position}
            onChange={(event) => setPosition(event.target.value)}
            placeholder="e.g. Frontend Developer"
            className="w-full rounded-lg border border-slate-300 px-4 py-3"
          />
        </div>
      </div>

      <p className="mt-4 text-sm text-slate-500">
        Company: {company || "Not entered"}
      </p>

      <p className="text-sm text-slate-500">
        Position: {position || "Not entered"}
      </p>
      <div className="mt-5 flex space-x-3">
        <button
          onClick={onSubmit}
          className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700"
        >
          {editingApplicationId !== null
            ? "Update Application"
            : "+ Add Application"}
        </button>
        {editingApplicationId !== null && (
          <button
            onClick={onCancel}
            className="rounded-lg bg-slate-500 px-5 py-3 font-medium text-white hover:bg-slate-600"
          >
            Cancel
          </button>
        )}
      </div>
    </section>
  );
}
