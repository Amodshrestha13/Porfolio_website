
import { useState } from "react"
import {
  Briefcase,
  GraduationCap,
  Mail,
  Menu,
  User,
  X,
  ArrowUpRight
} from "lucide-react"

function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#090909]/85 backdrop-blur-xl">

      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">

        
        <a href="#home" className="group flex items-center gap-3">
          

          <div>
            <h1 className="text-lg font-extrabold tracking-tight text-white">
              Amod Shrestha<span className="text-[#ed1745]">.</span>
            </h1>
            <p className="text-[10px] font-medium uppercase tracking-[2px] text-gray-500">
              Web Developer
            </p>
          </div>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-2 md:flex">

          <a href="#work" className="group flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-gray-400 transition hover:bg-white/5 hover:text-white">
            <Briefcase size={16} className="group-hover:text-[#ed1745]" />
            Work
          </a>

          <a href="#about" className="group flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-gray-400 transition hover:bg-white/5 hover:text-white">
            <User size={16} className="group-hover:text-[#ed1745]" />
            About
          </a>

          <a href="#education" className="group flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-gray-400 transition hover:bg-white/5 hover:text-white">
            <GraduationCap size={16} className="group-hover:text-[#ed1745]" />
            Education
          </a>

          <a href="#contact" className="ml-4 flex items-center gap-2 rounded-full bg-[#ed1745] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#ed1745]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#ff315c]">
            Let's Talk
            <ArrowUpRight size={17} />
          </a>

        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="rounded-xl border border-white/10 bg-white/5 p-2.5 text-white transition hover:border-[#ed1745] md:hidden"
        >
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>

      </div>

      {/* Mobile Navigation */}
      <div className={`overflow-hidden border-t border-white/10 bg-[#090909] transition-all duration-300 md:hidden ${
        open ? "max-h-96 opacity-100" : "max-h-0 border-t-0 opacity-0"
      }`}>

        <div className="space-y-2 px-6 py-5">

          <a href="#work" onClick={() => setOpen(false)} className="flex items-center gap-3 rounded-xl px-4 py-3 text-gray-400 transition hover:bg-white/5 hover:text-white">
            <Briefcase size={19} className="text-[#ed1745]" />
            Work
          </a>

          <a href="#about" onClick={() => setOpen(false)} className="flex items-center gap-3 rounded-xl px-4 py-3 text-gray-400 transition hover:bg-white/5 hover:text-white">
            <User size={19} className="text-[#ed1745]" />
            About
          </a>

          <a href="#education" onClick={() => setOpen(false)} className="flex items-center gap-3 rounded-xl px-4 py-3 text-gray-400 transition hover:bg-white/5 hover:text-white">
            <GraduationCap size={19} className="text-[#ed1745]" />
            Education
          </a>

          <a href="#contact" onClick={() => setOpen(false)} className="flex items-center justify-center gap-2 rounded-xl bg-[#ed1745] px-4 py-3 font-bold text-white transition hover:bg-[#ff315c]">
            <Mail size={18} />
            Let's Talk
            <ArrowUpRight size={17} />
          </a>

        </div>
      </div>

    </nav>
  );
}

export default Navbar;
