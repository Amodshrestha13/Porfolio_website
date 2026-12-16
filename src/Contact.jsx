import { Mail, Phone } from "lucide-react";

function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/10 bg-[#090909] px-6 py-28"
    >
      <div className="mx-auto max-w-6xl">

        <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#141414] p-8 sm:p-12 lg:p-16">

          {/* Background decoration */}
          <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[#ed1745]/10 blur-[100px] transition duration-700 group-hover:bg-[#ed1745]/20"></div>

          <div className="relative z-10">

            <p className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-[#ed1745]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#ed1745]"></span>
              Get in touch
            </p>

            <div className="flex flex-col justify-between gap-12 lg:flex-row lg:items-end">

              {/* Heading */}
              <div>
                <h2 className="max-w-2xl text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
                  Have a project in
                  <span className="block text-[#ed1745]">
                    mind? Let's talk.
                  </span>
                </h2>

                <p className="mt-6 max-w-md text-sm leading-7 text-gray-400">
                  I'm always interested in discussing new ideas,
                  creative projects, and opportunities to build
                  something meaningful.
                </p>
              </div>

              {/* Contact Details */}
<div className="flex w-full flex-col gap-7 lg:max-w-sm">

            {/* Phone */}
            <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#ed1745]">
                <Phone size={20} />
                </div>

                <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500">
                    Phone
                </p>

                <p className="mt-1 text-sm font-semibold text-white">
                    9813951342
                </p>
                </div>
            </div>

            {/* Email */}
            <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#ed1745]">
                <Mail size={20} />
                </div>

                <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500">
                    Email
                </p>

                <p className="mt-1 break-all text-sm font-semibold text-white">
                    aamodshrestha7@example.com
                </p>
                </div>
            </div>

            </div>

            </div>

            {/* Bottom Line */}
            <div className="mt-14 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">

              <p className="text-xs text-gray-500">
                Have an idea? I'd love to hear about it.
              </p>

              <p className="text-xs font-semibold tracking-widest text-gray-500">
                KATHMANDU, NEPAL
              </p>

            </div>

          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact;