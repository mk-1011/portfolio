"use client"
import { useState, useRef } from "react"
import { motion } from "framer-motion"
import emailjs from "@emailjs/browser"
import { Send, Mail, CheckCircle, AlertCircle } from "lucide-react"
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons"
import SectionWrapper from "@/components/ui/SectionWrapper"
import { personal } from "@/lib/data"

type Status = "idle" | "sending" | "sent" | "error"

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null)
  const [status, setStatus] = useState<Status>("idle")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formRef.current) return

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY

    if (!serviceId || !templateId || !publicKey) {
      // Fallback: open mailto with form data pre-filled
      const data = new FormData(formRef.current)
      const name    = data.get("from_name")    as string
      const email   = data.get("from_email")   as string
      const subject = data.get("subject")      as string
      const message = data.get("message")      as string
      const body = `From: ${name} <${email}>\n\n${message}`
      window.location.href = `mailto:${personal.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      return
    }

    setStatus("sending")
    try {
      await emailjs.sendForm(serviceId, templateId, formRef.current, publicKey)
      setStatus("sent")
      formRef.current.reset()
    } catch {
      setStatus("error")
    }
  }

  const inputClass =
    "w-full bg-surface border border-border rounded-lg px-4 py-3 text-text text-sm font-body placeholder:text-faint focus:outline-none focus:border-teal/60 focus:shadow-[0_0_0_2px_var(--color-teal-glow)] transition-all duration-200"

  return (
    <SectionWrapper id="contact" className="py-24 px-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center gap-4 mb-12">
          <span className="font-mono text-teal text-sm">05.</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-text">Contact</h2>
          <span className="flex-1 h-px bg-border max-w-xs" />
        </div>

        <div className="grid lg:grid-cols-2 gap-14 items-start">
          {/* Left: copy */}
          <div className="space-y-6">
            <p className="text-muted text-base leading-relaxed">
              Whether you want to talk AI systems, backend architecture, research opportunities,
              or just say hello — my inbox is always open.
            </p>
            <p className="font-mono text-sm text-faint">
              {personal.email}
            </p>

            <div className="flex flex-col gap-3 pt-2">
              {[
                { icon: GithubIcon, label: "GitHub", href: personal.github, sub: "mk-1011" },
                { icon: LinkedinIcon, label: "LinkedIn", href: personal.linkedin, sub: "manasa-kallam" },
                { icon: Mail, label: "Email", href: `mailto:${personal.email}`, sub: personal.email },
              ].map(({ icon: Icon, label, href, sub }) => (
                <a
                  key={label}
                  href={href}
                  target={label !== "Email" ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl border border-border hover:border-teal/30 bg-surface/40 hover:bg-teal-glow transition-all duration-200 group"
                >
                  <span className="text-teal group-hover:scale-110 transition-transform">
                    <Icon size={18} />
                  </span>
                  <div>
                    <p className="font-mono text-sm text-text">{label}</p>
                    <p className="font-mono text-xs text-faint">{sub}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Right: form */}
          <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-mono text-xs text-faint mb-2 uppercase tracking-wider">Name</label>
                <input name="from_name" required className={inputClass} placeholder="Your name" />
              </div>
              <div>
                <label className="block font-mono text-xs text-faint mb-2 uppercase tracking-wider">Email</label>
                <input name="from_email" type="email" required className={inputClass} placeholder="your@email.com" />
              </div>
            </div>
            <div>
              <label className="block font-mono text-xs text-faint mb-2 uppercase tracking-wider">Subject</label>
              <input name="subject" required className={inputClass} placeholder="What's on your mind?" />
            </div>
            <div>
              <label className="block font-mono text-xs text-faint mb-2 uppercase tracking-wider">Message</label>
              <textarea
                name="message"
                required
                rows={5}
                className={`${inputClass} resize-none`}
                placeholder="Tell me more..."
              />
            </div>

            <motion.button
              type="submit"
              disabled={status === "sending" || status === "sent"}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-teal text-bg font-mono text-sm font-bold disabled:opacity-60 transition-all duration-200 hover:shadow-[0_0_24px_var(--color-teal-dim)]"
            >
              {status === "sending" && (
                <motion.span
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="w-4 h-4 border-2 border-bg border-t-transparent rounded-full"
                />
              )}
              {status === "sent" && <CheckCircle size={16} />}
              {status === "error" && <AlertCircle size={16} />}
              {status === "idle" && <Send size={14} />}
              {status === "idle" && "Send Message"}
              {status === "sending" && "Sending..."}
              {status === "sent" && "Message Sent!"}
              {status === "error" && "Failed — Try Again"}
            </motion.button>

            {status === "error" && (
              <p className="font-mono text-xs text-mk-red text-center">
                Something went wrong. Try emailing directly at{" "}
                <a href={`mailto:${personal.email}`} className="underline">{personal.email}</a>
              </p>
            )}
          </form>
        </div>
      </div>
    </SectionWrapper>
  )
}
