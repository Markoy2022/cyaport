"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ExternalLink } from "lucide-react"
import Image from "next/image"

const initialProjects = [
  {
    title: "Caya Portfolio",
    description: "My personal design-forward portfolio built with Next.js and Tailwind CSS.",
    link: "https://caya-portfolio.vercel.app/",
    github: "https://github.com/Markoy2022",
    image: "/a.jpeg",
    tags: ["Next.js", "Tailwind", "Framer Motion"]
  },
  {
    title: "E-Commerce System",
    description: "A full-featured online shopping platform with payment integration.",
    link: "#",
    github: "https://github.com/Markoy2022",
    image: "/b.jpeg",
    tags: ["React", "Node.js", "MongoDB"]
  },
  {
    title: "Management Dashboard",
    description: "Interactive analytics dashboard for business data visualization.",
    link: "#",
    github: "https://github.com/Markoy2022",
    image: "/c.jpeg",
    tags: ["TypeScript", "Recharts", "Shadcn UI"]
  },
  {
    title: "Social Media App",
    description: "Real-time communication platform with user profiles and posts.",
    link: "#",
    github: "https://github.com/Markoy2022",
    image: "/d.jpeg",
    tags: ["Next.js", "Supabase", "Tailwind"]
  }
]

const additionalProjects = [
  {
    title: "AI Chat Interface",
    description: "Intelligent chatbot UI with real-time response streaming and markdown support.",
    link: "#",
    github: "https://github.com/Markoy2022",
    image: "/a.jpeg",
    tags: ["Next.js", "OpenAI", "Tailwind"]
  },
  {
    title: "Task Management Pro",
    description: "Collaborative project tracking tool with drag-and-drop kanban boards.",
    link: "#",
    github: "https://github.com/Markoy2022",
    image: "/b.jpeg",
    tags: ["React", "Firebase", "DND-Kit"]
  },
  {
    title: "Fitness Tracker App",
    description: "Mobile-responsive web app for logging workouts and tracking health metrics.",
    link: "#",
    github: "https://github.com/Markoy2022",
    image: "/c.jpeg",
    tags: ["TypeScript", "PWA", "Chart.js"]
  }
]

export function ProjectsSection() {
  const [showMore, setShowMore] = useState(false)
  const allProjects = showMore ? [...initialProjects, ...additionalProjects] : initialProjects

  return (
    <section className="w-full flex-grow flex flex-col items-center bg-[#f0ede9] p-12 dark:bg-[#1a1a1a] font-sans">
      <div className="max-w-6xl w-full flex flex-col gap-12">
        {/* Header */}
        <div className="flex flex-col gap-4">
          <div className="w-24 h-1 bg-black dark:bg-white"></div>
          <h1 className="text-6xl font-black tracking-tighter leading-none dark:text-[#f0ede9]">
            MY WORK &<br />PROJECTS
          </h1>
          <p className="text-lg font-medium leading-relaxed text-black/80 dark:text-white/80 max-w-2xl">
            I focus on building functional and responsive web applications. Here are some of my recent projects.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
          {allProjects.map((project, index) => (
            <div key={index} className="group relative bg-black rounded-[40px] overflow-hidden flex flex-col border-8 border-black">
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors"></div>
                
                {/* Overlay with tags */}
                <div className="absolute top-6 left-6 flex gap-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-[#c5cc75] text-black text-[10px] font-bold uppercase tracking-widest rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-8 bg-black text-white flex flex-col gap-4">
                <div className="flex justify-between items-start">
                  <h3 className="text-2xl font-black tracking-tight uppercase">{project.title}</h3>
                  <div className="flex gap-3">
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="hover:text-[#c5cc75] transition-colors">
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
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="hover:text-[#c5cc75] transition-colors">
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  </div>
                </div>
                <p className="text-sm text-white/60 leading-relaxed italic">
                  &quot;{project.description}&quot;
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Explore More Section */}
        {!showMore && (
          <div className="mt-12 flex justify-center">
            <Button 
              onClick={() => setShowMore(true)}
              className="rounded-full px-12 bg-black text-white hover:bg-black/80 dark:bg-[#f0ede9] dark:text-black dark:hover:bg-white/90 text-[10px] font-bold uppercase tracking-widest h-12 flex gap-3 items-center cursor-pointer"
            >
              Explore More Work <ExternalLink className="w-4 h-4" />
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}
