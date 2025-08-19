import React from 'react'
import { motion } from 'framer-motion'

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12 }
  }
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
}

const Hero = () => {
  return (
    <section className="mx-auto max-w-6xl px-4 pt-16 pb-10">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 items-center gap-10"
      >
        <motion.div variants={item}>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight text-foreground">
            <span className="text-primary">Hello,</span> I'm Nirmit Wagle.
          </h1>
          <p className="mt-4 text-muted-foreground/90 max-w-prose">
              I am a software engineer with a passion for building web applications and I am currently focusing on creating
              dynamic and responsive web applications.
            </p>
          <div className="mt-6 flex gap-3">
            <motion.a
              href="#projects"
              className="inline-flex items-center rounded-md bg-primary px-4 py-2 text-primary-foreground text-sm font-medium"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              View Projects
            </motion.a>
            <motion.a
              href="contact"
              className="inline-flex items-center rounded-md border border-input px-4 py-2 text-sm"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              Contact Me
            </motion.a>
          </div>
        </motion.div>

        <motion.div
          variants={item}
          className="relative aspect-square w-full rounded-xl border border-border bg-secondary/30"
        >
          <motion.div
            className="absolute inset-4 rounded-lg bg-gradient-to-br from-primary/20 to-accent/30"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          />
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero 