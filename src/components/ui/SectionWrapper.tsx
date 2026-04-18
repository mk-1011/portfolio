"use client"
import { motion } from "framer-motion"
import { useRef } from "react"
import { useInView } from "framer-motion"
import { cn } from "@/lib/utils"

interface Props {
  id?: string
  children: React.ReactNode
  className?: string
  delay?: number
}

export default function SectionWrapper({ id, children, className, delay = 0 }: Props) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <motion.section
      id={id}
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay }}
      className={cn("relative z-10", className)}
    >
      {children}
    </motion.section>
  )
}
