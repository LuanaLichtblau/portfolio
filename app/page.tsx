import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-100 via-violet-50 to-emerald-50 text-mauve-800 transition-colors dark:from-mauve-900 dark:via-mauve-900 dark:to-mauve-900 dark:text-slate-100">
      <section className="mx-auto flex max-w-6xl flex-col gap-14 px-6 py-16 md:px-10 lg:flex-row lg:items-center lg:justify-between lg:py-24">
        <div className="max-w-2xl">
          <p className="mb-4 inline-block rounded-full font-semibold border border-violet-900/40 bg-white px-4 py-2 text-sm font-medium text-violet-950/70 shadow-sm transition-colors dark:border-violet-800/80 dark:bg-mauve-800 dark:text-violet-300">
            Portfolio
          </p>

          <h1 className="text-4xl font-bold leading-tight tracking-tight text-mauve-800 md:text-5xl lg:text-6xl dark:text-white">
            Hi, I’m Luana
          </h1>

          <p className="mt-6 text-lg leading-8 text-slate-700 md:text-xl dark:text-slate-300">
            Swiss-based Computer Science student with{" "}
            <span className="font-semibold text-emerald-700/80 dark:text-emerald-500">
              EU and Brazilian citizenship
            </span>
            , seeking opportunities to work and study.
          </p>

          <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 md:text-lg dark:text-slate-400">
            Curious by nature and keen on using modern technologies to find simple and smart solutions. I am striving to work in an innovative environment where I can learn, grow, and deliver work that creates real value.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <span className="rounded-full border border-violet-300 bg-white px-4 py-2 text-sm text-slate-700 shadow-sm ring-1 ring-violet-100 transition-colors dark:border-violet-800/80 dark:bg-mauve-700/50 dark:text-slate-200 dark:ring-violet-900">
              Based in Switzerland
            </span>
            <span className="rounded-full border border-emerald-700/40 bg-white px-4 py-2 text-sm text-slate-700 shadow-sm ring-1 ring-emerald-100 transition-colors dark:border-emerald-800 dark:bg-emerald-900/30 dark:text-slate-200 dark:ring-emerald-900">
              Austrian & Brazilian Citizenship
            </span>
            <span className="rounded-full border border-violet-300 bg-white px-4 py-2 text-sm text-slate-700 shadow-sm ring-1 ring-violet-100 transition-colors dark:border-violet-800/80 dark:bg-mauve-700/50 dark:text-slate-200 dark:ring-violet-900">
              Willing to Relocate
            </span>
            <span className="rounded-full border border-emerald-700/40 bg-white px-4 py-2 text-sm text-slate-700 shadow-sm ring-1 ring-emerald-100 transition-colors dark:border-emerald-800 dark:bg-emerald-900/30 dark:text-slate-200 dark:ring-emerald-900">
              Interested in Remote & Hybrid Roles
            </span>
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/skills"
              className="rounded-xl bg-violet-900/80 px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-purple-400 dark:bg-violet-500/70 dark:hover:bg-violet-400"
            >
              Skill Set & Current Education
            </Link>

            <Link
              href="/cv"
              className="rounded-xl border-2
             border-emerald-700/20 bg-emerald-700/40 px-6 py-3 text-sm font-semibold text-emerald-700 shadow-sm transition hover:bg-emerald-50 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300 dark:hover:bg-emerald-300/30"
            >
              Work Experience
            </Link>
          </div>
        </div>
<div className="flex flex-col items-center lg:items-end gap-4">
  
  {/* IMAGE */}
  <div className="flex h-80 w-72 items-center justify-center rounded-3xl border border-white/60 bg-white/70 p-4 shadow-xl backdrop-blur transition-colors dark:border-slate-800 dark:bg-mauve-800/70 md:h-96 md:w-80">
    <Image 
      src="/final.jpeg"
      alt="Luana portrait"
      width={400}
      height={500}
      className="h-full w-full rounded-2xl object-cover"
    />
  </div>

  {/* CONTACT */}
  <div className="flex flex-col gap-3 w-full max-w-xs">
    
    <a
      className="text-center  px-4 py-2 text-2xl font-bold text-mauve-800 dark:text-slate-200"
    >
      Contact
    </a>
    <a
      href="mailto:luana.lichtblau@gmail.com"
      className="text-center rounded-xl border border-violet-300 bg-white px-4 py-2 text-sm font-medium text-mauve-800 shadow-sm transition hover:bg-violet-50 dark:border-violet-700/40 dark:bg-mauve-800 dark:text-slate-200 dark:hover:bg-mauve-700"
    >
      luana.lichtblau@gmail.com
    </a>

    <a
      href="https://www.linkedin.com/in/luana-lichtblau"
      target="_blank"
      rel="noopener noreferrer"
      className="text-center rounded-xl border border-emerald-700/40 bg-white px-4 py-2 text-sm font-medium text-emerald-700 shadow-sm transition hover:bg-emerald-50 dark:border-emerald-700/40 dark:bg-emerald-950/30 dark:text-emerald-300 dark:hover:bg-emerald-900/40"
    >
      LinkedIn Profile
    </a>

  </div>

</div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20 md:px-10">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-violet-900/80 dark:text-violet-400">
            Find out more
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-mauve-800 dark:text-white">
            Explore my background
          </h2>
          <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-400">
            Learn more about my academic background, technical skill set, and
            professional experience.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Link
            href="/skills"
            className="group rounded-3xl bg-white p-8 shadow-md ring-1 ring-violet-200 transition hover:-translate-y-1 hover:shadow-xl dark:bg-mauve-800 dark:ring-violet-900"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-violet-900/80 dark:text-violet-400">
              Skill Set & Education
            </p>
            <h3 className="mt-4 text-2xl font-bold text-mauve-800 dark:text-white">
              Current education, modules, and academic projects
            </h3>
            <p className="mt-4 leading-7 text-slate-600 dark:text-slate-400">
              Discover the university modules I’ve taken, the technical skills
              I developed through them, and the project work that shaped my
              practical knowledge.
            </p>
            <p className="mt-6 text-sm font-semibold text-emerald-700/60 group-hover:text-emerald-700/80 dark:text-emerald-400 dark:group-hover:text-emerald-300">
              View skill set →
            </p>
          </Link>

          <Link
            href="/cv"
            className="group rounded-3xl bg-white p-8 shadow-md ring-1 ring-emerald-100 transition hover:-translate-y-1 hover:shadow-xl dark:bg-mauve-800 dark:ring-emerald-900"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-700/80 dark:text-emerald-400">
              Work Experience
            </p>
            <h3 className="mt-4 text-2xl font-bold text-mauve-800 dark:text-white">
              Professional roles, internships, and responsibilities
            </h3>
            <p className="mt-4 leading-7 text-slate-600 dark:text-slate-400">
              Explore my work experience, previous roles, and practical
              contributions across different teams, tasks, and environments.
            </p>
            <p className="mt-6 text-sm font-semibold text-violet-400 group-hover:text-violet-900/80 dark:text-violet-400 dark:group-hover:text-violet-300">
              View work experience →
            </p>
          </Link>
        </div>
      </section>
    </main>
  );
}