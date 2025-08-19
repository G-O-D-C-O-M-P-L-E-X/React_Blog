import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const NotFound = () => {
  return (
    <main className="mx-auto max-w-6xl px-4 py-20 text-center">
      <motion.h1 className="text-6xl font-black" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
        404
      </motion.h1>
      <p className="mt-3 text-muted-foreground">The page you are looking for does not exist.</p>
      <Link to="/" className="inline-block mt-6 rounded-md bg-primary px-4 py-2 text-primary-foreground">Go Home</Link>
    </main>
  )
}

export default NotFound