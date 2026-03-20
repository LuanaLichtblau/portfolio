import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-zinc-100 text-slate-900">
      <section className="mx-auto flex max-w-6xl flex-col gap-14 px-6 py-16 md:px-10 lg:flex-row lg:items-center lg:justify-between lg:py-24">
        <div className="max-w-2xl">
          <p className="mb-4 inline-block rounded-full border border-violet-200 bg-white px-4 py-2 text-sm font-medium text-violet-700 shadow-sm">
            Portfolio
          </p>

          <h1 className="text-4xl font-bold leading-tight tracking-tight text-slate-900 md:text-5xl lg:text-6xl">
            Hi, I’m Luana Júlia Lichtblau
          </h1>

          <p className="mt-6 text-lg leading-8 text-slate-700 md:text-xl">
            Swiss-based Computer Science student with Austrian and Brazilian
            citizenship, open to international opportunities and global work
            environments.
          </p>

          <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 md:text-lg">
            I am highly motivated to build my career in an international
            setting, continue learning through new challenges, and grow in
            environments that combine technology, collaboration, and real-world
            problem solving.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <span className="rounded-full bg-white px-4 py-2 text-sm text-slate-700 shadow-sm ring-1 ring-slate-200">
              Based in Switzerland
            </span>
            <span className="rounded-full bg-white px-4 py-2 text-sm text-slate-700 shadow-sm ring-1 ring-slate-200">
              Austrian & Brazilian Citizenship
            </span>
            <span className="rounded-full bg-white px-4 py-2 text-sm text-slate-700 shadow-sm ring-1 ring-slate-200">
              Willing to Relocate
            </span>
            <span className="rounded-full bg-white px-4 py-2 text-sm text-slate-700 shadow-sm ring-1 ring-slate-200">
              Interested in Remote Roles
            </span>
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/skills"
              className="rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-violet-700"
            >
              Skill Set & Current Education
            </Link>

            <Link
              href="/cv"
              className="rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 shadow-sm transition hover:bg-slate-100"
            >
              Work Experience
            </Link>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <div className="flex h-80 w-72 items-center justify-center rounded-3xl border border-white/60 bg-white/70 p-4 shadow-xl backdrop-blur md:h-96 md:w-80">
            <div className="flex h-full w-full items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-100 text-center text-sm text-slate-500">
              Your photo here
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20 md:px-10">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-violet-600">
            Find out more
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
            Explore my background
          </h2>
          <p className="mt-3 max-w-2xl text-slate-600">
            Learn more about my academic background, technical skill set, and
            professional experience.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Link
            href="/skills"
            className="group rounded-3xl bg-white p-8 shadow-md ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-xl"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-600">
              Skill Set & Education
            </p>
            <h3 className="mt-4 text-2xl font-bold text-slate-900">
              Current education, modules, and academic projects
            </h3>
            <p className="mt-4 leading-7 text-slate-600">
              Discover the university modules I’ve taken, the technical skills
              I developed through them, and the project work that shaped my
              practical knowledge.
            </p>
            <p className="mt-6 text-sm font-semibold text-violet-700 group-hover:text-violet-800">
              View skill set →
            </p>
          </Link>

          <Link
            href="/cv"
            className="group rounded-3xl bg-white p-8 shadow-md ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-xl"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-fuchsia-600">
              Work Experience
            </p>
            <h3 className="mt-4 text-2xl font-bold text-slate-900">
              Professional roles, internships, and responsibilities
            </h3>
            <p className="mt-4 leading-7 text-slate-600">
              Explore my work experience, previous roles, and practical
              contributions across different teams, tasks, and environments.
            </p>
            <p className="mt-6 text-sm font-semibold text-violet-700 group-hover:text-violet-800">
              View work experience →
            </p>
          </Link>
        </div>
      </section>
    </main>
  );
}