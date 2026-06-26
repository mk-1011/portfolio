import Link from "next/link"
import { Mail } from "lucide-react"
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons"
import { personal } from "@/lib/data"
import { toMorse } from "@/lib/utils"

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative z-10 border-t border-border mt-24">
      <div className="mx-auto max-w-6xl px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start gap-1">
          <span className="font-display font-bold text-lg">
            <span className="text-teal glow-teal">{personal.initials}</span>
          </span>
          <span className="font-mono text-[10px] text-faint tracking-widest">
            {toMorse(personal.initials)}
          </span>
        </div>

        <p className="font-mono text-xs text-faint text-center">
          © {year} {personal.name}
        </p>

        <div className="flex items-center gap-4">
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-faint hover:text-teal transition-all duration-200 hover:-translate-y-0.5 hover:scale-110 inline-block"
            aria-label="GitHub"
          >
            <GithubIcon size={18} />
          </a>
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-faint hover:text-teal transition-all duration-200 hover:-translate-y-0.5 hover:scale-110 inline-block"
            aria-label="LinkedIn"
          >
            <LinkedinIcon size={18} />
          </a>
          <a
            href={`mailto:${personal.email}`}
            className="text-faint hover:text-teal transition-all duration-200 hover:-translate-y-0.5 hover:scale-110 inline-block"
            aria-label="Email"
          >
            <Mail size={18} />
          </a>
        </div>
      </div>
    </footer>
  )
}
