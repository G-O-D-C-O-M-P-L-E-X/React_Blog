import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const backdrop = {
  hidden: { opacity: 0 },
  show: { opacity: 1 },
  exit: { opacity: 0 }
}

const modal = {
  hidden: { opacity: 0, scale: 0.9 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { type: 'spring', stiffness: 260, damping: 24 }
  },
  exit: { opacity: 0, scale: 0.95 }
}

const ProjectPreview = ({ open, onClose, project, onHoverStart, onHoverEnd }) => {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] bg-black/40 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={onClose}
          onMouseEnter={onHoverStart}
          onMouseLeave={onHoverEnd}
          variants={backdrop}
          initial="hidden"
          animate="show"
          exit="exit"
        >
          <motion.div
            className="relative max-w-3xl w-full rounded-2xl border border-border bg-card p-6 shadow-2xl"
            variants={modal}
            onClick={(e) => e.stopPropagation()}
            onMouseEnter={onHoverStart}
            onMouseLeave={onHoverEnd}
          >
            <div className="flex items-start justify-between gap-6">
              <div className="min-w-0">
                <h3 className="text-2xl font-bold">{project?.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{project?.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project?.tech?.map((t) => (
                    <span key={t} className="capsule">{t}</span>
                  ))}
                </div>
                <div className="mt-6 flex items-center gap-4">
                  <a href={project?.href || '#'} target="_blank" className="text-sm text-primary hover:underline">Live</a>
                  <span className="text-muted-foreground">•</span>
                  <a href={project?.repo || '#'} target="_blank" className="text-sm text-primary hover:underline">Code</a>
                </div>
              </div>
              <div className="hidden md:block w-72 h-52 rounded-xl border border-border bg-gradient-to-br from-primary/15 to-accent/20" />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default ProjectPreview
