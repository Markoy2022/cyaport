import { Mail, Phone } from "lucide-react"

export function Footer() {
  return (
    <footer className="w-full bg-[#f0ede9] border-t border-black px-12 py-8 flex flex-col items-center mt-auto dark:bg-[#1a1a1a] dark:border-white/20 gap-8 font-sans">
      <div className="flex flex-col items-center gap-4">
        <p className="text-[10px] font-bold uppercase tracking-widest text-black/60 dark:text-white/60 text-center">
          © 2026 John Mark Caya. Built with Next.js.
        </p>
        <div className="w-48 h-[1px] bg-black/20 dark:bg-white/20"></div>
      </div>
      
      <div className="flex items-center gap-8">
        <a 
          href="https://www.facebook.com/JMarkCaya" 
          target="_blank" 
          rel="noopener noreferrer"
          className="group flex items-center gap-3 hover:opacity-70 transition-opacity"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-blue-600 dark:text-blue-400"
          >
            <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
          </svg>
          <span className="text-[10px] font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">Facebook</span>
        </a>

        <a 
          href="mailto:johnmarkcaya222@gmail.com"
          className="group flex items-center gap-3 hover:opacity-70 transition-opacity"
        >
          <Mail className="w-5 h-5 text-red-500 dark:text-red-400" />
          <span className="text-[10px] font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">Gmail</span>
        </a>

        <a 
          href="tel:09615251080"
          className="group flex items-center gap-3 hover:opacity-70 transition-opacity"
        >
          <Phone className="w-5 h-5 dark:text-white/60" />
          <span className="text-[10px] font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">Phone</span>
        </a>
      </div>
    </footer>
  )
}
