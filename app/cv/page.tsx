import { ChevronDown } from "lucide-react";
import Image from "next/image";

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
    },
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
    },
  ];

  const skills = [
    "Java",
    "Python",
    "SQL",
    "Docker",
    "Mockito",
    "OpenRefine",
    "Microsoft 365",
    "Excel"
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
            <a  href="mailto:luana.lichtblau@gmail.com" 
            className="rounded-full border border-emerald-700/40 bg-white px-4 py-2 shadow-sm ring-1 ring-emerald-100 dark:border-emerald-700/40 dark:bg-[#181420] dark:ring-emerald-900/40">
              luana.lichtblau@gmail.com
            </a>
            <a href="https://www.linkedin.com/in/luana-lichtblau"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-violet-400 bg-white px-4 py-2 shadow-sm ring-1 ring-violet-100 dark:border-violet-700/40 dark:bg-[#181420] dark:ring-violet-900/40">

          
                  LinkedIn Profile
              
            </a>
          </div>
        </header>

        {/* PROFILE + EDUCATION */}
        <section className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-2">

          <div className="rounded-[1.75rem] bg-white/80 p-8 text-center shadow ring-1 ring-violet-100 dark:bg-[#181420] dark:ring-violet-900/40">
            <h2 className="text-sm font-semibold uppercase tracking-[0.24em] text-violet-700 dark:text-violet-400">
              Profile
            </h2>

            <p className="mt-6 text-[15px] leading-7 text-slate-700 dark:text-slate-300">
              I am a Computer Science student with a broad set of work experience across different roles and work areas. I carry strong interest in data management and analysis as well as structured problem solving. I quickly adapt to new software and tools. Through experience in data quality management, IT support, and project coordination, I have developed both analytical and communication skills. I enjoy finding solutions for multi-layered problems by combining technical thinking with practical approaches. I enjoy working in small to medium size teams where things are collaborative and straightforward.
            </p>
          </div>

          <div className="rounded-[1.75rem] bg-white/80 p-8 text-center shadow ring-1 ring-emerald-100 dark:bg-[#181420] dark:ring-emerald-900/40">
            <h2 className="text-sm font-semibold uppercase tracking-[0.24em] text-emerald-700 dark:text-emerald-400">
              Education
            </h2>

            <div className="mt-6 space-y-5">
              {education.map((item) => (
                <div key={item.title}>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{item.period}</p>
                  <h3 className="mt-1 text-lg font-semibold text-emerald-600/80 dark:text-violet-300">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-700 dark:text-slate-300">{item.place}</p>
                  {item.note && (
                    <p className="text-sm text-slate-500 dark:text-slate-400">{item.note}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section className="mx-auto mt-12 max-w-3xl text-center">
          <h2 className="text-xl font-semibold uppercase tracking-[0.24em] text-mauve-700 dark:text-violet-400">
            Work Experience
          </h2>

          <div className="mt-8 space-y-5">
            {experiences.map((job) => (
              <details key={job.title} className="group rounded-[1.75rem] bg-white/80 shadow ring-1 ring-emerald-100 dark:bg-[#181420] dark:ring-emerald-900/40">
                
                <summary className="px-6 py-6 cursor-pointer">
  <div className="flex flex-col items-center gap-2">
    
    <h3 className="text-2xl font-semibold text-violet-700 dark:text-violet-300">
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
                  <p className="text-slate-700 dark:text-slate-300">{job.details}</p>
                </div>

              </details>
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section className="mx-auto mt-12 max-w-4xl">
          <div className="rounded-[1.75rem] bg-white/80 p-8 text-center shadow ring-1 ring-emerald-100 dark:bg-[#181420] dark:ring-emerald-900/40">
            <h2 className="text-sm font-semibold uppercase tracking-[0.24em] text-emerald-700 dark:text-emerald-400">
              Skills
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

      </div>
    </div>
  );
}