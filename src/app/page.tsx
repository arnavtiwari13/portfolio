"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useAnimation } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Moon,
  Phone,
  Send,
  Sun,
  Code2,
  Globe2,
  Database,
  Server,
  Brain,
  GitBranch,
} from "lucide-react";
import { Montserrat, Poppins } from "next/font/google";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["300", "400", "500", "600", "700"],
});

type SkillGroup = {
  title: string;
  icon: ReactNode;
  items: string[];
};

type Project = {
  title: string;
  duration: string;
  category: string;
  link?: string;
  tech: string[];
  bullets: string[];
  featured?: boolean;
};

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [scrollTopVisible, setScrollTopVisible] = useState(false);
  const controls = useAnimation();

  const homeRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);
  const projectsRef = useRef<HTMLDivElement>(null);
  const educationRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);

  const navItems = [
    { label: "Home", ref: homeRef },
    { label: "About", ref: aboutRef },
    { label: "Skills", ref: skillsRef },
    { label: "Projects", ref: projectsRef },
    { label: "Education", ref: educationRef },
    { label: "Contact", ref: contactRef },
  ] as const;

  const skillGroups: SkillGroup[] = [
    {
      title: "Languages",
      icon: <Code2 size={20} />,
      items: ["Java", "Python", "JavaScript"],
    },
    {
      title: "Frontend",
      icon: <Globe2 size={20} />,
      items: ["HTML", "CSS", "React"],
    },
    {
      title: "Backend",
      icon: <Server size={20} />,
      items: ["Node.js", "REST APIs", "OpenAI API"],
    },
    {
      title: "Databases & Tools",
      icon: <Database size={20} />,
      items: ["MongoDB", "Git", "GitHub", "DBMS"],
    },
    {
      title: "Core CS",
      icon: <Brain size={20} />,
      items: ["DSA", "Problem Solving", "OOPs"],
    },
    {
      title: "Workflow",
      icon: <GitBranch size={20} />,
      items: ["Responsive UI", "Version Control", "Debugging"],
    },
  ];

  const projects: Project[] = [
    {
      title: "Full Stack AI Trip Planner",
      duration: "Ongoing",
      category: "AI Web App",
      tech: ["React", "Node.js", "MongoDB", "OpenAI API"],
      link: "#",
      featured: true,
      bullets: [
        "Built an AI-powered trip planner to generate personalized itineraries.",
        "Developed secure REST APIs, smart recommendations, and a responsive cloud-based UI.",
        "Focused on clean UX and scalable full-stack architecture.",
      ],
    },
    {
      title: "Engineer’s Toolkit",
      duration: "Mini Project",
      category: "Utility Platform",
      tech: ["HTML", "CSS", "JavaScript", "Git"],
      bullets: [
        "Created a multi-utility web platform with calculator, matrix solver, sorting visualizer, and graph plotter.",
        "Implemented responsive UI and real-time logic for smooth usage.",
        "Managed the project with Git-based version control.",
      ],
    },
    {
      title: "Weather Forecast App",
      duration: "Mini Project 2025",
      category: "Frontend + API",
      tech: ["HTML", "CSS", "JavaScript", "OpenWeather API"],
      bullets: [
        "Developed a real-time weather app using OpenWeather API with dynamic UI updates and error handling.",
        "Built responsive interfaces using HTML, CSS, and JavaScript.",
        "Tracked and managed code using Git & GitHub.",
      ],
    },
  ];

  const education = [
    {
      title: "Bachelor of Technology - Computer Science (Data Science)",
      place: "Pranveer Singh Institute Of Technology, Kanpur",
      duration: "2023 - 2027",
      score: "CGPA: 7.62",
    },
    {
      title: "Senior Secondary (UP Board)",
      place: "BNSD Shiksha Niketan Inter College, Kanpur",
      duration: "2022 - 2023",
      score: "72%",
    },
    {
      title: "Secondary (UP Board)",
      place: "BNSD Shiksha Niketan Inter College, Kanpur",
      duration: "2020 - 2021",
      score: "79%",
    },
  ];

  const scrollToSection = (ref: React.RefObject<HTMLDivElement | null>) => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrollTopVisible(window.scrollY > 350);
      if (window.scrollY > 350) {
        controls.start({ opacity: 1, y: 0 });
      } else {
        controls.start({ opacity: 0, y: 24 });
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [controls]);

  const bgClass = darkMode ? "bg-black text-white" : "bg-white text-gray-900";

  const cardClass = darkMode
    ? "bg-white/5 border border-white/10 backdrop-blur-xl"
    : "bg-white/80 border border-gray-200 backdrop-blur-xl shadow-sm";

  const subText = darkMode ? "text-gray-400" : "text-gray-600";

  const accentText = darkMode
    ? "bg-gradient-to-r from-pink-500 to-purple-500 text-transparent bg-clip-text"
    : "bg-gradient-to-r from-indigo-600 to-purple-700 text-transparent bg-clip-text";

  return (
    <main
      className={`${montserrat.variable} ${poppins.variable} ${bgClass} min-h-screen overflow-x-hidden transition-colors duration-300`}
    >
      <div
        className={`fixed inset-0 -z-10 ${
          darkMode
            ? "bg-[radial-gradient(circle_at_top,rgba(168,85,247,0.16),transparent_35%),linear-gradient(to_bottom,#050505,#000)]"
            : "bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.12),transparent_35%),linear-gradient(to_bottom,#ffffff,#f8fafc)]"
        }`}
      />

      <nav
        className={`fixed top-0 left-0 right-0 z-50 border-b ${
          darkMode ? "border-white/10 bg-black/70" : "border-gray-200 bg-white/70"
        } backdrop-blur-xl`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8">
          <button
            onClick={() => scrollToSection(homeRef)}
            className="text-xl font-bold tracking-tight"
          >
            <span className={accentText}>Arnav Tiwari</span>
          </button>

          <div className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => scrollToSection(item.ref)}
                className={`text-sm font-medium transition-colors ${
                  darkMode ? "text-gray-300 hover:text-white" : "text-gray-700 hover:text-black"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setDarkMode((prev) => !prev)}
              className={`rounded-full p-2 transition-colors ${
                darkMode ? "bg-white/10 text-yellow-400" : "bg-black/10 text-gray-800"
              }`}
              aria-label="Toggle theme"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <button
              onClick={() => setMenuOpen((prev) => !prev)}
              className="rounded-full p-2 md:hidden"
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className={`border-t ${
                darkMode ? "border-white/10 bg-black/95" : "border-gray-200 bg-white/95"
              } md:hidden`}
            >
              <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-5">
                {navItems.map((item) => (
                  <button
                    key={item.label}
                    onClick={() => scrollToSection(item.ref)}
                    className={`text-left text-base font-medium ${
                      darkMode ? "text-gray-300 hover:text-white" : "text-gray-700 hover:text-black"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <section
        ref={homeRef}
        className="relative mx-auto flex max-w-7xl flex-col gap-12 px-4 pb-20 pt-32 md:px-8 md:pt-40 lg:flex-row lg:items-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="flex-1"
        >
          <p
            className={`mb-5 inline-flex rounded-full border px-4 py-1 text-xs font-medium uppercase tracking-[0.25em] ${
              darkMode ? "border-white/10 text-gray-300" : "border-gray-300 text-gray-600"
            }`}
          >
            Full Stack Developer
          </p>

          <h1 className="max-w-3xl text-5xl font-black tracking-tight md:text-7xl">
            <span className={accentText}>Arnav Tiwari</span>
          </h1>

          <p className={`mt-6 max-w-2xl text-base leading-8 md:text-lg ${subText}`}>
            Computer Science and Data Science student at Pranveer Singh Institute Of
            Technology, focused on building practical full-stack apps with React,
            JavaScript, APIs, and clean responsive design.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <button
              onClick={() => {
                projectsRef.current?.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                });
              }}
              className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-transform hover:scale-[1.02] ${
                darkMode ? "bg-white text-black" : "bg-black text-white"
              }`}
            >
              View Projects <ArrowRight size={16} />
            </button>

            <a
              href="ArnavTiwari.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download
              className={`inline-flex items-center justify-center gap-2 rounded-full border px-6 py-3 text-sm font-medium transition-transform hover:scale-[1.02] ${
                darkMode
                  ? "border-white/15 bg-white/5 text-white"
                  : "border-gray-300 bg-white text-gray-900"
              }`}
            >
              Download Resume <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="mailto:tiwariarnav177@gmail.com"
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm ${
                darkMode ? "bg-white/5 text-gray-200" : "bg-gray-100 text-gray-700"
              }`}
            >
              <Mail size={14} /> tiwariarnav177@gmail.com
            </a>
            <span
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm ${
                darkMode ? "bg-white/5 text-gray-200" : "bg-gray-100 text-gray-700"
              }`}
            >
              <MapPin size={14} /> Kanpur, Uttar Pradesh, India
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className={`w-full max-w-xl rounded-[2rem] p-6 md:p-8 ${cardClass}`}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div className={`rounded-3xl p-5 ${darkMode ? "bg-white/5" : "bg-gray-100"}`}>
              <p className={`text-sm ${subText}`}>College</p>
              <p className="mt-2 text-lg font-semibold">
                Pranveer Singh Institute Of Technology
              </p>
            </div>
            <div className={`rounded-3xl p-5 ${darkMode ? "bg-white/5" : "bg-gray-100"}`}>
              <p className={`text-sm ${subText}`}>Year</p>
              <p className="mt-2 text-lg font-semibold">4th Year</p>
            </div>
            <div className={`rounded-3xl p-5 ${darkMode ? "bg-white/5" : "bg-gray-100"}`}>
              <p className={`text-sm ${subText}`}>CGPA</p>
              <p className="mt-2 text-lg font-semibold">7.62</p>
            </div>
            <div className={`rounded-3xl p-5 ${darkMode ? "bg-white/5" : "bg-gray-100"}`}>
              <p className={`text-sm ${subText}`}>Focus</p>
              <p className="mt-2 text-lg font-semibold">Full Stack Dev</p>
            </div>
          </div>

          <div
            className={`mt-5 rounded-3xl p-5 ${
              darkMode ? "bg-white/5" : "bg-gray-100"
            }`}
          >
            <p className={`text-sm uppercase tracking-[0.25em] ${subText}`}>Links</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href="https://github.com/arnavtiwari13"
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm ${
                  darkMode ? "bg-black/30 text-white" : "bg-white text-gray-900"
                }`}
              >
                <Github size={14} /> GitHub
              </a>
              <a
                href="https://linkedin.com/in/arnav-in"
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm ${
                  darkMode ? "bg-black/30 text-white" : "bg-white text-gray-900"
                }`}
              >
                <Linkedin size={14} /> LinkedIn
              </a>
              <a
                href="https://leetcode.com/u/arnavlc13/"
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm ${
                  darkMode ? "bg-black/30 text-white" : "bg-white text-gray-900"
                }`}
              >
                <Code2 size={14} /> LeetCode
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      <section ref={aboutRef} className="mx-auto max-w-7xl px-4 py-20 md:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className={`text-sm font-semibold uppercase tracking-[0.25em] ${subText}`}>
              About Me
            </p>
            <h2 className="mt-3 text-3xl font-bold md:text-5xl">
              <span className={accentText}>Building practical web apps</span>
            </h2>
            <p className={`mt-6 max-w-xl text-base leading-8 ${subText}`}>
              I am a 4th year B.Tech student in Computer Science and Data Science
              at Pranveer Singh Institute Of Technology. I enjoy creating useful
              products with React, JavaScript, APIs, and database-backed systems,
              and I am currently focused on becoming a strong Full Stack Developer.
            </p>
          </div>

          <div className={`grid gap-4 rounded-[2rem] p-6 md:p-8 ${cardClass}`}>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className={`rounded-2xl p-4 ${darkMode ? "bg-white/5" : "bg-gray-100"}`}>
                <p className={`text-sm ${subText}`}>Degree</p>
                <p className="mt-2 font-semibold">B.Tech CSE (DS)</p>
              </div>
              <div className={`rounded-2xl p-4 ${darkMode ? "bg-white/5" : "bg-gray-100"}`}>
                <p className={`text-sm ${subText}`}>Current Year</p>
                <p className="mt-2 font-semibold">4th Year</p>
              </div>
              <div className={`rounded-2xl p-4 ${darkMode ? "bg-white/5" : "bg-gray-100"}`}>
                <p className={`text-sm ${subText}`}>CGPA</p>
                <p className="mt-2 font-semibold">7.62</p>
              </div>
            </div>

            <div className={`rounded-2xl p-4 ${darkMode ? "bg-white/5" : "bg-gray-100"}`}>
              <p className={`text-sm ${subText}`}>Career Goal</p>
              <p className="mt-2 text-base leading-7">
                To build scalable, user-friendly software products and grow as a
                Full Stack Developer.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section ref={skillsRef} className="mx-auto max-w-7xl px-4 py-20 md:px-8">
        <div className="mb-10">
          <p className={`text-sm font-semibold uppercase tracking-[0.25em] ${subText}`}>
            Skills
          </p>
          <h2 className="mt-3 text-3xl font-bold md:text-5xl">
            <span className={accentText}>Tools and technologies I use</span>
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.title} className={`rounded-[1.75rem] p-6 ${cardClass}`}>
              <div className="flex items-center gap-3">
                <div
                  className={`rounded-2xl p-3 ${
                    darkMode ? "bg-white/10" : "bg-gray-100"
                  }`}
                >
                  {group.icon}
                </div>
                <h3 className="text-xl font-semibold">{group.title}</h3>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className={`rounded-full px-3 py-1 text-sm ${
                      darkMode ? "bg-white/8 text-gray-200" : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section
        id="projects"
        ref={projectsRef}
        className="mx-auto max-w-7xl px-4 py-20 md:px-8"
      >
        <div className="mb-10">
          <p className={`text-sm font-semibold uppercase tracking-[0.25em] ${subText}`}>
            Projects
          </p>
          <h2 className="mt-3 text-3xl font-bold md:text-5xl">
            <span className={accentText}>Selected work</span>
          </h2>
        </div>

        <div className="grid gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className={`rounded-[2rem] p-6 md:p-8 ${cardClass}`}
            >
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-2xl font-bold">{project.title}</h3>
                    {project.featured && (
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] ${
                          darkMode
                            ? "bg-pink-500/15 text-pink-300"
                            : "bg-indigo-100 text-indigo-700"
                        }`}
                      >
                        Featured
                      </span>
                    )}
                  </div>
                  <p className={`mt-2 text-sm ${subText}`}>
                    {project.category} • {project.duration}
                  </p>
                </div>

                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 self-start rounded-full px-4 py-2 text-sm ${
                      darkMode ? "bg-white/10 text-white" : "bg-gray-100 text-gray-900"
                    }`}
                  >
                    Open <ArrowUpRight size={14} />
                  </a>
                )}
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className={`rounded-full px-3 py-1 text-sm ${
                      darkMode ? "bg-white/8 text-gray-200" : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-5 space-y-3">
                {project.bullets.map((bullet) => (
                  <p key={bullet} className={`leading-7 ${subText}`}>
                    • {bullet}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section ref={educationRef} className="mx-auto max-w-7xl px-4 py-20 md:px-8">
        <div className="mb-10">
          <p className={`text-sm font-semibold uppercase tracking-[0.25em] ${subText}`}>
            Education
          </p>
          <h2 className="mt-3 text-3xl font-bold md:text-5xl">
            <span className={accentText}>Academic background</span>
          </h2>
        </div>

        <div className="grid gap-5">
          {education.map((item) => (
            <div key={item.title} className={`rounded-[2rem] p-6 md:p-8 ${cardClass}`}>
              <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                <div>
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <p className={`mt-2 ${subText}`}>{item.place}</p>
                </div>
                <div className="text-left md:text-right">
                  <p className="font-semibold">{item.duration}</p>
                  <p className={`mt-1 ${subText}`}>{item.score}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section ref={contactRef} className="mx-auto max-w-7xl px-4 py-20 md:px-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
          <div>
            <p className={`text-sm font-semibold uppercase tracking-[0.25em] ${subText}`}>
              Contact
            </p>
            <h2 className="mt-3 text-3xl font-bold md:text-5xl">
              <span className={accentText}>Let&apos;s connect</span>
            </h2>
            <p className={`mt-6 max-w-xl text-base leading-8 ${subText}`}>
              I&apos;m open to internships, projects, and full-stack development opportunities.
              You can reach me through email or connect on GitHub, LinkedIn, and LeetCode.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href="mailto:tiwariarnav177@gmail.com"
                className={`flex items-center gap-3 rounded-2xl p-4 ${cardClass}`}
              >
                <Mail size={18} />
                <span>tiwariarnav177@gmail.com</span>
              </a>
              <div className={`flex items-center gap-3 rounded-2xl p-4 ${cardClass}`}>
                <Phone size={18} />
                <span>+91 96962-42990</span>
              </div>
              <div className={`flex items-center gap-3 rounded-2xl p-4 ${cardClass}`}>
                <MapPin size={18} />
                <span>Kanpur, Uttar Pradesh, India</span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="https://github.com/arnavtiwari13"
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm ${
                  darkMode ? "bg-white/10 text-white" : "bg-gray-100 text-gray-900"
                }`}
              >
                <Github size={14} /> GitHub
              </a>
              <a
                href="https://linkedin.com/in/arnav-in"
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm ${
                  darkMode ? "bg-white/10 text-white" : "bg-gray-100 text-gray-900"
                }`}
              >
                <Linkedin size={14} /> LinkedIn
              </a>
              <a
                href="https://leetcode.com/u/arnavlc13/"
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm ${
                  darkMode ? "bg-white/10 text-white" : "bg-gray-100 text-gray-900"
                }`}
              >
                <Code2 size={14} /> LeetCode
              </a>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`rounded-[2rem] p-6 md:p-8 ${cardClass}`}
          >
            <h3 className="text-2xl font-bold">Quick Summary</h3>
            <p className={`mt-4 leading-8 ${subText}`}>
              Full Stack Developer with hands-on experience in React, JavaScript,
              APIs, Git/GitHub, and database-driven applications. I enjoy building
              clean, practical products that solve real problems.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className={`rounded-2xl p-4 ${darkMode ? "bg-white/5" : "bg-gray-100"}`}>
                <p className={`text-sm ${subText}`}>Primary Stack</p>
                <p className="mt-2 font-semibold">React • JS • APIs</p>
              </div>
              <div className={`rounded-2xl p-4 ${darkMode ? "bg-white/5" : "bg-gray-100"}`}>
                <p className={`text-sm ${subText}`}>Goal</p>
                <p className="mt-2 font-semibold">Full Stack Engineer</p>
              </div>
            </div>

            <a
              href="mailto:tiwariarnav177@gmail.com"
              className={`mt-8 inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium ${
                darkMode ? "bg-white text-black" : "bg-black text-white"
              }`}
            >
              Send Email <Send size={14} />
            </a>
          </motion.div>
        </div>
      </section>

      <footer className={`border-t ${darkMode ? "border-white/10" : "border-gray-200"}`}>
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 md:flex-row md:px-8">
          <p className={`text-sm ${subText}`}>
            © {new Date().getFullYear()} Arnav Tiwari. All rights reserved.
          </p>
          <p className={`text-sm ${subText}`}>Built with Next.js and Tailwind CSS.</p>
        </div>
      </footer>

      <AnimatePresence>
        {scrollTopVisible && (
          <motion.button
            initial={{ opacity: 0, y: 24 }}
            animate={controls}
            exit={{ opacity: 0, y: 24 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className={`fixed bottom-6 right-6 z-50 rounded-full p-4 shadow-lg ${
              darkMode ? "bg-white text-black" : "bg-black text-white"
            }`}
            aria-label="Scroll to top"
          >
            <ArrowUpRight size={18} />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {menuOpen && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 z-40 cursor-default bg-black/40 md:hidden"
            aria-label="Close menu overlay"
          />
        )}
      </AnimatePresence>
    </main>
  );
}