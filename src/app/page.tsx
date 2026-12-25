import Image from "next/image";
import Navbar from "@/components/Navbar";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";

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
      </section>

      <About />
      <Experience />
      <Projects />
    </main>
  );
}