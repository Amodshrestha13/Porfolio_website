import { GraduationCap, CalendarDays, ArrowUpRight } from "lucide-react"

function Education() {

  const education = [
    {
      year: "2022 – 2026",
      degree: "BSc (Hons) Computing",
      institution: "The British College",
      description: "Computing, software development, programming and database technologies."
    },
    {
      year: "2021 – 2023",
      degree: "High School Diploma",
      institution: "National College of Computer Science (NCCS)",
      description: "Higher secondary education with a foundation in computing."
    }
  ];

  return (
    <section
      id="education"
      className="relative overflow-hidden border-t border-white/10 bg-[#090909] px-6 py-28"
    >

      <div className="absolute -right-40 top-20 h-80 w-80 rounded-full bg-[#ed1745]/5 blur-[120px]"></div>

      <div className="relative mx-auto max-w-6xl">

        {/* Heading */}
        <div className="mb-14 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">

          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-[#ed1745]">
              Academic background
            </p>

            <h2 className="text-4xl font-bold text-white sm:text-5xl">
              My <span className="text-[#ed1745]">Education.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-gray-500">
            My academic journey has helped me build a strong foundation
            in computing, programming, and software development.
          </p>

        </div>

        {/* Education Cards */}
        <div className="grid gap-6 md:grid-cols-2">

          {education.map((item, index) => (

            <div
              key={item.degree}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#111111] p-7 transition duration-300 hover:-translate-y-2 hover:border-[#ed1745]/50 hover:shadow-[0_15px_50px_rgba(237,23,69,0.08)] sm:p-9"
            >

              {/* Top section */}
              <div className="flex items-center justify-between">

                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#ed1745]/20 bg-[#ed1745]/10 text-[#ed1745]">
                  <GraduationCap size={23} />
                </div>

                <span className="text-5xl font-bold text-white/[0.04] transition-all duration-500 ease-out group-hover:translate-x-2 group-hover:scale-110 group-hover:text-[#ed1745]/20">
  0{index + 1}
</span>

              </div>

              {/* Year */}
              <div className="mt-8 flex items-center gap-2 text-xs font-semibold tracking-wider text-[#ed1745]">
                <CalendarDays size={14} />
                {item.year}
              </div>

              {/* Details */}
              <h3 className="mt-4 text-2xl font-bold text-white transition group-hover:text-[#ed1745]">
                {item.degree}
              </h3>

              <p className="mt-3 text-sm font-medium text-gray-300">
                {item.institution}
              </p>

              <p className="mt-5 text-sm leading-7 text-gray-500">
                {item.description}
              </p>

              {/* Bottom decoration */}
              <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">

                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-600">
                  Academic qualification
                </span>

                

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  )
}

export default Education