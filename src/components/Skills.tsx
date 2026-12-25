export default function Skills() {
  return (
    <section
      id="skills"
      className="w-full scroll-mt-24 border-t border-gray-800 bg-black px-6 py-20 text-white"
    >
      <div className="mx-auto max-w-4xl">
        <h2 className="text-3xl font-bold text-orange-500">
          Skills &amp; Capabilities
        </h2>

        <p className="mt-4 leading-7 text-gray-400">
          Combining project leadership with technical experience across
          engineering, software delivery, analytics, and cybersecurity.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <article className="rounded-xl border border-gray-800 bg-gray-950 p-6">
            <h3 className="text-xl font-semibold">
              Project &amp; Program Delivery
            </h3>
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-gray-400">
              <li>End-to-end project planning and execution</li>
              <li>Integrated schedules and milestone tracking</li>
              <li>Risk, issue, and dependency management</li>
              <li>Scope and change management</li>
              <li>Agile/Scrum and backlog prioritization</li>
            </ul>
          </article>

          <article className="rounded-xl border border-gray-800 bg-gray-950 p-6">
            <h3 className="text-xl font-semibold">
              Leadership &amp; Collaboration
            </h3>
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-gray-400">
              <li>Cross-functional team leadership</li>
              <li>Global stakeholder coordination</li>
              <li>Executive reporting and program governance</li>
              <li>Supplier and vendor coordination</li>
              <li>Client requirements and delivery handoff</li>
            </ul>
          </article>

          <article className="rounded-xl border border-gray-800 bg-gray-950 p-6">
            <h3 className="text-xl font-semibold">
              Software &amp; Digital Delivery
            </h3>
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-gray-400">
              <li>User stories and acceptance criteria</li>
              <li>User acceptance testing (UAT)</li>
              <li>Jira defect tracking and release readiness</li>
              <li>Business website implementation and deployment</li>
              <li>Git, GitHub, and DNS configuration</li>
            </ul>
          </article>

          <article className="rounded-xl border border-gray-800 bg-gray-950 p-6">
            <h3 className="text-xl font-semibold">
              Analytics &amp; Reporting
            </h3>
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-gray-400">
              <li>Power BI dashboards and KPI reporting</li>
              <li>Excel analysis, PivotTables, and lookups</li>
              <li>Python</li>
              <li>SQL fundamentals</li>
              <li>Root cause and process analysis</li>
            </ul>
          </article>

          <article className="rounded-xl border border-gray-800 bg-gray-950 p-6">
            <h3 className="text-xl font-semibold">
              Engineering &amp; Operations
            </h3>
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-gray-400">
              <li>Systems integration and engineering changes</li>
              <li>Embedded systems validation</li>
              <li>Manufacturing operations and logistics</li>
              <li>Equipment reliability and troubleshooting</li>
              <li>Design for Six Sigma and process improvement</li>
            </ul>
          </article>

          <article className="rounded-xl border border-gray-800 bg-gray-950 p-6">
            <h3 className="text-xl font-semibold">
              Cybersecurity &amp; Continued Learning
            </h3>
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-gray-400">
              <li>Graduate education in cybersecurity and information assurance</li>
              <li>Cloud security fundamentals</li>
              <li>
                Building web development skills with Next.js, React,
                TypeScript, and Tailwind CSS
              </li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}