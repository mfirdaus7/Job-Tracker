"use client";

import { useState } from "react";
import Link from "next/link";

export default function Learning() {
  const [count, setCount] = useState(0);

  function handleAddApplication() {
    setCount(count + 1);
  }

  function handleRemoveApplication() {
    setCount((previousCount) => Math.max(0, previousCount - 1));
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
            href="/"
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
      <main id="dashboard" className="min-w-0 flex-1 p-6 md:p-10">
        <section className="mt-6 rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="mb-3 font-bold text-slate-800">Counter Practice</h2>
          <p className="mb-4 text-sm text-slate-500">
            Current counter: {count}
          </p>
        </section>
        <section className="flex flex-col items-center justify-center gap-4 rounded-lg bg-white p-8 shadow-md">
          <h2 className="text-2xl font-bold text-slate-800">Learning Page</h2>
          <p className="text-sm text-slate-500">
            This is a learning page for testing purposes.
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
