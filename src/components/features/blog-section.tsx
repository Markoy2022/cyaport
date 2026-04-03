"use client"

import { useState } from "react"
import Link from "next/link"
import { Card, CardTitle } from "@/components/ui/card"
import { Calendar, ChevronRight, User, FolderOpen, Archive } from "lucide-react"

import { cn } from "@/lib/utils"

import { initialBlogPosts, additionalBlogPosts } from "@/data/blog-posts"

const categories = ["All", "Development", "Design", "News", "Social Media", "Market"]
const archives = ["All", "April 2026", "March 2026", "February 2026", "January 2026"]

export function BlogSection() {
  const [showMore, setShowMore] = useState(false)
  const [activeCategory, setActiveCategory] = useState("All")
  const [activeArchive, setActiveArchive] = useState("All")
  
  const allPosts = [...initialBlogPosts, ...additionalBlogPosts]
  
  const filteredPosts = allPosts.filter(post => {
    const categoryMatch = activeCategory === "All" || post.category === activeCategory
    const archiveMatch = activeArchive === "All" || post.archive === activeArchive
    return categoryMatch && archiveMatch
  })

  const displayedPosts = showMore ? filteredPosts : filteredPosts.slice(0, 3)

  return (
    <section className="w-full flex-grow flex flex-col items-center bg-[#f0ede9] p-12 dark:bg-[#1a1a1a] font-sans">
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-4 gap-12">
        {/* Main Content */}
        <div className="lg:col-span-3 flex flex-col gap-12">
          {/* Header */}
          <div className="flex flex-col gap-4">
            <div className="w-24 h-1 bg-black dark:bg-white"></div>
            <h1 className="text-6xl font-black tracking-tighter uppercase dark:text-[#f0ede9]">Latest Stories</h1>
          </div>

          {/* Posts List */}
          <div className="flex flex-col gap-8 min-h-[400px]">
            {displayedPosts.length > 0 ? (
              displayedPosts.map((post) => (
                <Link key={post.slug} href={`/blog/${post.slug}`}>
                  <Card className="bg-[#c5cc75] border-none rounded-[40px] overflow-hidden hover:translate-x-2 transition-transform duration-300 dark:bg-[#8a9140] flex flex-col md:flex-row">
                    <div className="md:w-1/3 bg-black/10 flex items-center justify-center p-8">
                      <FolderOpen className="w-12 h-12 opacity-20" />
                    </div>
                    <div className="p-8 flex flex-col flex-grow gap-4">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-black/40 dark:text-white/40">{post.category}</span>
                        <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-black/40 dark:text-white/40">
                          <Calendar className="w-3 h-3" />
                          {post.date}
                        </div>
                      </div>
                      <CardTitle className="text-3xl font-black tracking-tight leading-tight">{post.title}</CardTitle>
                      <p className="text-sm leading-relaxed text-black/70 dark:text-white/70 italic">
                        {post.description}
                      </p>
                      <div className="mt-4 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-black/60 dark:text-white/80 group">
                        Read full story <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Card>
                </Link>
              ))
            ) : (
              <div className="flex flex-col items-center justify-center py-20 bg-black/5 rounded-[40px] dark:bg-white/5">
                <p className="text-xl font-black uppercase tracking-widest opacity-20">No stories found</p>
                <button 
                  onClick={() => { setActiveCategory("All"); setActiveArchive("All"); }}
                  className="mt-4 text-[10px] font-bold uppercase tracking-widest underline underline-offset-4 hover:opacity-70"
                >
                  Reset filters
                </button>
              </div>
            )}
          </div>

          {/* More Blogs Button */}
          {!showMore && filteredPosts.length > 3 && (
            <div className="flex justify-center mt-8">
              <button 
                onClick={() => setShowMore(true)}
                className="rounded-full px-12 bg-black text-white hover:bg-black/80 dark:bg-[#f0ede9] dark:text-black dark:hover:bg-white/90 text-[10px] font-bold uppercase tracking-widest h-12 cursor-pointer transition-all"
              >
                More Blogs
              </button>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="flex flex-col gap-12">
          {/* Categories */}
          <div className="space-y-6">
            <h3 className="text-xl font-black tracking-tighter uppercase border-b-2 border-black pb-2 dark:border-white">Browse by Category</h3>
            <div className="flex flex-wrap gap-2">
              {categories.map(cat => (
                <button 
                  key={cat} 
                  onClick={() => { setActiveCategory(cat); setShowMore(false); }}
                  className={cn(
                    "px-4 py-2 transition-all rounded-full text-[10px] font-bold uppercase tracking-widest cursor-pointer",
                    activeCategory === cat 
                      ? "bg-[#c5cc75] text-black dark:bg-[#8a9140]" 
                      : "bg-black/5 hover:bg-black/10 dark:bg-white/5 dark:hover:bg-white/10"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Archive */}
          <div className="space-y-6">
            <h3 className="text-xl font-black tracking-tighter uppercase border-b-2 border-black pb-2 dark:border-white">Date Archive</h3>
            <div className="flex flex-col gap-3">
              {archives.map(date => (
                <button 
                  key={date} 
                  onClick={() => { setActiveArchive(date); setShowMore(false); }}
                  className={cn(
                    "flex items-center justify-between text-[11px] font-bold uppercase tracking-widest transition-all cursor-pointer group",
                    activeArchive === date
                      ? "text-black dark:text-white"
                      : "text-black/60 hover:text-black dark:text-white/60 dark:hover:text-white"
                  )}
                >
                  <span className="flex items-center gap-2">
                    <Archive className={cn("w-3 h-3", activeArchive === date ? "opacity-100" : "opacity-60")} /> 
                    {date}
                  </span>
                  <ChevronRight className={cn("w-3 h-3 transition-transform group-hover:translate-x-1", activeArchive === date ? "opacity-100" : "opacity-0")} />
                </button>
              ))}
            </div>
          </div>

          {/* Author Info */}
          <div className="p-8 bg-[#c5cc75] rounded-[30px] dark:bg-[#8a9140]">
            <User className="w-8 h-8 mb-4" />
            <h4 className="text-lg font-black tracking-tighter uppercase mb-2">John Mark Caya</h4>
            <p className="text-[10px] leading-relaxed text-black/60 dark:text-white/80">
              Sharing my journey through code and design. Based in Cordova, Cebu.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
