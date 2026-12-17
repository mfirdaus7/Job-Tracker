"use client";

import { useState } from "react";

interface JobApplication {
  id: number;
  company: string;
  position: string;
  status: "Applied" | "Interview" | "Offer" | "Rejected";
}

interface ApplicationCardProps {
  application: JobApplication;
}

function ApplicationCard({ application }: ApplicationCardProps) {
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
    </div>
  );
}

export default function Home() {
  const [count, setCount] = useState(0);

  function handleAddApplication() {
    setCount(count + 1);
  }

  function handleRemoveApplication() {
    setCount((previousCount) => Math.max(0, previousCount - 1));
  }

  const applications: JobApplication[] = [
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
  ];

  const totalApplications = applications.length;
  const interviewCount = applications.filter(
    (app) => app.status === "Interview",
  ).length;
  const offerCount = applications.filter(
    (app) => app.status === "Offer",
  ).length;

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
            Here's an overview of your job search progress.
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

          <div className="space-y-4">
            {applications.map((application) => (
              <ApplicationCard key={application.id} application={application} />
            ))}
          </div>
        </section>

        {/* Temporary counter exercise */}
        <section className="mt-6 rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="mb-3 font-bold text-slate-800">Counter Practice</h2>
          <p className="mb-4 text-sm text-slate-500">
            Current counter: {count}
          </p>

          <div className="flex gap-3">
            <button
              onClick={handleAddApplication}
              className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
            >
              Add
            </button>
            <button
              onClick={handleRemoveApplication}
              disabled={count === 0}
              className="rounded-lg bg-red-500 px-4 py-2 text-white hover:bg-red-600 disabled:opacity-40"
            >
              Remove
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
