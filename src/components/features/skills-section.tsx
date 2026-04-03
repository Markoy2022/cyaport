"use client"

import { Progress } from "@/components/ui/progress"
import { Card, CardContent } from "@/components/ui/card"

const skills = [
  { 
    label: "REACT", 
    value: 55, 
    description: "Building modern web apps with hooks, components, and state management."
  },
  { 
    label: "JAVASCRIPT", 
    value: 65, 
    description: "Writing clean, functional code and mastering ES6+ features."
  },
  { 
    label: "HTML & CSS", 
    value: 70, 
    description: "Creating responsive layouts with Semantic HTML and Tailwind CSS."
  },
  { 
    label: "FIGMA", 
    value: 85, 
    description: "Designing user interfaces and prototyping interactive experiences."
  },
]

export function SkillsSection() {
  return (
    <section className="w-full flex-grow flex flex-col items-center justify-center bg-[#f0ede9] p-12 dark:bg-[#1a1a1a]">
      <div className="max-w-6xl w-full bg-[#c5cc75] p-12 rounded-[20px] relative dark:bg-[#8a9140]">
        <div className="flex flex-col items-center gap-12">
          {/* Top: Header */}
          <div className="flex flex-col items-center gap-2">
            <h2 className="text-4xl font-black tracking-tighter uppercase dark:text-[#f0ede9]">Technical Skills</h2>
            <div className="w-32 h-1 bg-black dark:bg-[#f0ede9]"></div>
          </div>
          
          {/* Middle: Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
            {skills.map((skill) => (
              <Card key={skill.label} className="bg-[#f0ede9]/80 backdrop-blur-sm border-none rounded-[20px] p-6 hover:translate-y-[-4px] transition-all duration-300 dark:bg-[#1a1a1a]/40">
                <CardContent className="flex flex-col gap-4 p-0">
                  <div className="flex justify-between items-end">
                    <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-black/40 dark:text-white/40">{skill.label}</span>
                    <span className="text-2xl font-black">{skill.value}%</span>
                  </div>
                  <Progress value={skill.value} className="h-1 bg-black/5 dark:bg-white/5" />
                  <p className="text-[11px] leading-relaxed text-black/60 dark:text-white/60">
                    {skill.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
          
          {/* Bottom: Summary Description */}
          <div className="w-full bg-[#f0ede9]/80 backdrop-blur-sm rounded-[20px] p-8 dark:bg-[#1a1a1a]/40">
            <p className="text-sm text-black/70 leading-relaxed dark:text-white/70 text-center max-w-4xl mx-auto">
              I am a versatile developer with a strong foundation in frontend technologies. My expertise lies in building interactive user interfaces with <span className="font-bold text-black dark:text-[#f0ede9]">React</span> and <span className="font-bold text-black dark:text-[#f0ede9]">Next.js</span>, while maintaining clean and efficient code with <span className="font-bold text-black dark:text-[#f0ede9]">JavaScript</span>. I am also proficient in designing modern UI/UX experiences using <span className="font-bold text-black dark:text-[#f0ede9]">Figma</span>, ensuring that every project is both functional and visually appealing.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
