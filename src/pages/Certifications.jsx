import React from 'react'
import { motion } from 'framer-motion'

const Certifications = () => {
  const certs = [
    { name: 'Certification Name', issuer: 'Issuer', year: '2024' },
    { name: 'Another Certification', issuer: 'Issuer', year: '2023' },
  ]

  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <motion.h1
        className="text-3xl font-bold text-foreground"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Certifications
      </motion.h1>

      <div className="mt-8 grid gap-4">
        {certs.map((c) => (
          <motion.div key={c.name} className="rounded-lg border border-border p-4" initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="flex items-center justify-between">
              <p className="font-medium">{c.name}</p>
              <span className="text-xs text-muted-foreground">{c.year}</span>
            </div>
            <p className="text-sm text-muted-foreground">{c.issuer}</p>
          </motion.div>
        ))}
      </div>
    </main>
  )
}

export default Certifications