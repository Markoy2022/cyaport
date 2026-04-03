"use client"

import { ArrowLeft, Code2, Layers, Search } from "lucide-react"
import Link from "next/link"

interface DynamicSectionProps {
  title: string
  params: { [key: string]: string | string[] | undefined }
  content?: string
  date?: string
  category?: string
}

export function DynamicSection({ title, params, content, date, category }: DynamicSectionProps) {
  const icon = title.includes("Blog") || content ? <Code2 className="w-6 h-6" /> : 
               title.includes("Category") ? <Layers className="w-6 h-6" /> : 
               <Search className="w-6 h-6" />

  return (
    <section className="w-full flex-grow flex flex-col items-center bg-[#f0ede9] p-12 dark:bg-[#1a1a1a] font-sans">
      <div className="max-w-4xl w-full bg-[#c5cc75] p-12 rounded-[40px] shadow-2xl dark:bg-[#8a9140] relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          {icon}
        </div>
        
        <Link href="/blog" className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-black/40 hover:text-black transition-colors dark:text-white/40 dark:hover:text-white mb-8">
          <ArrowLeft className="w-3 h-3" /> Back to Stories
        </Link>

        <div className="space-y-8">
          <div className="space-y-4">
            {category && (
              <span className="px-3 py-1 bg-black text-white text-[10px] font-bold uppercase tracking-widest rounded-full">
                {category}
              </span>
            )}
            <h2 className="text-5xl font-black tracking-tighter uppercase dark:text-[#f0ede9] leading-none">{title}</h2>
            {date && (
              <p className="text-[10px] font-bold uppercase tracking-widest text-black/40 dark:text-white/40">
                Published on {date}
              </p>
            )}
            <div className="w-24 h-1 bg-black dark:bg-[#f0ede9]"></div>
          </div>
          
          <div className="bg-[#f0ede9]/80 backdrop-blur-md p-10 rounded-[40px] border border-white/30 dark:bg-[#1a1a1a]/40">
            {content ? (
              <div className="prose prose-sm dark:prose-invert max-w-none">
                <p className="text-lg leading-relaxed text-black/80 dark:text-white/90 whitespace-pre-line">
                  {content}
                </p>
              </div>
            ) : (
              <>
                <p className="text-xs font-bold uppercase tracking-widest text-black/40 dark:text-white/40 mb-6 flex items-center gap-2">
                  <Code2 className="w-3 h-3" /> Route Parameters
                </p>
                <pre className="bg-black text-[#c5cc75] p-6 rounded-2xl text-sm font-mono overflow-auto border border-black shadow-inner mb-6">
                  {JSON.stringify(params, null, 2)}
                </pre>
                <p className="text-sm font-medium leading-relaxed text-black/70 dark:text-white/70">
                  This page is rendered using Next.js dynamic routing. The parameters above are extracted from the URL and used to filter content for this specific route.
                </p>
              </>
            )}
            
            <div className="mt-10 flex gap-4">
              <div className="px-4 py-2 bg-black/5 rounded-full text-[10px] font-bold uppercase tracking-widest dark:bg-white/5">
                Dynamic Component
              </div>
              <div className="px-4 py-2 bg-black/5 rounded-full text-[10px] font-bold uppercase tracking-widest dark:bg-white/5">
                Server Rendered
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
