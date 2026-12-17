function About() {

  const skills = [
    "React.js",
    "JavaScript",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Tailwind CSS",
    "Python",
    "PostgreSQL"
  ]

  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-white/10 bg-[#090909] px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28"
    >

      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-72 w-72 rounded-full bg-[#ed1745]/5 blur-[120px]"></div>

      <div className="relative mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">

        {/* Left side */}
        <div className="text-center lg:text-left">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-[#ed1745] sm:mb-5">
            Get to know me
          </p>

          <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            A little about
            <span className="block text-[#ed1745]">my journey.</span>
          </h2>

          <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-[#ed1745] sm:mt-8 lg:mx-0"></div>

          <p className="mx-auto mt-6 max-w-md text-sm leading-7 text-gray-500 lg:mx-0 lg:max-w-xs">
            Passionate about technology, creative problem-solving, and
            building digital experiences that make a difference.
          </p>
        </div>

        {/* Right side */}
        <div className="min-w-0">

          <div className="space-y-5">
            <div className="rounded-2xl border border-white/10 bg-[#111111] p-5 transition duration-300 hover:border-[#ed1745]/40 sm:p-8">
              <p className="text-base font-semibold leading-7 text-gray-200 sm:text-lg sm:leading-8">
                I'm <span className="text-white">Amod Shrestha</span>, a
                Computing graduate with a strong interest in web development
                and software engineering. I enjoy building responsive web
                applications and solving real-world problems through
                technology. I'm continuously learning new technologies and
                looking forward to growing as a web developer.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#111111] p-5 transition duration-300 hover:border-[#ed1745]/40 sm:p-8">
              <p className="text-sm leading-7 text-gray-400 sm:leading-8">
                My experience includes frontend development, backend
                development, database management and working with APIs.
                I'm continuously improving my skills and exploring modern
                technologies to build better and more efficient applications.
              </p>
            </div>
          </div>

          {/* Skills */}
          <div className="mt-10">

            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xs font-bold uppercase tracking-widest text-white sm:text-sm">
                Technologies I work with
              </h3>

              <span className="text-xs text-gray-600">
                {skills.length} Skills
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {skills.map((skill) => (
                <div
                  key={skill}
                  className="group flex min-w-0 items-center gap-2 rounded-lg border border-white/10 bg-[#111111] px-3 py-4 transition duration-300 hover:-translate-y-1 hover:border-[#ed1745]/50 hover:bg-[#ed1745]/5"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#ed1745] transition group-hover:scale-150"></span>

                  <span className="text-xs font-medium text-gray-400 transition group-hover:text-white">
                    {skill}
                  </span>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  )
}

export default About
