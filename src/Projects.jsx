import { ArrowRight, ArrowUpRight } from "lucide-react";
import eCommerce from "./assets/e-commercewebsite.png";
import expensetracker from "./assets/expensetracker.png";
import movie from "./assets/moviewebsite.png";

function Projects() {

  return (
    <section id="work" className="bg-[#090909] px-6 py-28">

      <div className="mx-auto max-w-6xl">

        {/* Heading */}
        <div className="mb-16 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">

          <div>
            <p className="mb-4 text-xs font-bold tracking-[0.3em] text-[#ed1745]">
              MY RECENT WORK
            </p>

            <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Selected <span className="text-[#ed1745]">Projects.</span>
            </h2>

            <p className="mt-4 max-w-lg text-sm leading-7 text-gray-500">
              A collection of projects showcasing my skills in frontend
              development, full-stack applications and problem solving.
            </p>
          </div>

          <a
            href="https://github.com/Amodshrestha13"
            target="_blank"
            rel="noreferrer"
            className="group flex w-fit items-center gap-2 text-sm font-semibold text-gray-400 transition hover:text-[#ed1745]"
          >
            Explore GitHub
            <ArrowRight
              size={17}
              className="transition-transform group-hover:translate-x-1"
            />
          </a>

        </div>

        {/* Projects Grid */}
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">

          {/* Clothing E-Commerce */}
            <div
              className="group overflow-hidden rounded-2xl border border-white/10 bg-[#111111] transition-all duration-500 hover:-translate-y-2 hover:border-[#ed1745]/40 hover:shadow-2xl hover:shadow-[#ed1745]/10"
            >

              {/* Image Preview */}
              <div className="relative h-60 overflow-hidden bg-[#171717]">

                <img
                  src={eCommerce}
                  alt="Clothing E-Commerce website preview"
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10" />

                {/* Project Number */}
                <span className="absolute left-5 top-5 rounded-lg border border-white/10 bg-black/60 px-3 py-2 text-xs font-bold tracking-widest text-white backdrop-blur-md">
                  01
                </span>

                {/* Category */}
                <span className="absolute bottom-5 left-5 rounded-full border border-white/10 bg-black/60 px-3 py-1.5 text-[9px] font-bold tracking-widest text-white backdrop-blur-md">
                  FULL STACK
                </span>

                {/* Project Link */}
                <a
                  href="https://ghost-shopping.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Open Clothing E-Commerce"
                  className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-black/60 text-white backdrop-blur-md transition hover:bg-[#ed1745]"
                >
                  <ArrowUpRight size={17} />
                </a>

              </div>

              {/* Project Information */}
              <div className="p-6">

                <div className="mb-3 flex items-center justify-between">
                  <p className="text-[10px] font-bold tracking-[0.2em] text-[#ed1745]">
                    FULL STACK · 2026
                  </p>
                </div>

                <h3 className="text-xl font-bold text-white transition-colors duration-300 group-hover:text-[#ed1745]">
                  Clothing E-Commerce
                </h3>

                <p className="mt-3 min-h-[72px] text-sm leading-7 text-gray-500">
                  An online shopping platform for browsing products, managing categories and handling shopping experiences.
                </p>

                {/* Technologies */}
                <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">

                    <span
                      className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[10px] font-semibold text-gray-400 transition-colors group-hover:border-[#ed1745]/20"
                    >
                      React
                    </span>
                    <span
                      className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[10px] font-semibold text-gray-400 transition-colors group-hover:border-[#ed1745]/20"
                    >
                      Node.js
                    </span>
                    <span
                      className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[10px] font-semibold text-gray-400 transition-colors group-hover:border-[#ed1745]/20"
                    >
                      MongoDB
                    </span>

                </div>

              </div>

            </div>

          {/* Movie Browsing Website */}
            <div
              className="group overflow-hidden rounded-2xl border border-white/10 bg-[#111111] transition-all duration-500 hover:-translate-y-2 hover:border-[#ed1745]/40 hover:shadow-2xl hover:shadow-[#ed1745]/10"
            >

              {/* Image Preview */}
              <div className="relative h-60 overflow-hidden bg-[#171717]">

                <img
                  src={movie}
                  alt="Movie Browsing Website website preview"
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10" />

                {/* Project Number */}
                <span className="absolute left-5 top-5 rounded-lg border border-white/10 bg-black/60 px-3 py-2 text-xs font-bold tracking-widest text-white backdrop-blur-md">
                  02
                </span>

                {/* Category */}
                <span className="absolute bottom-5 left-5 rounded-full border border-white/10 bg-black/60 px-3 py-1.5 text-[9px] font-bold tracking-widest text-white backdrop-blur-md">
                  FRONTEND
                </span>

                {/* Project Link */}
                <a
                  href="https://github.com/Amodshrestha13/Movie-Details-Website-frontend-API-handling-.git"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Open Movie Browsing Website"
                  className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-black/60 text-white backdrop-blur-md transition hover:bg-[#ed1745]"
                >
                  <ArrowUpRight size={17} />
                </a>

              </div>

              {/* Project Information */}
              <div className="p-6">

                <div className="mb-3 flex items-center justify-between">
                  <p className="text-[10px] font-bold tracking-[0.2em] text-[#ed1745]">
                    FRONTEND · 2026
                  </p>
                </div>

                <h3 className="text-xl font-bold text-white transition-colors duration-300 group-hover:text-[#ed1745]">
                  Movie Browsing Website
                </h3>

                <p className="mt-3 min-h-[72px] text-sm leading-7 text-gray-500">
                  A movie discovery application featuring API integration, movie listings and search functionality.
                </p>

                {/* Technologies */}
                <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">

                    <span
                      className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[10px] font-semibold text-gray-400 transition-colors group-hover:border-[#ed1745]/20"
                    >
                      React
                    </span>
                    <span
                      className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[10px] font-semibold text-gray-400 transition-colors group-hover:border-[#ed1745]/20"
                    >
                      JavaScript
                    </span>
                    <span
                      className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[10px] font-semibold text-gray-400 transition-colors group-hover:border-[#ed1745]/20"
                    >
                      API
                    </span>

                </div>

              </div>

            </div>

          {/* Expense Manager */}
            <div
              className="group overflow-hidden rounded-2xl border border-white/10 bg-[#111111] transition-all duration-500 hover:-translate-y-2 hover:border-[#ed1745]/40 hover:shadow-2xl hover:shadow-[#ed1745]/10"
            >

              {/* Image Preview */}
              <div className="relative h-60 overflow-hidden bg-[#171717]">

                <img
                  src={expensetracker}
                  alt="Expense Manager website preview"
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10" />

                {/* Project Number */}
                <span className="absolute left-5 top-5 rounded-lg border border-white/10 bg-black/60 px-3 py-2 text-xs font-bold tracking-widest text-white backdrop-blur-md">
                  03
                </span>

                {/* Category */}
                <span className="absolute bottom-5 left-5 rounded-full border border-white/10 bg-black/60 px-3 py-1.5 text-[9px] font-bold tracking-widest text-white backdrop-blur-md">
                  MERN STACK
                </span>

                {/* Project Link */}
                <a
                  href="https://github.com/Amodshrestha13/ExpenseManager.git"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Open Expense Manager"
                  className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-black/60 text-white backdrop-blur-md transition hover:bg-[#ed1745]"
                >
                  <ArrowUpRight size={17} />
                </a>

              </div>

              {/* Project Information */}
              <div className="p-6">

                <div className="mb-3 flex items-center justify-between">
                  <p className="text-[10px] font-bold tracking-[0.2em] text-[#ed1745]">
                    MERN STACK · 2026
                  </p>
                </div>

                <h3 className="text-xl font-bold text-white transition-colors duration-300 group-hover:text-[#ed1745]">
                  Expense Manager
                </h3>

                <p className="mt-3 min-h-[72px] text-sm leading-7 text-gray-500">
                  An expense management application for tracking transactions, managing categories and organizing finances.
                </p>

                {/* Technologies */}
                <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">

                    <span
                      className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[10px] font-semibold text-gray-400 transition-colors group-hover:border-[#ed1745]/20"
                    >
                      React
                    </span>
                    <span
                      className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[10px] font-semibold text-gray-400 transition-colors group-hover:border-[#ed1745]/20"
                    >
                      Express
                    </span>
                    <span
                      className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[10px] font-semibold text-gray-400 transition-colors group-hover:border-[#ed1745]/20"
                    >
                      MongoDB
                    </span>

                </div>

              </div>

            </div>

        </div>

      </div>

    </section>
  )
}

export default Projects