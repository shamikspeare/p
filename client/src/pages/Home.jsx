import { useEffect, useState } from "react";
import { Check, Copy, Download, Mail } from "lucide-react";
import githubLogo from "../assets/github.svg";
import linkedinLogo from "../assets/linkedin.svg";
import profilePhoto from "../assets/profile.webp";
import prudexDesktop from "../assets/prudex-desktop.jpg";
import checkItBanner from "../assets/checkit.webp";
import spendItRightBanner from "../assets/spend-it-right.webp";
import flashProject from "../assets/flashproject.webp";
import flashProjectMobile from "../assets/flashproject-mobile.webp";
import ProjectCard from "../components/ProjectCard";
import SiteNav from "../components/SiteNav";
import SkillExplorer from "../components/SkillExplorer";

const EMAIL = "gshamik14@gmail.com";

const sections = [
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
];

const RESUME = "/resumes/Shamik-Goswami-Resume.pdf";

const skillFields = [
  { id: "all", label: "All" },
  { id: "embedded", label: "Embedded" },
  { id: "software", label: "Software" },
  { id: "ml", label: "AI and ML" },
];

const skills = [
  { name: "C", fields: ["embedded"] },
  { name: "C++", fields: ["embedded", "software"] },
  { name: "Verilog", fields: ["embedded"] },
  { name: "STM32", fields: ["embedded"] },
  { name: "ARM Cortex-M", fields: ["embedded"] },
  { name: "FreeRTOS", fields: ["embedded"] },
  { name: "ESP32", fields: ["embedded"] },
  { name: "Arduino", fields: ["embedded"] },
  { name: "SPI", fields: ["embedded"] },
  { name: "I2C", fields: ["embedded"] },
  { name: "UART", fields: ["embedded"] },
  { name: "STM32CubeIDE", fields: ["embedded"] },
  { name: "KiCad", fields: ["embedded"] },
  { name: "ROS 2", fields: ["embedded"] },
  { name: "MATLAB", fields: ["embedded"] },
  { name: "Linux", fields: ["embedded", "software"] },
  { name: "Git", fields: ["embedded", "software"] },
  { name: "Python", fields: ["software", "ml"] },
  { name: "JavaScript", fields: ["software"] },
  { name: "TypeScript", fields: ["software"] },
  { name: "Java", fields: ["software"] },
  { name: "SQL", fields: ["software"] },
  { name: "React", fields: ["software"] },
  { name: "Next.js", fields: ["software"] },
  { name: "Node.js", fields: ["software"] },
  { name: "FastAPI", fields: ["software"] },
  { name: "Docker", fields: ["software"] },
  { name: "AWS", fields: ["software"] },
  { name: "PyTorch", fields: ["ml"] },
  { name: "TensorFlow", fields: ["ml"] },
  { name: "Keras", fields: ["ml"] },
  { name: "OpenCV", fields: ["ml"] },
  { name: "NumPy", fields: ["ml"] },
  { name: "Pandas", fields: ["ml"] },
  { name: "Matplotlib", fields: ["ml"] },
  { name: "RAG", fields: ["ml"] },
];

const projects = [
  {
    title: "Prudex",
    summary:
      "Prudex helps Indian founders validate business ideas before investing time and money. Describe a product, customer, pricing, and sales strategy, and it creates an interactive board showing assumptions, opportunities, and risks.",
    featuresTitle: "Core features",
    features: [
      "Simulated buyers with segments, personalities, and objections",
      "Competitor and market analysis",
      "Founder playbook with risks, metrics, and actions",
      "Market Oracle with slide export",
    ],
    closing:
      "Instead of giving generic AI opinions, Prudex scores ideas using rule-based analysis backed by startup data from YC and Wikidata.",
    tools: ["Next.js", "FastAPI"],
    href: "https://github.com/Namaha-51/pulsegraph-web",
    image: prudexDesktop,
    imageAlt:
      "Prudex: market and competitor analysis for your idea, shown with a crowd of buyers judging a cup of tea priced at 20 rupees",
    wide: true,
    featured: true,
  },
  {
    title: "Check it",
    summary:
      "Check it is a Chrome extension that fact-checks anything you watch or read. Upload a clip, snip a screen, paste a link, or type a claim to get a truth score, confidence level, and supporting or opposing sources. Political claims also get a left-right leaning analysis.",
    details:
      "Built with speech-to-text, OCR, claim extraction, source verification, framing analysis, and a custom news scraper.",
    featuresTitle: "Core features",
    features: [
      "Audio, screenshot, article, and text based fact checks",
      "Truth score with confidence and source evidence",
      "Political bias analysis",
      "Source summaries with verified quotes",
      "History dashboard and incognito mode",
    ],
    tools: [
      "React",
      "Chrome Extension (Manifest V3)",
      "FastAPI",
      "PyTorch",
      "Hugging Face",
      "Groq",
      "Neon Postgres",
    ],
    href: "https://github.com/shamikspeare/Check-it",
    image: checkItBanner,
    imageAlt:
      "Check it before you believe it: a scale weighing an article against what sources say, with the claim rated 12% true",
    wide: true,
    theme: "pink",
  },
  {
    title: "Spend It Right",
    summary:
      "Spend It Right is an AI-powered co-pilot for planning YouTube creator marketing campaigns in India. Users describe their product launch and budget, and the platform recommends the optimal creators, estimated payouts, and expected campaign reach. At its core is a custom LightGBM-based machine learning model that I designed and trained to forecast creator performance, estimate pricing, and optimize creator selection under a fixed budget. Users can iteratively adjust campaign constraints and instantly generate a new optimized plan.",
    tools: ["Next.js", "FastAPI", "Python", "LightGBM", "TabICL", "Chronos-3", "Groq"],
    href: "https://github.com/shamikspeare/Spend-it-Right",
    image: spendItRightBanner,
    imageAlt:
      "Spend it right: a bill for a sunscreen launch listing YouTube creators with their expected views and prices, within a budget of 10 lakh rupees",
    wide: true,
    theme: "aqua",
  },
  {
    title: "RTOS-based flash storage controller",
    summary:
      "STM32-based SPI NOR flash controller with read, page-program and sector-erase operations, and a foundation for RTOS scheduling and DMA.",
    contribution: "bare-metal firmware, SPI driver and flash memory interface.",
    tools: ["STM32", "Embedded C", "SPI NOR", "FreeRTOS"],
    href: "https://github.com/shamikspeare/rtos-based-flash-storage-controller",
    image: flashProject,
    mobileImage: flashProjectMobile,
    imageAlt: "STM32 SPI NOR flash storage controller architecture",
  },
];

const CopyEmailButton = () => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return undefined;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const Icon = copied ? Check : Copy;
  return (
    <button type="button" className="pill" onClick={copy}>
      <Icon size={18} aria-hidden="true" />
      <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
    </button>
  );
};

const Home = () => (
  <>
    <SiteNav sections={sections} />

    <main className="frame" id="top">
      <section className="hero">
        <img src={profilePhoto} alt="Shamik Goswami" width="96" height="96" />
        <h1>Shamik Goswami, engineering intelligent machines.</h1>
        <p>
          I build AI powered software, robotics systems, and products from idea to deployment. I
          work across LLMs, full stack development, and firmware to create reliable real world
          systems.
        </p>
        <div className="actions">
          <a className="pill" href="#resume">Get my resume</a>
          <a className="pill pill-light" href={`mailto:${EMAIL}`}>Email me</a>
        </div>
      </section>

      <section className="section" id="skills" aria-labelledby="skills-title">
        <SkillExplorer fields={skillFields} skills={skills} />
      </section>

      <section className="section" id="projects" aria-labelledby="projects-title">
        <div className="section-head">
          <h2 id="projects-title">Projects</h2>
        </div>
        <div className="project-list">
          {projects.map((project) => <ProjectCard key={project.title} project={project} />)}
        </div>
      </section>

      <section className="section" id="resume" aria-label="Resume">
        <a className="resume-download" href={RESUME} aria-label="Download resume" download>
          Resume
          <Download size={28} strokeWidth={1.75} aria-hidden="true" />
        </a>
      </section>

      <section className="section contact" id="contact" aria-labelledby="contact-title">
        <h2 id="contact-title">Want to connect?</h2>
        <address>
          <a href={`mailto:${EMAIL}`}>
            <Mail size={20} aria-hidden="true" />
            {EMAIL}
          </a>
          <a href="https://www.linkedin.com/in/shamikspeare/" target="_blank" rel="noopener noreferrer">
            <img src={linkedinLogo} alt="" width="20" height="20" />
            linkedin.com/in/shamikspeare
          </a>
          <a href="https://github.com/shamikspeare" target="_blank" rel="noopener noreferrer">
            <img src={githubLogo} alt="" width="20" height="20" />
            github.com/shamikspeare
          </a>
        </address>
        <CopyEmailButton />
      </section>
    </main>
  </>
);

export default Home;
