import Navbar from "@/components/Navbar";
export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-black px-6 text-white">
      <Navbar />
      <h1 className="text-5xl font-bold">
        TERRANCE DWAMENA, M.S., PMP®
      </h1>

      <p className="mt-4 text-center text-xl text-orange-500">
        Engineering Leadership | Technical Program Management
      </p>

      <p className="mt-6 max-w-xl text-center text-gray-400">
        Engineering and operations professional focused on
        delivering complex technical projects, leading teams,
        and driving measurable business results.
      </p>
    </main>
  );
}
