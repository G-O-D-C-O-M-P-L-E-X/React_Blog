import React from 'react'
import { motion } from 'framer-motion'

const ProjectCard = ({ title, description, tech = [], href = '#', repo = '#', ...rest }) => {
  return (
    <motion.article
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className="group rounded-xl border border-border bg-card/60 backdrop-blur-sm p-5 shadow-sm hover:shadow-md"
      {...rest}
    >
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{description}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {tech.map((t) => (
          <span key={t} className="capsule">
            {t}
          </span>
        ))}
      </div>
      <div className="mt-5 flex items-center gap-3">
        <motion.a whileHover={{ y: -2 }} href={href} target="_blank" className="text-sm text-primary hover:underline">Live</motion.a>
        <span className="text-muted-foreground">•</span>
        <motion.a whileHover={{ y: -2 }} href={repo} target="_blank" className="text-sm text-primary hover:underline">Code</motion.a>
      </div>
    </motion.article>
  )
}

export default ProjectCard 