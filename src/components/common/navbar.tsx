"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { ModeToggle } from "./mode-toggle"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Mail, MapPin, Phone, GraduationCap, FileText } from "lucide-react"

const navLinks = [
  { href: "/", label: "HOME" },
  { href: "/about", label: "ABOUT" },
  { href: "/skills", label: "SKILLS" },
  { href: "/projects", label: "PROJECTS" },
  { href: "/blog", label: "BLOG" },
]

export function Navbar() {
  const pathname = usePathname()

  return (
    <nav className="w-full flex flex-col font-sans">
      {/* Topmost bar */}
      <div className="bg-[#1a1a1a] text-[#a0a0a0] text-[10px] px-4 py-1 uppercase flex justify-between items-center">
        <span>{pathname === "/" ? "HOME" : pathname.slice(1).split("/")[0].toUpperCase()}</span>
        <div className="flex items-center gap-4">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" className="text-[10px] h-auto py-0 text-[#a0a0a0] hover:text-white hover:bg-transparent uppercase tracking-widest">
                Contact Me
              </Button>
            </SheetTrigger>
            <SheetContent className="bg-[#f0ede9] border-l border-black/20 dark:bg-[#1a1a1a] dark:text-[#f0ede9] font-sans">
              <SheetHeader>
                <SheetTitle className="text-2xl font-bold tracking-tighter">CONTACT INFO</SheetTitle>
                <SheetDescription className="text-black/60 dark:text-white/60">
                  Feel free to reach out to me!
                </SheetDescription>
              </SheetHeader>
              <div className="mt-8 space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-black/5 rounded-full dark:bg-white/5">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-black/50 dark:text-white/50">NAME</p>
                      <p className="text-sm font-semibold">John Mark Caya</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-black/5 rounded-full dark:bg-white/5">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-black/50 dark:text-white/50">ADDRESS</p>
                      <p className="text-sm font-semibold">Ibabao, Cordova, Cebu</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-black/5 rounded-full dark:bg-white/5">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-black/50 dark:text-white/50">NUMBER</p>
                      <p className="text-sm font-semibold">09615251080</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-black/5 rounded-full dark:bg-white/5">
                      <GraduationCap className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-black/50 dark:text-white/50">EDUCATION</p>
                      <p className="text-sm font-semibold">Cordova Public College - BSIT</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-black/5 rounded-full dark:bg-white/5">
                      <FileText className="w-4 h-4" />
                    </div>
                    <div className="flex flex-col">
                      <p className="text-xs font-medium text-black/50 dark:text-white/50">RESUME</p>
                      <a href="https://caya-portfolio.vercel.app/assets/JCaya_Resume-CfnsM5el.pdf" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-blue-600 hover:underline">
                        View Resume
                      </a>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-black/10 dark:border-white/10">
                  <p className="text-xs font-medium text-black/50 dark:text-white/50 mb-4 uppercase tracking-widest">Socials</p>
                  <div className="flex gap-4">
                    <a href="https://www.facebook.com/JMarkCaya" target="_blank" rel="noopener noreferrer" className="p-3 bg-black/5 rounded-xl hover:bg-black/10 transition-colors dark:bg-white/5 dark:hover:bg-white/10">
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
                        className="text-blue-600"
                      >
                        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                      </svg>
                    </a>
                    <a href="https://github.com/Markoy2022" target="_blank" rel="noopener noreferrer" className="p-3 bg-black/5 rounded-xl hover:bg-black/10 transition-colors dark:bg-white/5 dark:hover:bg-white/10">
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
                      >
                        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                        <path d="M9 18c-4.51 2-5-2-7-2" />
                      </svg>
                    </a>
                    <a href="mailto:johnmarkcaya222@gmail.com" className="p-3 bg-black/5 rounded-xl hover:bg-black/10 transition-colors dark:bg-white/5 dark:hover:bg-white/10">
                      <Mail className="w-5 h-5 text-red-500" />
                    </a>
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
          <ModeToggle />
        </div>
      </div>
      
      {/* Main header */}
      <div className="bg-[#f0ede9] border-b border-black py-4 px-12 flex justify-between items-center dark:bg-[#1a1a1a] dark:border-white/20">
        <Link href="/" className="text-2xl font-medium tracking-wider hover:opacity-70 transition-opacity">CAYA</Link>
        
        <div className="flex gap-12">
          {navLinks.map((link) => {
            const isActive = pathname === link.href
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium tracking-widest relative pb-1 transition-all hover:text-black/70 dark:hover:text-white/70",
                  isActive ? "after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-black dark:after:bg-white" : "hover:after:content-[''] hover:after:absolute hover:after:bottom-0 hover:after:left-0 hover:after:w-full hover:after:h-[1px] hover:after:bg-black/50 dark:hover:after:bg-white/50"
                )}
              >
                {link.label}
              </Link>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
