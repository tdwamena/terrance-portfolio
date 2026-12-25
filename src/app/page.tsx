import Image from "next/image";
import Navbar from "@/components/Navbar";
import About from "@/components/About";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      <section className="flex min-h-screen flex-col items-center justify-center px-6 pt-28 pb-12">
        <Image
          src="/terrance.JPG"
          alt="Terrance Dwamena wearing a gray suit"
          width={240}
          height={300}
          className="mb-8 h-60 w-60 rounded-full border-2 border-orange-500 object-cover"
        />

        <h1 className="text-center text-3xl font-bold md:text-5xl">
          TERRANCE DWAMENA, M.S., PMP®
        </h1>

        <p className="mt-4 text-center text-xl text-orange-500">
          Engineering Leadership | Technical Program Management
        </p>

        <p className="mt-6 max-w-xl text-center text-gray-400">
          Engineering and operations professional focused on delivering complex
          technical projects, leading teams, and driving measurable business
          results.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a
            href="/Terrance-Dwamena-Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-orange-500 px-5 py-3 font-semibold text-black hover:bg-orange-400"
          >
            View Resume
          </a>

          <a
            href="/Terrance-Dwamena-Resume.pdf"
            download
            className="rounded-lg border border-orange-500 px-5 py-3 font-semibold text-orange-500 hover:bg-gray-900"
          >
            Download Resume
          </a>
        </div>
      </section>

      <About />
      <Education />
      <Experience />
      <Projects />
      <Skills />
      <Contact />
    </main>
  );
}