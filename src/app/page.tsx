"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface JobApplication {
  id: number;
  company: string;
  position: string;
  status: "Applied" | "Interview" | "Offer" | "Rejected";
}

interface ApplicationCardProps {
  application: JobApplication;
  onUpdateStatus: (id: number, status: JobApplication["status"]) => void;
  onDeleteApplication: (id: number) => void;
  onEditApplication: (id: number) => void;
}

function ApplicationCard({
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

export default function Home() {
  const [company, setCompany] = useState("");
  const [position, setPosition] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const [applications, setApplications] = useState<JobApplication[]>([
    {
      id: 1,
      company: "Google",
      position: "Frontend Developer",
      status: "Applied",
    },
    {
      id: 2,
      company: "Microsoft",
      position: "React Developer",
      status: "Interview",
    },
    {
      id: 3,
      company: "Shopee",
      position: "Software Engineer",
      status: "Offer",
    },
  ]);

  const filteredApplications = applications.filter(
    (application) =>
      application.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      application.position.toLowerCase().includes(searchTerm.toLowerCase()),
  );
  const [editingApplicationId, setEditingApplicationId] = useState<
    number | null
  >(null);
  const totalApplications = applications.length;
  const interviewCount = applications.filter(
    (app) => app.status === "Interview",
  ).length;
  const offerCount = applications.filter(
    (app) => app.status === "Offer",
  ).length;

  const rejectedCount = applications.filter(
    (app) => app.status === "Rejected",
  ).length;

  const selectedApplication = applications.find(
    (application) => application.id === editingApplicationId,
  );

  useEffect(() => {
    if (selectedApplication) {
      setCompany(selectedApplication.company);
      setPosition(selectedApplication.position);
    }
  }, [
    editingApplicationId,
    selectedApplication?.company,
    selectedApplication?.position,
  ]);

  function handleUpdateStatus(id: number, status: JobApplication["status"]) {
    setApplications((previousApplications) =>
      previousApplications.map((application) => {
        if (application.id === id) {
          return {
            ...application,
            status: status,
          };
        }

        return application;
      }),
    );
  }
  function handleSubmitApplication() {
    if (editingApplicationId !== null) {
      if (!company.trim() || !position.trim()) {
        alert("Please enter both company name and job position.");
        return;
      }
      setApplications((previousApplications) =>
        previousApplications.map((application) => {
          if (application.id === editingApplicationId) {
            return {
              ...application,
              company: company.trim(),
              position: position.trim(),
            };
          }
          return application;
        }),
      );

      setEditingApplicationId(null);
      setCompany("");
      setPosition("");
    } else {
      if (!company.trim() || !position.trim()) {
        alert("Please enter both company name and job position.");
        return;
      }

      const newApplication: JobApplication = {
        id: Date.now(),
        company: company.trim(),
        position: position.trim(),
        status: "Applied",
      };

      setApplications((previousApplications) => [
        ...previousApplications,
        newApplication,
      ]);

      setCompany("");
      setPosition("");
    }
  }

  function handleDeleteApplication(id: number) {
    if (editingApplicationId === id) {
      handleCancelEdit();
    }
    setApplications((previousApplications) =>
      previousApplications.filter((application) => application.id !== id),
    );
  }

  function handleEditApplication(id: number) {
    setEditingApplicationId(id);
  }

  function handleCancelEdit() {
    setEditingApplicationId(null);
    setCompany("");
    setPosition("");
  }

  function handleSearch(event: React.ChangeEvent<HTMLInputElement>) {
    setSearchTerm(event.target.value);
  }

  return (
    <div className="min-h-screen bg-slate-100 md:flex">
      {/* Sidebar */}
      <aside className="w-full bg-slate-900 p-6 text-white md:min-h-screen md:w-64 md:shrink-0">
        <h1 className="mb-10 text-2xl font-bold">
          Job<span className="text-blue-400">Track</span>
        </h1>

        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
          Menu
        </p>

        <nav className="space-y-2">
          <a
            href="#dashboard"
            className="block rounded-lg bg-blue-600 px-4 py-3 font-medium"
          >
            Dashboard
          </a>
          <a
            href="#applications"
            className="block rounded-lg px-4 py-3 text-slate-300 hover:bg-slate-800"
          >
            Applications
          </a>
          <a
            href="#interviews"
            className="block rounded-lg px-4 py-3 text-slate-300 hover:bg-slate-800"
          >
            Interviews
          </a>
          <a
            href="#settings"
            className="block rounded-lg px-4 py-3 text-slate-300 hover:bg-slate-800"
          >
            Settings
          </a>

          <Link
            href="/learning"
            className="block rounded-lg px-4 py-3 text-slate-300 hover:bg-slate-800"
          >
            Learning Page
          </Link>
        </nav>

        <div className="mt-12 rounded-xl bg-slate-800 p-4">
          <p className="text-sm font-semibold">JobTrack Free</p>
          <p className="mt-1 text-xs text-slate-400">
            Your job search companion.
          </p>
        </div>
      </aside>

      {/* Main Dashboard */}
      <main id="dashboard" className="min-w-0 flex-1 p-6 md:p-10">
        <header className="mb-8">
          <p className="text-sm font-medium text-blue-600">YOUR WORKSPACE</p>
          <h2 className="mt-2 text-3xl font-bold text-slate-900">
            Welcome back!
          </h2>
          <p className="mt-2 text-slate-500">
            Here&apos;s an overview of your job search progress.
          </p>
        </header>

        {/* Summary Cards */}
        <section className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Total Applications</p>
            <p className="mt-3 text-3xl font-bold text-slate-900">
              {totalApplications}
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Interviews</p>
            <p className="mt-3 text-3xl font-bold text-orange-500">
              {interviewCount}
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Offers</p>
            <p className="mt-3 text-3xl font-bold text-green-600">
              {offerCount}
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Rejected</p>
            <p className="mt-3 text-3xl font-bold text-red-600">
              {rejectedCount}
            </p>
          </div>
        </section>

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
              onClick={handleSubmitApplication}
              className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700"
            >
              {editingApplicationId !== null
                ? "Update Application"
                : "+ Add Application"}
            </button>
            {editingApplicationId !== null && (
              <button
                onClick={handleCancelEdit}
                className="rounded-lg bg-slate-500 px-5 py-3 font-medium text-white hover:bg-slate-600"
              >
                Cancel
              </button>
            )}
          </div>
        </section>

        {/* Applications */}
        <section
          id="applications"
          className="rounded-2xl bg-white p-6 shadow-sm"
        >
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Recent Applications
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Track your latest job opportunities.
              </p>
            </div>
          </div>

          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-slate-900">
              Applications List
            </h3>
            <p className="text-sm text-slate-500">
              Total: {applications.length}
            </p>
            <search className="relative">
              <input
                type="text"
                value={searchTerm}
                onChange={handleSearch}
                placeholder="Search by company or position"
                className="rounded-lg border border-slate-300 px-4 py-2 pr-10 text-sm"
              />

              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                🔍
              </span>
            </search>
          </div>

          <div className="space-y-4">
            {filteredApplications.length === 0 ? (
              <p className="py-8 text-center text-slate-500">
                No applications found.
              </p>
            ) : (
              filteredApplications.map((application) => (
                <ApplicationCard
                  key={application.id}
                  application={application}
                  onUpdateStatus={handleUpdateStatus}
                  onDeleteApplication={handleDeleteApplication}
                  onEditApplication={handleEditApplication}
                />
              ))
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
