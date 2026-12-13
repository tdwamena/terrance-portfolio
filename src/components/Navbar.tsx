export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 z-50 flex w-full items-center justify-between border-b border-gray-800 bg-black px-6 py-4 text-white">
      <a href="/" className="text-2xl font-bold text-orange-500">
        TD.
      </a>

      <div className="flex gap-6 text-sm">
        <a href="/" className="hover:text-orange-500">
          Home
        </a>
        <a href="#about" className="hover:text-orange-500">
          About
        </a>
        <a href="#experience" className="hover:text-orange-500">
          Experience
        </a>
        <a href="#projects" className="hover:text-orange-500">
          Projects
        </a>
        <a href="#skills" className="hover:text-orange-500">
          Skills
        </a>
        <a href="#contact" className="hover:text-orange-500">
          Contact
        </a>
      </div>
    </nav>
  );
}