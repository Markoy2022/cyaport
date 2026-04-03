"use client"

import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"

export function HomeSection() {
  return (
    <section className="w-full flex-grow flex items-center justify-center bg-[#f0ede9] p-12 dark:bg-[#1a1a1a]">
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left: Profile Image */}
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-[#c5cc75] to-black/20 rounded-[40px] blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative bg-[#c5cc75] aspect-[4/5] rounded-[40px] border-[12px] border-[#c5cc75] overflow-hidden dark:border-[#8a9140]">
            <Image
              src="/profile.jpeg"
              alt="John Mark Caya"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute bottom-4 left-4 right-4 h-[20%] bg-white/20 backdrop-blur-md rounded-[20px] border border-white/30 flex items-center justify-center px-6">
              <p className="text-[10px] font-bold tracking-[0.3em] uppercase text-black/60 dark:text-white/80">Frontend Developer</p>
            </div>
          </div>
        </div>
        
        {/* Right: Text Content */}
        <div className="flex flex-col gap-8">
          <div className="space-y-2">
            <div className="w-24 h-1 bg-black dark:bg-white"></div>
            <h1 className="text-6xl font-black tracking-tighter leading-none dark:text-[#f0ede9]">
              JOHN MARK<br />CAYA
            </h1>
          </div>
          
          <div className="space-y-4 max-w-md">
            <p className="text-lg font-medium leading-relaxed text-black/80 dark:text-white/80">
              I am a web developer from <span className="underline decoration-[#c5cc75] decoration-4 underline-offset-4">Cordova, Cebu</span>. 
              I love building clean and beautiful websites using modern technologies.
            </p>
            <p className="text-sm text-black/60 dark:text-white/60 leading-loose">
              Currently studying BSIT at Cordova Public College. I focus on creating 
              interactive design systems and purposeful digital experiences.
            </p>
          </div>
          
          <div className="flex gap-4 items-center">
            <Link href="/projects">
              <Button className="rounded-full px-10 bg-black text-white hover:bg-black/80 dark:bg-[#f0ede9] dark:text-black dark:hover:bg-white/90 text-[10px] font-bold uppercase tracking-widest h-10 cursor-pointer">
                My Projects
              </Button>
            </Link>
            <div className="w-12 h-[1px] bg-black/20 dark:bg-white/20"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
