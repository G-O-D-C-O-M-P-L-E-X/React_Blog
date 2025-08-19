import React from 'react'
import { motion } from 'framer-motion'
import { Input } from '../components/ui/input'
import { Textarea } from '../components/ui/textarea'
import { Button } from '../components/ui/button'

const Contact = () => {
  return (
    <main id="contact" className="mx-auto max-w-6xl px-4 py-12">
      <motion.h1 className="text-3xl font-bold text-foreground" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        Contact
      </motion.h1>
      <motion.p className="mt-2 text-muted-foreground/90" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        Leave me a message and I will get back to you.
      </motion.p>

      <form className="mt-8 grid gap-4 max-w-xl">
        <div>
          <label className="text-sm" htmlFor="name">Name</label>
          <Input id="name" placeholder="Enter your name" />
        </div>
        <div>
          <label className="text-sm" htmlFor="email">Email</label>
          <Input id="email" type="email" placeholder="username@email.com" />
        </div>
        <div>
          <label className="text-sm" htmlFor="message">Message</label>
          <Textarea id="message" rows={5} placeholder="How can I help?" />
        </div>
        <Button type="submit" className="w-fit">Send</Button>
      </form>
    </main>
  )
}

export default Contact