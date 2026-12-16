import image from "./assets/Profile.JPG"


function Top() {
  return (
    <section id="home" className="bg-[#090909] px-6 pb-16 pt-16">

      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">

        <div>

          <p className="mb-6 text-xs font-bold tracking-[0.2em] text-[#ed1745]">
            WEB DEVELOPER · KATHMANDU
          </p>

          <h1 className="text-5xl text-white font-extrabold leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
            I build things
            <br />
            that <span className="text-[#ed1745]">work</span>
            <br />
            look great
            <br />
            and feel
            <br />
            simple.
          </h1>

          <p className="mt-7 max-w-md text-sm leading-7 text-gray-400">
            
            "I'm a passionate Web Developer who turns ideas into functional, responsive, and engaging web applications. I focus on writing clean code, building scalable solutions, and creating intuitive user experiences using modern technologies like React.js, Node.js, and MongoDB."
          </p>

          <div className="mt-8 flex flex-wrap gap-3">

            <a
              href="#work"
              className="bg-[#ed1745] px-6 py-4 text-xs font-bold text-white hover:bg-[#c91039]"
            >
              View selected work
            </a>

            <a
              href="/Amod_Shrestha_Full_Stack_Developer_CV.pdf"
              download
              className="border border-white/10 px-6 py-4 text-xs font-bold text-white hover:border-[#ed1745]"
            >
              Download CV
            </a>

          </div>

        </div>


          <div className="flex h-[420px] items-end justify-center overflow-hidden border border-white/10 bg-[#171112] p-5">

            <img
                src={image}
                alt="Amod Shrestha - Web Developer"
                className="h-full w-full rounded-2xl object-cover object-center"
            />

            </div>

        

      </div>

    </section>
  );
}

export default Top
