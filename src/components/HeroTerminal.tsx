"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import {
  archiveProjects,
  experience,
  featuredWork,
  researchAndAwards,
  siteConfig,
  skillGroups,
} from "@/lib/site";

type CommandName =
  | "help"
  | "work"
  | "projects"
  | "skills"
  | "research"
  | "resume"
  | "contact"
  | "clear";

const COMMANDS: readonly CommandName[] = [
  "help",
  "work",
  "projects",
  "skills",
  "research",
  "resume",
  "contact",
  "clear",
];

const INTRO_TEXT = [
  `${siteConfig.name} — Frontend Developer Intern (2025–2026)`,
  `${siteConfig.location} · ${siteConfig.availability}`,
  `Type a command below or tap a chip. Try "help".`,
].join("\n");

interface HistoryEntry {
  id: number;
  command: string;
  lines: string[];
  link?: { label: string; href: string; external?: boolean };
}

function getCommandOutput(raw: string): Omit<HistoryEntry, "id" | "command"> | null {
  const cmd = raw.trim().toLowerCase();
  if (!cmd) return null;

  switch (cmd) {
    case "help":
      return {
        lines: [
          "Available commands:",
          "  work      experience summary",
          "  projects  selected and archived projects",
          "  skills    grouped tech stack",
          "  research  publication, awards, education",
          "  resume    download link (PDF)",
          "  contact   email, GitHub, LinkedIn",
          "  clear     reset terminal output",
        ],
      };
    case "work":
      return {
        lines: experience.map(
          (entry) => `${entry.date}  ${entry.role}, ${entry.company} (${entry.location})`
        ),
        link: { label: "View full work history (/work)", href: "/work" },
      };
    case "projects":
      return {
        lines: [
          ...featuredWork.map((item) => `* ${item.title} (${item.date}) — ${item.label}`),
          ...archiveProjects.map((item) => `- ${item.name}`),
        ],
        link: {
          label: "Read Code Guardian case study",
          href: "/work/code-guardian",
        },
      };
    case "skills":
      return {
        lines: skillGroups.map((group) => `${group.label}: ${group.items}`),
      };
    case "research":
      return {
        lines: [
          `Paper (${researchAndAwards.paper.date}): ${researchAndAwards.paper.title}`,
          `Venue: ${researchAndAwards.paper.venue}`,
          ...researchAndAwards.awards.map(
            (award) => `Award (${award.date}): ${award.title}`
          ),
          `Education: ${researchAndAwards.education.degree}, ${researchAndAwards.education.school} (${researchAndAwards.education.detail})`,
        ],
        link: {
          label: "Open research paper (PDF)",
          href: researchAndAwards.paper.url,
          external: true,
        },
      };
    case "resume":
      return {
        lines: ["Resume PDF ready for download."],
        link: {
          label: "Download Avinash_Pathak_Resume.pdf",
          href: siteConfig.resumePath,
        },
      };
    case "contact":
      return {
        lines: [
          `email:    ${siteConfig.email}`,
          `github:   ${siteConfig.github}`,
          `linkedin: ${siteConfig.linkedin}`,
        ],
        link: {
          label: `Email ${siteConfig.email}`,
          href: `mailto:${siteConfig.email}`,
        },
      };
    default:
      return {
        lines: [
          `Unknown command: "${cmd}". Type "help" for available commands.`,
        ],
      };
  }
}

export function HeroTerminal() {
  const [typedIntro, setTypedIntro] = useState(INTRO_TEXT);
  const [introDone, setIntroDone] = useState(true);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const nextIdRef = useRef(1);
  const hasStartedTypingRef = useRef(false);
  const outputRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (hasStartedTypingRef.current) return;
    hasStartedTypingRef.current = true;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setTypedIntro(INTRO_TEXT);
      setIntroDone(true);
      return;
    }

    setTypedIntro("");
    setIntroDone(false);

    let index = 0;
    const timer = window.setInterval(() => {
      index += 3;
      if (index >= INTRO_TEXT.length) {
        setTypedIntro(INTRO_TEXT);
        setIntroDone(true);
        window.clearInterval(timer);
      } else {
        setTypedIntro(INTRO_TEXT.slice(0, index));
      }
    }, 18);

    function skipIntro() {
      window.clearInterval(timer);
      setTypedIntro(INTRO_TEXT);
      setIntroDone(true);
    }

    window.addEventListener("keydown", skipIntro, { once: true });

    return () => {
      window.clearInterval(timer);
      window.removeEventListener("keydown", skipIntro);
    };
  }, []);

  useEffect(() => {
    if (outputRef.current && history.length > 0) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [history]);

  function runCommand(rawCommand: string) {
    if (!introDone) {
      setTypedIntro(INTRO_TEXT);
      setIntroDone(true);
    }

    const trimmed = rawCommand.trim().toLowerCase();
    if (!trimmed) return;

    if (trimmed === "clear") {
      setHistory([]);
      setInput("");
      return;
    }

    const result = getCommandOutput(trimmed);
    if (!result) return;

    const entry: HistoryEntry = {
      id: nextIdRef.current++,
      command: trimmed,
      lines: result.lines,
      link: result.link,
    };

    setHistory((prev) => [...prev, entry]);
    setInput("");
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    runCommand(input);
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (!introDone && e.key !== "Tab") {
      setTypedIntro(INTRO_TEXT);
      setIntroDone(true);
    }
  }

  return (
    <section
      className="border border-rule bg-surface flex flex-col h-[380px] md:h-[440px]"
      aria-label="Interactive portfolio terminal"
    >
      {/* Header bar */}
      <div className="flex items-center justify-between border-b border-rule px-4 h-10 shrink-0">
        <span className="font-mono text-xs text-muted">
          avinash@kolkata:~
        </span>
        <span className="font-mono text-xs text-muted">interactive</span>
      </div>

      {/* Scrollable output */}
      <div
        ref={outputRef}
        role="log"
        aria-live="polite"
        aria-relevant="additions"
        className="p-4 sm:p-5 font-mono text-[13px] leading-[1.6] overflow-y-auto flex-1 space-y-4 text-text"
      >
        <div>
          <p className="whitespace-nowrap">
            <span style={{ color: "var(--color-accent)" }}>$</span> whoami
          </p>
          <p className="text-muted whitespace-pre-wrap pl-3 mt-1">
            {typedIntro}
            {!introDone && (
              <span aria-hidden="true" className="ml-0.5 text-text">
                _
              </span>
            )}
          </p>
        </div>

        {history.map((entry) => (
          <div key={entry.id}>
            <p className="whitespace-nowrap">
              <span style={{ color: "var(--color-accent)" }}>$</span>{" "}
              {entry.command}
            </p>
            <div className="text-muted pl-3 mt-1 space-y-0.5">
              {entry.lines.map((line, idx) => (
                <p key={idx} className="break-words">
                  {line}
                </p>
              ))}
              {entry.link && (
                <p className="pt-1">
                  <a
                    href={entry.link.href}
                    target={entry.link.external ? "_blank" : undefined}
                    rel={entry.link.external ? "noreferrer" : undefined}
                  >
                    {entry.link.label}
                  </a>
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Clickable command chips */}
      <div
        className="border-t border-rule px-3 py-2 flex flex-wrap gap-1.5 shrink-0"
        role="group"
        aria-label="Quick terminal commands"
      >
        {COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => runCommand(cmd)}
            className="font-mono text-xs border border-rule bg-bg px-2 py-1 text-text hover:border-accent transition-colors"
          >
            {cmd}
          </button>
        ))}
      </div>

      {/* Command input (no autofocus so it never steals focus) */}
      <form
        onSubmit={handleSubmit}
        className="border-t border-rule px-4 h-11 flex items-center gap-2 shrink-0"
      >
        <label htmlFor="terminal-input" className="sr-only">
          Terminal command
        </label>
        <span
          aria-hidden="true"
          className="font-mono text-[13px] shrink-0"
          style={{ color: "var(--color-accent)" }}
        >
          $
        </span>
        <input
          id="terminal-input"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="type help"
          autoComplete="off"
          spellCheck={false}
          className="w-full bg-transparent font-mono text-[13px] text-text placeholder:text-muted focus:outline-none"
        />
      </form>
    </section>
  );
}
