import { ArrowRight, ArrowUpRight } from "lucide-react";
import eCommerce from "./assets/e-commercewebsite.png";
import expensetracker from "./assets/expensetracker.png";
import movie from "./assets/moviewebsite.png";

function Projects() {

  const projects = [
    {
      number: "01",
      category: "FULL STACK · 2026",
      title: "Clothing E-Commerce",
      description:
        "An online shopping platform for browsing products, managing categories and handling shopping experiences.",
      technologies: ["React", "Node.js", "MongoDB"],
      image: eCommerce,
    },
    {
      number: "02",
      category: "FRONTEND · 2026",
      title: "Movie Browsing Website",
      description:
        "A movie discovery application featuring API integration, movie listings and search functionality.",
      technologies: ["React", "JavaScript", "API"],
      image: movie,
    },
    {
      number: "03",
      category: "MERN STACK · 2026",
      title: "Expense Manager",
      description:
        "An expense management application for tracking transactions, managing categories and organizing finances.",
      technologies: ["React", "Express", "MongoDB"],
      image: expensetracker,
    }
  ];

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

          {projects.map((project) => (

            <div
              key={project.number}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-[#111111] transition-all duration-500 hover:-translate-y-2 hover:border-[#ed1745]/40 hover:shadow-2xl hover:shadow-[#ed1745]/10"
            >

              {/* Image Preview */}
              <div className="relative h-60 overflow-hidden bg-[#171717]">

                <img
                  src={project.image}
                  alt={`${project.title} website preview`}
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10" />

                {/* Project Number */}
                <span className="absolute left-5 top-5 rounded-lg border border-white/10 bg-black/60 px-3 py-2 text-xs font-bold tracking-widest text-white backdrop-blur-md">
                  {project.number}
                </span>

                {/* Category */}
                <span className="absolute bottom-5 left-5 rounded-full border border-white/10 bg-black/60 px-3 py-1.5 text-[9px] font-bold tracking-widest text-white backdrop-blur-md">
                  {project.category.split(" · ")[0]}
                </span>

                

              </div>

              {/* Project Information */}
              <div className="p-6">

                <div className="mb-3 flex items-center justify-between">
                  <p className="text-[10px] font-bold tracking-[0.2em] text-[#ed1745]">
                    {project.category}
                  </p>
                </div>

                <h3 className="text-xl font-bold text-white transition-colors duration-300 group-hover:text-[#ed1745]">
                  {project.title}
                </h3>

                <p className="mt-3 min-h-[72px] text-sm leading-7 text-gray-500">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">

                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[10px] font-semibold text-gray-400 transition-colors group-hover:border-[#ed1745]/20"
                    >
                      {tech}
                    </span>
                  ))}

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  )
}

export default Projects