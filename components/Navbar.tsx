import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="border-b px-6 py-4">
      <div className="mx-auto flex max-w-5xl items-center justify-between">
        <Link href="/" className="text-lg font-semibold">
          Portfolio
        </Link>

        <div className="flex gap-6 text-sm">
          <Link href="/cv">CV</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/soft-skills">Soft Skills</Link>
          <Link href="/about-this-site">About This Site</Link>
        </div>
      </div>
    </nav>
  );
}