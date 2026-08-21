import Link from "next/link";
import Logo from "./Logo";

export default function PublicFooter() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-black/20 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-6 py-12 md:flex md:items-center md:justify-between">
        <div className="flex justify-center md:justify-start">
          <Link href="/" className="flex items-center gap-2">
            <Logo />
            <span className="font-heading text-xl font-bold tracking-tight text-white">TRACE</span>
          </Link>
        </div>
        <div className="mt-8 flex justify-center space-x-6 md:mt-0">
          <Link href="/projects" className="text-sm text-gray-400 hover:text-white">
            Projects
          </Link>
          <Link href="/transparency" className="text-sm text-gray-400 hover:text-white">
            Transparency Index
          </Link>
          <Link href="/report" className="text-sm text-gray-400 hover:text-white">
            Report an Issue
          </Link>
          <Link href="/login" className="text-sm text-gray-400 hover:text-white">
            Portal Login
          </Link>
        </div>
      </div>
      <div className="border-t border-white/10 px-6 py-6">
        <p className="text-center text-xs text-gray-500">
          &copy; {new Date().getFullYear()} TRACE. Transparent Road Accountability & Construction Ecosystem. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
