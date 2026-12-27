"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import {
  experience,
  projects,
  researchAndAwards,
  siteConfig,
  skillGroups,
} from "@/lib/site";

type CommandName =
  | "help"
  | "projects"
  | "skills"
  | "experience"
  | "research"
  | "resume"
  | "contact"
  | "clear";

const COMMANDS: readonly CommandName[] = [
  "help",
  "projects",
  "skills",
  "experience",
  "research",
  "resume",
  "contact",
  "clear",
];

// No job title and no "intern" here — intern title stays strictly in Experience.
const WHOAMI_LINE = `${siteConfig.name} · ${siteConfig.role} · ${siteConfig.location}`;

interface CommandResult {
  command: string;
  lines: string[];
  link?: { label: string; href: string; external?: boolean };
}

function getOutput(raw: string): CommandResult | null {
  const cmd = raw.trim().toLowerCase();
  if (!cmd) return null;

  switch (cmd) {
    case "help":
      return {
        command: cmd,
        lines: [
          "projects    featured & archived work",
          "skills      I build with / AI/ML / Currently learning",
          "experience  work history (incl. TrainingMug)",
          "research    paper, awards & education",
          "resume      PDF download link",
          "contact     email, GitHub, LinkedIn",
          "clear       return to compact whoami view",
        ],
      };
    case "projects":
      return {
        command: cmd,
        lines: projects.map((p) =>
          p.featured ? `* ${p.title} (${p.date}) — ${p.stack}` : `- ${p.title} (${p.stack})`
        ),
        link: { label: "Jump to Projects", href: "#projects" },
      };
    case "skills":
      return {
        command: cmd,
        lines: skillGroups.map((g) => `${g.label}: ${g.items}`),
        link: { label: "Jump to Skills", href: "#skills" },
      };
    case "experience":
    case "work":
      return {
        command: cmd,
        lines: experience.map(
          (e) => `${e.date}  ${e.role}, ${e.company} (${e.location})`
        ),
        link: { label: "Jump to Experience", href: "#experience" },
      };
    case "research":
      return {
        command: cmd,
        lines: [
          `Paper (${researchAndAwards.paper.date}): ${researchAndAwards.paper.title}`,
          ...researchAndAwards.awards.map((a) => `Award (${a.date}): ${a.title}`),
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
        command: cmd,
        lines: ["Avinash_Pathak.pdf is ready to download."],
        link: {
          label: "Download resume (PDF)",
          href: siteConfig.resumePath,
        },
      };
    case "contact":
      return {
        command: cmd,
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
        command: cmd,
        lines: [`Unknown command: "${cmd}". Try "help".`],
      };
  }
}

export function HeroTerminal() {
  const [typed, setTyped] = useState(WHOAMI_LINE);
  const [done, setDone] = useState(true);
  const [input, setInput] = useState("");
  const [result, setResult] = useState<CommandResult | null>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    if (startedRef.current) return;
    startedRef.current = true;

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    setTyped("");
    setDone(false);

    let i = 0;
    const timer = window.setInterval(() => {
      i += 3;
      if (i >= WHOAMI_LINE.length) {
        setTyped(WHOAMI_LINE);
        setDone(true);
        window.clearInterval(timer);
      } else {
        setTyped(WHOAMI_LINE.slice(0, i));
      }
    }, 18);

    function skip() {
      window.clearInterval(timer);
      setTyped(WHOAMI_LINE);
      setDone(true);
    }

    window.addEventListener("keydown", skip, { once: true });
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("keydown", skip);
    };
  }, []);

  function runCommand(raw: string) {
    if (!done) {
      setTyped(WHOAMI_LINE);
      setDone(true);
    }
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === "clear") {
      setResult(null);
      setInput("");
      return;
    }
    setResult(getOutput(cmd));
    setInput("");
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    runCommand(input);
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (!done && e.key !== "Tab") {
      setTyped(WHOAMI_LINE);
      setDone(true);
    }
  }

  return (
    <div
      className="border border-rule font-mono text-[13px]"
      style={{ backgroundColor: "var(--color-muted-surface)" }}
      aria-label="Interactive terminal"
    >
      {/* Compact horizontal console strip */}
      <div className="px-4 py-3 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
        <div
          role="log"
          aria-live="polite"
          className="flex flex-wrap items-baseline gap-x-2 gap-y-1 text-text min-w-0"
        >
          <span
            className="font-semibold whitespace-nowrap shrink-0"
            style={{ color: "var(--color-accent)" }}
          >
            $ whoami
          </span>
          <span className="text-muted" aria-hidden="true">
            →
          </span>
          <span className="relative inline-block min-w-0">
            {/* Invisible full line reserves exact height so typing causes 0 CLS */}
            <span className="invisible break-words" aria-hidden="true">
              {WHOAMI_LINE}
            </span>
            <span className="absolute inset-0 break-words">
              {typed}
              {!done && (
                <span aria-hidden="true" className="ml-0.5 text-text">
                  _
                </span>
              )}
            </span>
          </span>
        </div>

        <div
          className="flex flex-wrap items-center gap-1.5 shrink-0"
          role="group"
          aria-label="Terminal commands"
        >
          {COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => runCommand(cmd)}
              className="font-mono text-xs border border-rule bg-surface px-2 py-1 text-text hover:border-accent transition-colors"
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>

      {/* Fitted output area — only renders when a command is active */}
      {result && (
        <div
          role="region"
          aria-live="polite"
          aria-label={`Output for ${result.command}`}
          className="border-t border-rule px-4 py-3 bg-surface space-y-1"
        >
          <p className="text-xs text-muted mb-1.5">
            <span style={{ color: "var(--color-accent)" }}>$</span>{" "}
            {result.command}
          </p>
          {result.lines.map((line, idx) => (
            <p key={idx} className="text-text text-xs leading-relaxed break-words">
              {line}
            </p>
          ))}
          {result.link && (
            <p className="pt-1.5 font-ui text-xs">
              <a
                href={result.link.href}
                target={result.link.external ? "_blank" : undefined}
                rel={result.link.external ? "noreferrer" : undefined}
              >
                {result.link.label}
              </a>
            </p>
          )}
        </div>
      )}

      {/* Slim command input (no autofocus) */}
      <form
        onSubmit={handleSubmit}
        className="border-t border-rule px-4 h-9 flex items-center gap-2"
      >
        <label htmlFor="terminal-input" className="sr-only">
          Terminal command
        </label>
        <span
          aria-hidden="true"
          className="text-xs shrink-0"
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
          placeholder="type a command (help, projects, skills, experience, research, resume, contact, clear)"
          autoComplete="off"
          spellCheck={false}
          className="w-full bg-transparent text-xs text-text placeholder:text-muted focus:outline-none"
        />
      </form>
    </div>
  );
}
