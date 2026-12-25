export default function Projects() {
  return (
    <section
      id="projects"
      className="w-full scroll-mt-24 border-t border-gray-800 bg-black px-6 py-20 text-white"
    >
      <div className="mx-auto max-w-4xl">
        <h2 className="text-3xl font-bold text-orange-500">
          Selected Projects
        </h2>

        <p className="mt-4 leading-7 text-gray-400">
          Examples of technical delivery, cross-functional leadership,
          and measurable business results.
        </p>

        <article className="mt-10 rounded-xl border border-gray-800 bg-gray-950 p-6 md:p-8">
          <p className="text-sm font-medium text-orange-500">
            Engineering Recovery · Technical Project Delivery
          </p>

          <h3 className="mt-3 text-2xl font-bold">
            Service Engine Recovery Initiative
          </h3>

          <p className="mt-4 leading-8 text-gray-400">
            Led an eight-week, dual-track engineering recovery initiative
            across three vehicle platforms, coordinating engineering,
            supplier, and manufacturing teams.
          </p>

          <dl className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-lg border border-gray-800 p-4">
              <dt className="text-sm text-gray-400">
                Execution period
              </dt>
              <dd className="mt-2 text-2xl font-bold text-orange-500">
                8 weeks
              </dd>
            </div>

            <div className="rounded-lg border border-gray-800 p-4">
              <dt className="text-sm text-gray-400">
                Open dealer cases resolved
              </dt>
              <dd className="mt-2 text-2xl font-bold text-orange-500">
                90%
              </dd>
            </div>

            <div className="rounded-lg border border-gray-800 p-4">
              <dt className="text-sm text-gray-400">
                Potential buyback exposure mitigated
              </dt>
              <dd className="mt-2 text-2xl font-bold text-orange-500">
                ~$28.7M
              </dd>
            </div>
          </dl>

          <div className="mt-8 space-y-6">
            <div>
              <h4 className="font-semibold">Business Challenge</h4>
              <p className="mt-2 leading-7 text-gray-400">
                Outstanding service-engine dealer cases across three vehicle
                platforms required coordinated recovery, with significant
                potential vehicle buyback exposure.
              </p>
            </div>

            <div>
              <h4 className="font-semibold">My Role &amp; Execution</h4>
              <p className="mt-2 leading-7 text-gray-400">
                Led cross-functional coordination across engineering,
                suppliers, and manufacturing. Used Agile sprint-based
                execution to advance two recovery solutions in parallel
                over an eight-week period.
              </p>
            </div>

            <div>
              <h4 className="font-semibold">Results</h4>
              <p className="mt-2 leading-7 text-gray-400">
                Resolved approximately 90% of open dealer cases and
                mitigated approximately $28.7 million in potential vehicle
                buyback exposure.
              </p>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}