import React from 'react'

const Footer = () => {
  const year = new Date().getFullYear()
  return (
    <footer className="mt-12 border-t border-border">
      <div className="mx-auto max-w-6xl px-4 py-4 text-xs md:text-sm text-muted-foreground flex items-center justify-between">
        <p>© {year} Nirmit Wagle. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <a href="#" className="hover:text-primary transition-transform hover:-translate-y-0.5">LinkedIn</a>
          <a href="#" className="hover:text-primary transition-transform hover:-translate-y-0.5">GitHub</a>
          <a href="#" className="hover:text-primary transition-transform hover:-translate-y-0.5">Twitter</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer 