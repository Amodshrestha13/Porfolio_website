
function Statistics() {

  const statistics = [
    { number: "05+", label: "Projects developed" },
    { number: "13+", label: "Technologies explored" },
    { number: "02", label: "Education qualifications" },
    { number: "2026", label: "BSc study end year" }
  ];

  return (
    <section className="bg-[#090909] px-6">

      <div className="mx-auto grid max-w-6xl grid-cols-2 border-y border-white/10 py-8 md:grid-cols-4">

        {statistics.map((item) => (

          <div key={item.label} className="py-3">

            <h2 className="text-3xl font-bold text-[#ed1745]">
              {item.number}
            </h2>

            <p className="mt-2 text-xs text-gray-500">
              {item.label}
            </p>

          </div>

        ))}

      </div>

    </section>
  )
}

export default Statistics;
