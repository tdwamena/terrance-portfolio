export default function Education() {
  return (
    <section
      id="education"
      className="w-full scroll-mt-24 border-t border-gray-800 bg-black px-6 py-20 text-white"
    >
      <div className="mx-auto max-w-4xl">
        <h2 className="text-3xl font-bold text-orange-500">
          Education &amp; Certifications
        </h2>

        <p className="mt-4 leading-7 text-gray-400">
          A multidisciplinary foundation in cybersecurity, engineering,
          physics, and project management.
        </p>

        <div className="mt-10 space-y-8">
          <article className="border-l-2 border-orange-500 pl-6">
            <p className="text-sm text-gray-500">December 2025</p>
            <h3 className="mt-2 text-xl font-semibold">
              M.S. Cybersecurity &amp; Information Assurance
            </h3>
            <p className="mt-2 text-gray-400">
              University of Michigan–Dearborn
            </p>
          </article>

          <article className="border-l-2 border-gray-700 pl-6">
            <p className="text-sm text-gray-500">May 2021</p>
            <h3 className="mt-2 text-xl font-semibold">
              B.S.E. Mechanical Engineering
            </h3>
            <p className="mt-2 text-gray-400">
              North Carolina A&amp;T State University
            </p>
          </article>

          <article className="border-l-2 border-gray-700 pl-6">
            <p className="text-sm text-gray-500">May 2019</p>
            <h3 className="mt-2 text-xl font-semibold">
              B.S. Physics
            </h3>
            <p className="mt-2 text-gray-400">
              Morehouse College
            </p>
          </article>
        </div>

        <h3 className="mt-12 text-2xl font-semibold">
          Professional Certifications
        </h3>

        <ul className="mt-6 grid list-none gap-4 sm:grid-cols-2">
          <li className="rounded-xl border border-gray-800 p-6">
            <h4 className="font-semibold text-orange-500">
              Project Management Professional (PMP®)
            </h4>
            <p className="mt-2 text-sm text-gray-400">
              Project Management Institute
            </p>
          </li>

          <li className="rounded-xl border border-gray-800 p-6">
            <h4 className="font-semibold text-orange-500">
              Design for Six Sigma (DFSS)
            </h4>
            <p className="mt-2 text-sm text-gray-400">
              Green Belt &amp; Black Belt
            </p>
          </li>
        </ul>
      </div>
    </section>
  );
}