"use client";

import { FormEvent, useState } from "react";

const INDUSTRIES = ["Food", "Automotive"] as const;
type Industry = (typeof INDUSTRIES)[number];

export default function Home() {
  const [selectedIndustry, setSelectedIndustry] = useState<Industry>("Food");
  const [problem, setProblem] = useState("");
  const [solution, setSolution] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage("");
    setSolution("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/dx-solutions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          industry: selectedIndustry,
          problem: problem.trim(),
        }),
      });

      const data = (await response.json()) as { error?: string; solution?: string };

      if (!response.ok || !data.solution) {
        throw new Error(data.error ?? "Unable to generate a solution right now.");
      }

      setSolution(data.solution);
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Something went wrong while generating your DX solution.";
      setErrorMessage(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10 text-slate-900">
      <section className="mx-auto w-full max-w-3xl rounded-2xl bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-2xl font-bold sm:text-3xl">Industry DX Solutions</h1>
        <p className="mt-2 text-sm text-slate-600 sm:text-base">
          Pick an industry, describe your challenge, and generate a practical DX
          improvement plan.
        </p>

        <form className="mt-6 space-y-6" onSubmit={handleSubmit}>
          <div>
            <label className="mb-3 block text-sm font-semibold text-slate-700">
              Select industry
            </label>
            <div className="flex flex-wrap gap-3">
              {INDUSTRIES.map((industry) => {
                const isSelected = selectedIndustry === industry;
                return (
                  <button
                    type="button"
                    key={industry}
                    onClick={() => setSelectedIndustry(industry)}
                    className={`rounded-lg border px-4 py-2 text-sm font-semibold transition-colors ${
                      isSelected
                        ? "border-blue-600 bg-blue-600 text-white"
                        : "border-slate-300 bg-white text-slate-700 hover:border-blue-400"
                    }`}
                  >
                    {industry}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label
              htmlFor="problem"
              className="mb-3 block text-sm font-semibold text-slate-700"
            >
              Describe the problem
            </label>
            <textarea
              id="problem"
              value={problem}
              onChange={(event) => setProblem(event.target.value)}
              placeholder="Example: Our team struggles with release delays due to manual approvals and unclear ownership."
              rows={6}
              className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              required
            />
          </div>

          <button
            type="submit"
            disabled={isLoading || !problem.trim()}
            className="inline-flex items-center rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400"
          >
            {isLoading ? "Generating..." : "Generate DX Solution"}
          </button>
        </form>

        {errorMessage ? (
          <div className="mt-6 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {errorMessage}
          </div>
        ) : null}

        {solution ? (
          <div className="mt-6 rounded-lg border border-slate-200 bg-slate-50 p-5">
            <h2 className="text-lg font-semibold">Recommended DX Solution</h2>
            <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-slate-700">
              {solution}
            </p>
          </div>
        ) : null}
      </section>
    </main>
  );
}
