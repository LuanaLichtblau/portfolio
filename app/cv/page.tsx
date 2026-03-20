import { ChevronDown } from "lucide-react";

export default function LuanaCVPage() {
  const experiences = [
    {
      period: "06/2023 – 10/2024",
      title: "Data Quality Management",
      subtitle: "Inhouse Consulting · Basler Kantonalbank",
      summary:
        "Data cleaning, analysis and restructuring, project work involving technical solutions for cooperate and client data",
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
    }
  ];

  const education = [
    {
      period: "09/2023 – now",
      title: "BSc Computer Science",
      place: "University of Applied Sciences and Arts Northwestern Switzerland (FHNW)",
      note: "Expected graduation: 2027",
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
    }
  ];

  const skills = ["Java", "Python", "SQL", "Docker", "Maven", "Mockito", "OpenRefine", "Microsoft 365"];

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(191,219,254,0.6),transparent_30%),linear-gradient(180deg,#fff7fb_0%,#f8fafc_45%,#eef6ff_100%)] text-slate-800">
      <style>{`
        details > summary { list-style: none; }
        details > summary::-webkit-details-marker { display: none; }
      `}</style>

      <div className="mx-auto max-w-5xl px-6 py-12 md:px-10 md:py-20">
        <header className="mx-auto max-w-3xl text-center">
           <p className="mt-5 inline-flex rounded-full border border-fuchsia-200 bg-white/70 px-6 py-2 text-xl text-fuchsia-700 shadow-sm backdrop-blur">
            CV
          </p>
          <h1 className="mt-5 text-4xl font-semibold tracking-tight text-slate-900 md:text-4xl">
            Luana Júlia Lichtblau
          </h1>
         
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-sm text-slate-600">
            <span className="rounded-full bg-white/80 px-4 py-2 shadow-sm ring-1 ring-slate-200">Basel, Switzerland</span>
            <span className="rounded-full bg-white/80 px-4 py-2 shadow-sm ring-1 ring-slate-200">luana.lichtblau@gmail.com</span>
            <span className="rounded-full bg-white/80 px-4 py-2 shadow-sm ring-1 ring-slate-200">+41 79 969 88 23</span>
          </div>
        </header>
          <section className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-2">
          
          <div className="rounded-[1.75rem] bg-white/80 p-8 text-center shadow-[0_16px_50px_rgba(15,23,42,0.08)] ring-1 ring-slate-200/70">
            <h2 className="text-sm font-semibold uppercase tracking-[0.24em] text-fuchsia-600">
              Profile
            </h2>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <p className="mx-auto mt-5 max-w-2xl text-center text-[15px] leading-7 text-slate-700 md:text-base">
            I am a Computer Science student with a broad set of work experience across different roles and work areas. I carry strong interest in data management and analysis as well as
            structured problem solving. I quickly adapt to new software and tools. 
            Through experience in data quality management, IT
            support, and project coordination, I have developed both analytical and
            communication skills. I enjoy finding solutions for multi-layered problems by combining technical thinking with
            practical approaches. 
            I enjoy working in small to medium size teams where things are collaborative and straightforward. 
            </p>
            </div>
          </div>
          <div className="rounded-[1.75rem] bg-white/80 p-8 text-center shadow-[0_16px_50px_rgba(15,23,42,0.08)] ring-1 ring-slate-200/70">
            <h2 className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-600">
              Education
            </h2>
            <div className="mt-6 space-y-5">
              {education.map((item) => (
                <div key={`${item.period}-${item.title}`}>
                  <p className="text-sm text-slate-500">{item.period}</p>
                  <h3 className="mt-1 text-lg font-semibold text-violet-700">{item.title}</h3>
                  <p className="mt-1 text-sm text-slate-700">{item.place}</p>
                  {item.note ? <p className="mt-1 text-sm text-slate-500">{item.note}</p> : null}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto mt-12 max-w-3xl">
          <div className="text-center">
            <h2 className="text-xl font-semibold uppercase tracking-[0.24em] text-violet-600">
              Technical Work Experience
            </h2>
            <p className="mt-3 text-sm text-slate-500">Click on a role to open more information</p>
          </div>

          <div className="mt-8 space-y-5">
            {experiences.map((job) => (
              <details
                key={`${job.period}-${job.title}`}
                className="group overflow-hidden rounded-[1.75rem] bg-white/80 text-center shadow-[0_16px_50px_rgba(15,23,42,0.08)] ring-1 ring-slate-200/70 backdrop-blur transition hover:-translate-y-0.5"
              >
                <summary className="cursor-pointer px-6 py-6 md:px-8">
                  <div className="flex flex-col items-center gap-3">
                    <p className="text-sm font-medium tracking-wide text-slate-500">{job.period}</p>
                    <h3 className="text-2xl font-semibold tracking-tight text-fuchsia-700 md:text-3xl">
                      {job.title}
                    </h3>
                    <p className="max-w-2xl text-sm text-slate-600 md:text-base">{job.subtitle}</p>
                    <p className="max-w-2xl text-sm leading-6 text-slate-700">{job.summary}</p>

                    <div className="mt-2 inline-flex items-center gap-2 rounded-full bg-fuchsia-50 px-4 py-2 text-sm font-medium text-fuchsia-700 ring-1 ring-fuchsia-100 transition group-open:bg-sky-50 group-open:text-sky-700 group-open:ring-sky-100">
                      <span>More info</span>
                      <ChevronDown className="h-4 w-4 transition duration-300 group-open:rotate-180" />
                    </div>
                  </div>
                </summary>

                <div className="border-t border-slate-100 bg-gradient-to-b from-white to-sky-50/50 px-6 py-6 md:px-10">
                  <div className="mx-auto max-w-2xl rounded-3xl bg-white/90 px-6 py-5 shadow-sm ring-1 ring-slate-100">
                    <p className="text-[15px] leading-7 text-slate-700 md:text-base">
                      {job.details}
                    </p>
                  </div>
                </div>
              </details>
            ))}
          </div>
        </section>

        <section className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-2">
         
          <div className="rounded-[1.75rem] bg-white/80 p-8 text-center shadow-[0_16px_50px_rgba(15,23,42,0.08)] ring-1 ring-slate-200/70">
            <h2 className="text-sm font-semibold uppercase tracking-[0.24em] text-fuchsia-600">
              Skills
            </h2>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-gradient-to-r from-fuchsia-50 to-sky-50 px-4 py-2 text-sm font-medium text-slate-700 ring-1 ring-slate-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
