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

        <div className="mt-10 space-y-8">
          <article className="rounded-xl border border-gray-800 bg-gray-950 p-6 md:p-8">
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

          <article className="rounded-xl border border-gray-800 bg-gray-950 p-6 md:p-8">
            <p className="text-sm font-medium text-orange-500">
              Client Website · Technical Implementation &amp; Launch
            </p>

            <h3 className="mt-3 text-2xl font-bold">
              Taylor Real Estate Services
            </h3>

            <p className="mt-2 text-sm text-gray-400">
              Role: Project Lead &amp; Technical Implementation
            </p>

            <p className="mt-4 leading-8 text-gray-400">
              Delivered a commercial real estate website from requirements
              through client review, deployment, and launch. Coordinated
              supplied content, branding revisions, hosting deployment,
              and custom-domain configuration.
            </p>

            <div className="mt-8 space-y-6">
              <div>
                <h4 className="font-semibold">Business Need</h4>
                <p className="mt-2 leading-7 text-gray-400">
                  Establish a working business website presenting commercial
                  real estate services, property expertise, business
                  background, and clear contact options using the
                  client&apos;s existing domain.
                </p>
              </div>

              <div>
                <h4 className="font-semibold">Scope &amp; Requirements</h4>
                <p className="mt-2 leading-7 text-gray-400">
                  Established a dedicated client project using supplied HTML
                  and business information. Gathered the logo, headshot,
                  service descriptions, biography, and contact details
                  needed to prepare the website.
                </p>
              </div>

              <div>
                <h4 className="font-semibold">
                  Implementation &amp; Client Review
                </h4>
                <p className="mt-2 leading-7 text-gray-400">
                  Preserved the original code, adapted the supplied HTML,
                  corrected layout and inquiry-form issues, and integrated
                  branding assets. Provided a local preview and incorporated
                  client feedback on image sizing and placement, with the
                  logo in the header and the headshot in the About section.
                </p>
              </div>

              <div>
                <h4 className="font-semibold">
                  Deployment &amp; Domain Configuration
                </h4>
                <p className="mt-2 leading-7 text-gray-400">
                  Published the website and coordinated A, CNAME, and
                  domain-verification TXT record changes while preserving
                  existing email records. Reused taylor-re.com, avoiding
                  an unnecessary domain purchase.
                </p>
              </div>

              <div>
                <h4 className="font-semibold">Troubleshooting &amp; Launch</h4>
                <p className="mt-2 leading-7 text-gray-400">
                  Identified and corrected a mistyped verification hostname.
                  Confirmed domain activation and security certificates for
                  taylor-re.com and www.taylor-re.com, and explained ownership,
                  costs, account access, and launch status during client
                  handoff.
                </p>
              </div>

              <div>
                <h4 className="font-semibold">Delivered Outcome</h4>
                <p className="mt-2 leading-7 text-gray-400">
                  A publicly accessible commercial real estate website with
                  client-reviewed branding, service information, contact
                  options, and a connected custom domain.
                </p>
              </div>

              <div className="rounded-lg border border-gray-800 p-4">
                <h4 className="text-sm font-semibold">
                  Inquiry Form Scope
                </h4>
                <p className="mt-2 text-sm leading-6 text-gray-400">
                  The inquiry form prepares an email in the visitor&apos;s
                  email app. It does not submit messages directly through
                  the website.
                </p>
              </div>
            </div>

            <ul
              aria-label="Project skills"
              className="mt-8 flex list-none flex-wrap gap-2"
            >
              <li className="rounded-full border border-gray-700 px-3 py-1 text-xs text-gray-300">
                Requirements Management
              </li>
              <li className="rounded-full border border-gray-700 px-3 py-1 text-xs text-gray-300">
                Client Communication
              </li>
              <li className="rounded-full border border-gray-700 px-3 py-1 text-xs text-gray-300">
                HTML/CSS
              </li>
              <li className="rounded-full border border-gray-700 px-3 py-1 text-xs text-gray-300">
                Testing
              </li>
              <li className="rounded-full border border-gray-700 px-3 py-1 text-xs text-gray-300">
                Deployment
              </li>
              <li className="rounded-full border border-gray-700 px-3 py-1 text-xs text-gray-300">
                DNS Configuration
              </li>
            </ul>

            <a
              href="https://taylor-re.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex rounded-lg bg-orange-500 px-5 py-3 font-semibold text-black hover:bg-orange-400"
            >
              View Live Website
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}