import Link from "next/link";
import { ChevronDown } from "lucide-react";
import Image from "next/image";

export default function LuanaCVPage() {
  const experiences = [
    {
      period: "05/2026 – now",
      title: "AI Trainer & Data Evaluator (Freelance)",
      subtitle: "DataAnnotation · Remote",
      summary:
        "Evaluating and fine-tuning AI model responses, data annotation, and quality assessment.",
      details:
        "Freelance work focusing on training and optimizing large language models and AI systems. Core tasks include evaluating model outputs for accuracy, reasoning, logic, and instruction adherence, as well as annotating complex datasets and conducting comparative response evaluations to improve AI performance and safety.",
    },
    {
      period: "06/2023 – 10/2024",
      title: "Data Quality Management",
      subtitle: "Inhouse Consulting · Basler Kantonalbank",
      summary:
        "Data cleaning, analysis and restructuring, project work involving technical solutions for corporate and client data.",
      details:
        "Worked on data quality and data architecture topics in a strategic environment. I supported documentation and control of cleansing processes and helped restructure datasets applying technical solutions. I also contributed to reporting and governance-related tasks. This role strengthened my analytical thinking and my interest in the intersection of data, software and management.",
    },
    {
      period: "01/2023 – 09/2023",
      title: "Project Management Support",
      subtitle: "Cantonal Hospital Baselland",
      summary:
        "Support in digital content, website projects, and coordination tasks.",
      details:
        "I maintained website content, helped coordinate with agencies and internal stakeholders, and supported the relaunch of digital pages. The role gave me experience in structured project work, communication, and keeping an overview across different moving parts.",
    },
    {
      period: "08/2022 – 07/2023",
      title: "Internship Information Science",
      subtitle: "University Library Basel",
      summary:
        "Working with information systems, archiving data, and structuring information.",
      details:
        "Hands-on experience in data management, archival work, and library systems. I supported research data management projects, created documentation and tutorials, and worked with cataloging tools. The role also gave me insights into data quality, digitalization processes, and IT systems within an academic environment.",
    },
    {
      period: "12/2021 – 04/2022",
      title: "IT Support",
      subtitle: "Health Department",
      summary:
        "Data monitoring, IT issue handling, and practical troubleshooting.",
      details:
        "During a high-pressure operational period, I worked closely with data and software-related issues, monitored information quality, and helped solve technical problems. I also created practical workarounds when systems did not function as expected. This improved my resilience and problem-solving approach.",
    },
  ];

  const additionalExperience = [
    {
      period: "07/2021 – 09/2021",
      title: "Retail & Operations Assistant",
      company: "Migros",
      description: "Store and warehouse organization, customer service, and product merchandising.",
    },
    {
      period: "06/2020 – 10/2020",
      title: "Sales & Inventory Assistant",
      company: "Migrolino GmbH (alongside education)",
      description: "Cashier duties, inventory management, store organization, and shift settlements.",
    },
    {
      period: "06/2017 – 01/2020",
      title: "Brand Ambassador & Hostess (On-call)",
      company: "Promokant GmbH (alongside education)",
      description: "Distribution campaigns, event hostessing, product tastings, and catering.",
    },
    {
      period: "08/2016 – 05/2017",
      title: "Dialoguer / Fundraiser",
      company: "Brava NGO (Lecho GmbH)",
      description: "Direct outreach, public communication, and securing donor commitments.",
    },
  ];

  const education = [
    {
      period: "09/2023 – now",
      title: "BSc Computer Science",
      place: "University of Applied Sciences and Arts Northwestern Switzerland (FHNW)",
    },
    {
      period: "08/2022 – 07/2023",
      title: "Internship in Information Science",
      place: "University Library Basel",
    },
    {
      period: "09/2021 – 11/2021",
      title: "College of English Language",
      place: "San Diego",
    },
  ];

  const skills = [
    "English: fluent",
    "Portuguese: fluent",
    "German: native",
    "Spanish: Basic",
    "French: Basic",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-violet-50 to-emerald-50 text-mauve-800 transition-colors dark:from-[#0f0b14] dark:via-[#140f1f] dark:to-[#0b1410] dark:text-slate-100">
      <style>{`
        details > summary { list-style: none; }
        details > summary::-webkit-details-marker { display: none; }
      `}</style>

      <div className="mx-auto max-w-5xl px-6 py-12 md:px-10 md:py-20">
        {/* HEADER */}
        <header className="mx-auto max-w-3xl text-center">
          <p className="mt-5 inline-flex rounded-full border border-emerald-500/60 bg-white px-6 py-2 text-xl font-semibold text-emerald-800 shadow-sm dark:border-emerald-700/40 dark:bg-[#1a1326] dark:text-emerald-300">
            CV
          </p>

          <h1 className="mt-5 text-4xl font-semibold tracking-tight text-mauve-700 dark:text-white">
            Luana Júlia Lichtblau
          </h1>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-sm text-slate-600 dark:text-slate-300">
            <span className="rounded-full border border-violet-400 bg-white px-4 py-2 shadow-sm ring-1 ring-violet-100 dark:border-violet-700/40 dark:bg-[#181420] dark:ring-violet-900/40">
              Basel, Switzerland
            </span>
            <a
              href="mailto:luana.lichtblau@gmail.com"
              className="rounded-full border border-emerald-700/40 bg-white px-4 py-2 shadow-sm ring-1 ring-emerald-100 dark:border-emerald-700/40 dark:bg-[#181420] dark:ring-emerald-900/40"
            >
              luana.lichtblau@gmail.com
            </a>
            <a
              href="https://www.linkedin.com/in/luana-lichtblau"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-violet-400 bg-white px-4 py-2 shadow-sm ring-1 ring-violet-100 dark:border-violet-700/40 dark:bg-[#181420] dark:ring-violet-900/40"
            >
              LinkedIn Profile
            </a>
          </div>
        </header>

        {/* PROFILE + EDUCATION */}
        <section className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-2">
          <div className="rounded-[1.75rem] bg-white/80 p-8 text-center shadow ring-1 ring-violet-100 dark:bg-[#181420] dark:ring-violet-900/40">
            <h2 className="text-sm font-semibold uppercase tracking-[0.24em] text-violet-900/80 dark:text-violet-400">
              Profile
            </h2>

            <p className="mt-6 text-[15px] leading-7 text-slate-700 dark:text-slate-300">
              I am a Computer Science student with a broad set of work experience
              across different roles and work areas. I carry strong interest in
              data management and analysis as well as structured problem solving.
              I quickly adapt to new software and tools. Through experience in
              data quality management, IT support, and project coordination, I
              have developed both analytical and communication skills. I enjoy
              finding solutions for multi-layered problems by combining technical
              thinking with practical approaches. I enjoy working in small to
              medium size teams where things are collaborative and straightforward.
            </p>
          </div>

          <div className="rounded-[1.75rem] bg-white/80 p-8 text-center shadow ring-1 ring-emerald-100 dark:bg-[#181420] dark:ring-emerald-900/40">
            <h2 className="text-sm font-semibold uppercase tracking-[0.24em] text-emerald-700 dark:text-emerald-400">
              Education
            </h2>

            <div className="mt-6 space-y-5">
              {education.map((item) => (
                <div key={item.title}>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {item.period}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-emerald-600/80 dark:text-violet-300">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-700 dark:text-slate-300">
                    {item.place}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* LANGUAGES */}
        <section className="mx-auto mt-12 max-w-4xl">
          <div className="rounded-[1.75rem] bg-white/80 p-8 text-center shadow ring-1 ring-emerald-100 dark:bg-[#181420] dark:ring-emerald-900/40">
            <h2 className="text-sm font-semibold uppercase tracking-[0.24em] text-emerald-700 dark:text-emerald-400">
              Languages
            </h2>

            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-emerald-700/30 bg-emerald-100/40 px-4 py-2 text-sm text-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* TECHNICAL WORK EXPERIENCE */}
        <section className="mx-auto mt-12 max-w-3xl text-center">
          <h2 className="text-xl font-semibold uppercase tracking-[0.24em] text-mauve-700 dark:text-violet-400">
            Technical & Professional Experience
          </h2>

          <div className="mt-8 space-y-5">
            {experiences.map((job) => (
              <details
                key={job.title}
                className="group rounded-[1.75rem] bg-white/80 shadow ring-1 ring-emerald-100 dark:bg-[#181420] dark:ring-emerald-900/40"
              >
                <summary className="cursor-pointer px-6 py-6">
                  <div className="flex flex-col items-center gap-2">
                    <h3 className="text-2xl font-semibold text-violet-900/80 dark:text-violet-300">
                      {job.title}
                    </h3>

                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      {job.period}
                    </p>

                    <p className="text-slate-600 dark:text-slate-300">
                      {job.subtitle}
                    </p>

                    <p className="mt-2 max-w-xl text-sm leading-6 text-slate-700 dark:text-slate-300">
                      {job.summary}
                    </p>

                    <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-300">
                      More info
                      <ChevronDown className="h-4 w-4 transition group-open:rotate-180" />
                    </div>
                  </div>
                </summary>

                <div className="border-t border-emerald-100 px-6 py-6 dark:border-emerald-900/40">
                  <p className="text-slate-700 dark:text-slate-300">
                    {job.details}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* ADDITIONAL WORK EXPERIENCE */}
        <section className="mx-auto mt-12 max-w-3xl text-center">
          <h2 className="text-xl font-semibold uppercase tracking-[0.24em] text-mauve-700 dark:text-violet-400">
            Additional & Customer-Facing Experience
          </h2>

          <div className="mt-8">
            <details className="group rounded-[1.75rem] bg-white/80 shadow ring-1 ring-violet-100 dark:bg-[#181420] dark:ring-violet-900/40">
              <summary className="cursor-pointer px-6 py-6">
                <div className="flex flex-col items-center gap-2">
                  <h3 className="text-xl font-semibold text-violet-900/80 dark:text-violet-300">
                    Service, Retail & Direct Communication
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    2016 – 2021
                  </p>
                  <p className="mt-2 max-w-xl text-sm leading-6 text-slate-700 dark:text-slate-300">
                    Practical experience in fast-paced retail, fundraising, and customer relations alongside my education.
                  </p>
                  <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-violet-50 px-4 py-2 text-sm text-violet-700 dark:bg-violet-950/30 dark:text-violet-300">
                    View roles
                    <ChevronDown className="h-4 w-4 transition group-open:rotate-180" />
                  </div>
                </div>
              </summary>

              <div className="border-t border-violet-100 px-6 py-6 text-left dark:border-violet-900/40">
                <div className="grid gap-6 sm:grid-cols-2">
                  {additionalExperience.map((job) => (
                    <div
                      key={job.title}
                      className="rounded-xl border border-slate-100 bg-white/50 p-4 dark:border-slate-800/60 dark:bg-[#120d1a]"
                    >
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {job.period}
                      </span>
                      <h4 className="mt-1 text-base font-semibold text-violet-900/90 dark:text-violet-300">
                        {job.title}
                      </h4>
                      <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                        {job.company}
                      </p>
                      <p className="mt-2 text-xs leading-5 text-slate-600 dark:text-slate-300">
                        {job.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </details>
          </div>
        </section>

        {/* CTA CARDS */}
        <section className="mt-16">
          <div className="mb-8 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-violet-900/80 dark:text-violet-400">
              Continue exploring
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-mauve-700 dark:text-white">
              See more of my background
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-slate-600 dark:text-slate-400">
              You can return to my portfolio overview or continue to my skills
              page to explore my academic modules, technical focus, and project
              work in more detail.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <Link
              href="/"
              className="group rounded-[1.75rem] bg-white/80 p-8 shadow ring-1 ring-violet-100 transition hover:-translate-y-1 hover:shadow-xl dark:bg-[#181420] dark:ring-violet-900/40"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-violet-900/80 dark:text-violet-400">
                Portfolio
              </p>
              <h3 className="mt-4 text-2xl font-bold text-mauve-700 dark:text-white">
                Back to my portfolio page
              </h3>
              <p className="mt-4 leading-7 text-slate-600 dark:text-slate-400">
                Return to the main page to view my introduction, current goals,
                contact details, and overall profile.
              </p>
              <p className="mt-6 text-sm font-semibold text-violet-900/80 transition group-hover:text-violet-700 dark:text-violet-400 dark:group-hover:text-violet-300">
                Go to portfolio →
              </p>
            </Link>

            <Link
              href="/skills"
              className="group rounded-[1.75rem] bg-white/80 p-8 shadow ring-1 ring-emerald-100 transition hover:-translate-y-1 hover:shadow-xl dark:bg-[#181420] dark:ring-emerald-900/40"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-emerald-700/80 dark:text-emerald-400">
                Skills & Education
              </p>
              <h3 className="mt-4 text-2xl font-bold text-mauve-700 dark:text-white">
                Explore my skills page
              </h3>
              <p className="mt-4 leading-7 text-slate-600 dark:text-slate-400">
                Learn more about my completed modules, acquired skills, technical
                project work, and academic focus areas.
              </p>
              <p className="mt-6 text-sm font-semibold text-emerald-700 transition group-hover:text-emerald-800 dark:text-emerald-400 dark:group-hover:text-emerald-300">
                View skills →
              </p>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}