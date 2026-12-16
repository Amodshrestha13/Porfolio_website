
function Footer() {
  return (
    <footer className="bg-[#090909] px-6 pb-8">

      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-5 text-xs text-gray-500 sm:flex-row">

        <p className="text-xs text-gray-500">
         Amod Shrestha. Designed & developed with care.
        </p>
        <div className="flex gap-6">

          <a
            href="https://www.instagram.com/a.m.d_002?fqnt=YTc1MmplNGJ2ZXlz&utm_source=qr"
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#ed1745]"
          >
            Instragram
          </a>

          <a
            href="https://github.com/Amodshrestha13"
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#ed1745]"
          >
            GitHub
          </a>

        </div>

      </div>

    </footer>
  )
}

export default Footer
