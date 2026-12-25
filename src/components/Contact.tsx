export default function Contact() {
  return (
    <section
      id="contact"
      className="w-full scroll-mt-24 border-t border-gray-800 bg-black px-6 py-20 text-white"
    >
      <div className="mx-auto max-w-4xl">
        <h2 className="text-3xl font-bold text-orange-500">
          Let&apos;s Connect
        </h2>

        <p className="mt-4 max-w-2xl leading-8 text-gray-400">
          Interested in discussing technical project delivery, engineering
          leadership, or a potential opportunity? Get in touch by email
          or connect with me on LinkedIn.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="mailto:terrance.dwamena@gmail.com"
            className="rounded-lg bg-orange-500 px-5 py-3 font-semibold text-black hover:bg-orange-400"
          >
            Email Me
          </a>

          <a
            href="https://www.linkedin.com/in/terrance-dwamena-34010514a"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-orange-500 px-5 py-3 font-semibold text-orange-500 hover:bg-gray-900"
          >
            LinkedIn
          </a>

          <a
            href="https://github.com/tdwamena"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-orange-500 px-5 py-3 font-semibold text-orange-500 hover:bg-gray-900"
          >
            GitHub
          </a>
        </div>

        <a
          href="mailto:terrance.dwamena@gmail.com"
          className="mt-6 inline-block break-all text-gray-400 hover:text-orange-500"
        >
          terrance.dwamena@gmail.com
        </a>
      </div>
    </section>
  );
}