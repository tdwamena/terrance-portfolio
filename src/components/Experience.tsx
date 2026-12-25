export default function Experience() {
  return (
    <section
      id="experience"
      className="w-full scroll-mt-24 border-t border-gray-800 bg-black px-6 py-20 text-white"
    >
      <div className="mx-auto max-w-4xl">
        <h2 className="text-3xl font-bold text-orange-500">
          Where I&apos;ve Worked
        </h2>

        <p className="mt-4 leading-7 text-gray-400">
          Experience across technical project delivery, engineering systems,
          manufacturing leadership, and semiconductor operations.
        </p>

        <div className="mt-10 space-y-12">
          <article className="border-l-2 border-orange-500 pl-6">
            <p className="text-sm text-gray-500">2023 – Present</p>

            <h3 className="mt-2 text-xl font-semibold">
              Project Engineer
            </h3>

            <p className="mt-1 text-orange-500">
              General Motors · Warren, MI
            </p>

            <p className="mt-2 text-sm text-gray-400">
              Technical Project Management &amp; Systems Integration
            </p>

            <p className="mt-4 leading-8 text-gray-400">
              Manage technical delivery for safety-critical vehicle systems
              across programs spanning 3M+ vehicles annually, aligning 30+
              global stakeholders. Partner on EV charging roadmap delivery
              supporting 2M+ users and $50M+ in annual transactions. Coordinate
              Agile planning, technical risks, software UAT, and release
              readiness, contributing to 30% less schedule slippage and 22%
              faster development cycles.
            </p>

            <ul
              aria-label="Skills used in this role"
              className="mt-5 flex list-none flex-wrap gap-2"
            >
              <li className="rounded-full border border-gray-700 px-3 py-1 text-xs text-gray-300">
                Technical Delivery
              </li>
              <li className="rounded-full border border-gray-700 px-3 py-1 text-xs text-gray-300">
                Stakeholder Management
              </li>
              <li className="rounded-full border border-gray-700 px-3 py-1 text-xs text-gray-300">
                Agile
              </li>
              <li className="rounded-full border border-gray-700 px-3 py-1 text-xs text-gray-300">
                Jira &amp; UAT
              </li>
              <li className="rounded-full border border-gray-700 px-3 py-1 text-xs text-gray-300">
                Power BI
              </li>
            </ul>
          </article>

          <article className="border-l-2 border-gray-700 pl-6">
            <p className="text-sm text-gray-500">2022 – 2023</p>

            <h3 className="mt-2 text-xl font-semibold">
              Manufacturing Operations Manager
            </h3>

            <p className="mt-1 text-orange-500">
              General Motors · Flint, MI
            </p>

            <p className="mt-4 leading-8 text-gray-400">
              Led daily manufacturing operations for 25–30 UAW employees,
              coordinating staffing, production priorities, safety, and quality.
              Reduced trailer detention costs by 95%, from $12,000 to $600,
              and improved operational efficiency by 15% through logistics
              optimization and data-driven process improvements.
            </p>

            <ul
              aria-label="Skills used in this role"
              className="mt-5 flex list-none flex-wrap gap-2"
            >
              <li className="rounded-full border border-gray-700 px-3 py-1 text-xs text-gray-300">
                Team Leadership
              </li>
              <li className="rounded-full border border-gray-700 px-3 py-1 text-xs text-gray-300">
                Operations
              </li>
              <li className="rounded-full border border-gray-700 px-3 py-1 text-xs text-gray-300">
                Logistics
              </li>
              <li className="rounded-full border border-gray-700 px-3 py-1 text-xs text-gray-300">
                Process Improvement
              </li>
            </ul>
          </article>

          <article className="border-l-2 border-gray-700 pl-6">
            <p className="text-sm text-gray-500">2021 – 2022</p>

            <h3 className="mt-2 text-xl font-semibold">
              Validation Engineer
            </h3>

            <p className="mt-1 text-orange-500">
              General Motors · Warren, MI
            </p>

            <p className="mt-4 leading-8 text-gray-400">
              Validated embedded vehicle systems and electronic control units
              against technical requirements to support production readiness.
              Collaborated with software, systems, and service engineering teams
              to investigate defects, validate fixes, and coordinate technical
              reviews and sign-offs.
            </p>

            <ul
              aria-label="Skills used in this role"
              className="mt-5 flex list-none flex-wrap gap-2"
            >
              <li className="rounded-full border border-gray-700 px-3 py-1 text-xs text-gray-300">
                Embedded Systems
              </li>
              <li className="rounded-full border border-gray-700 px-3 py-1 text-xs text-gray-300">
                Validation
              </li>
              <li className="rounded-full border border-gray-700 px-3 py-1 text-xs text-gray-300">
                Defect Tracking
              </li>
              <li className="rounded-full border border-gray-700 px-3 py-1 text-xs text-gray-300">
                Root Cause Analysis
              </li>
            </ul>
          </article>

          <article className="border-l-2 border-gray-700 pl-6">
            <p className="text-sm text-gray-500">2020 – 2021</p>

            <h3 className="mt-2 text-xl font-semibold">
              Equipment Engineer
            </h3>

            <p className="mt-1 text-orange-500">
              Qorvo · Greensboro, NC
            </p>

            <p className="mt-4 leading-8 text-gray-400">
              Supported semiconductor wafer fabrication and cleaning equipment,
              focusing on reliability, performance, and production availability.
              Partnered with process engineering, maintenance, and manufacturing
              teams to troubleshoot equipment failures and improve equipment
              stability and manufacturing quality.
            </p>

            <ul
              aria-label="Skills used in this role"
              className="mt-5 flex list-none flex-wrap gap-2"
            >
              <li className="rounded-full border border-gray-700 px-3 py-1 text-xs text-gray-300">
                Semiconductors
              </li>
              <li className="rounded-full border border-gray-700 px-3 py-1 text-xs text-gray-300">
                Equipment Reliability
              </li>
              <li className="rounded-full border border-gray-700 px-3 py-1 text-xs text-gray-300">
                Troubleshooting
              </li>
              <li className="rounded-full border border-gray-700 px-3 py-1 text-xs text-gray-300">
                Process Optimization
              </li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}