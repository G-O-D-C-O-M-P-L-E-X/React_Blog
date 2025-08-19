import React from 'react'
import { motion } from 'framer-motion'

const badge = 'text-xs rounded-full border border-border px-2 py-1'

const AboutMe = () => {
  const skills = ['JavaScript', 'React', 'Node.js', 'Tailwind', 'Framer Motion','Express','MongoDB','MySQL','JDBC','Java','JavaBeans','JSP','Servlet']

  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <motion.h1
        className="text-3xl font-bold text-foreground"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        About Me
      </motion.h1>

      <motion.p
        className="mt-4 text-muted-foreground/90 max-w-prose"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        I am a software engineer with a passion for building web applications and I am currently focusing on creating
        dynamic and responsive web applications.
      </motion.p>

      <section className="mt-10">
        <h2 className="text-xl font-semibold">Skills</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {skills.map((s) => (
            <motion.span key={s} className={`capsule`} whileHover={{ y: -2 }}>
              {s}
            </motion.span>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-semibold">Experience Timeline</h2>
        <div className="mt-4 grid gap-4">
          {[1, 2, 3].map((i) => (
            <motion.div key={i} className="rounded-lg border border-border p-4" whileHover={{ scale: 1.01 }}>
              <p className="text-sm text-muted-foreground">Internship at Lunar IT • July, 2025 - September, 2025</p>
              <p className="mt-2">Created various projects in React. Learned about file handling and database management.</p>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  )
}

export default AboutMe