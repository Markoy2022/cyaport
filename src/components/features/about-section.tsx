"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"

export function AboutSection() {
  return (
    <section className="w-full flex-grow flex flex-col items-center justify-center bg-[#f0ede9] p-12 dark:bg-[#1a1a1a]">
      <div className="max-w-6xl w-full bg-[#c5cc75] p-12 rounded-[40px] relative dark:bg-[#8a9140]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left: Circular Image Placeholder */}
          <div className="flex justify-center relative group">
            <div className="absolute -inset-4 bg-white/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="w-72 h-72 rounded-full bg-[#f0ede9] border-[12px] border-white/30 flex items-center justify-center shadow-inner relative overflow-hidden dark:bg-[#1a1a1a]/40">
              <span className="text-6xl grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500">👨‍💻</span>
            </div>
          </div>
          
          {/* Right: Text Content */}
          <div className="flex flex-col gap-6">
            <div className="space-y-2">
              <div className="w-16 h-1 bg-black dark:bg-[#f0ede9]"></div>
              <h2 className="text-4xl font-black tracking-tighter uppercase dark:text-[#f0ede9]">ABOUT ME</h2>
            </div>
            
            <div className="space-y-4">
              <p className="text-lg font-medium leading-relaxed text-black/80 dark:text-white/80">
                Hi, I&apos;m John Mark Caya. I am a BSIT student at Cordova Public College.
              </p>
              <p className="text-sm text-black/60 dark:text-white/60 leading-loose">
                I am passionate about building beautiful and functional user interfaces. 
                I focus on creating smooth interactions and clean layouts using React and Next.js. 
                I believe that every project is a story waiting to be told through design and code.
              </p>
            </div>
            
            <div className="mt-4">
              <Link href="/skills">
                <Button className="rounded-full px-8 bg-black text-white hover:bg-black/80 dark:bg-[#f0ede9] dark:text-black dark:hover:bg-white/90 text-[10px] font-bold uppercase tracking-widest h-10">
                  View My Skills
                </Button>
              </Link>
            </div>
          </div>
        </div>
        
        {/* Bottom Text Bar */}
        <div className="mt-12 w-full h-24 bg-[#f0ede9]/60 backdrop-blur-md rounded-[30px] border border-white/20 flex flex-col justify-center px-10 gap-2 dark:bg-[#1a1a1a]/40">
          <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-[0.3em] text-black/40 dark:text-white/40">
            <span>Location: Ibabao, Cordova, Cebu</span>
            <span>Status: Available for projects</span>
          </div>
          <div className="w-full h-[1px] bg-black/5 dark:bg-white/5"></div>
          <p className="text-[11px] font-medium text-black/60 dark:text-white/60 italic">
            &quot;Design is not just what it looks like and feels like. Design is how it works.&quot;
          </p>
        </div>
      </div>
    </section>
  )
}
