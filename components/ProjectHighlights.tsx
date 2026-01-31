"use client"

import { useState } from "react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

interface HighlightItem {
  id: string
  title: string
  content: string
  image: string
}

const highlights: HighlightItem[] = [
  {
    id: "nextjs",
    title: "Scalable Web Apps with Next.js",
    content:
      "I use Next.js to build fast, SEO-friendly web applications with server-side rendering and optimized performance. Paired with TypeScript and Tailwind CSS, I deliver scalable frontends that balance speed, maintainability, and clean architecture.",
    image:
      "https://www.apple.com/assets-www/en_WW/ipad/image_accordion/xlarge/ipad_iphone_c19e10105_2x.jpg",
  },
  {
    id: "react",
    title: "Dynamic Interfaces with React",
    content:
      "React is at the core of everything I build. I focus on creating high-quality, component-driven UIs with Hooks, Zustand, and clean state management. My goal is always to write code that’s reusable, efficient, and easy for teams to scale and maintain.",
    image:
      "https://www.apple.com/assets-www/en_WW/ipad/image_accordion/xlarge/ipad_mac_46769c48c_2x.jpg",
  },
  {
    id: "react-native",
    title: "Cross-Platform Apps with React Native",
    content:
      "I develop mobile apps with React Native and Expo, bringing the same performance and polish from the web to iOS and Android. By reusing components and logic across platforms, I help teams move faster while maintaining a consistent user experience.",
    image:
      "https://www.apple.com/assets-www/en_WW/ipad/image_accordion/xlarge/ipad_watch_d0ab8e56c_2x.jpg",
  },
];


export default function ProjectHighlights() {
  const [openItem, setOpenItem] = useState<string>("nextjs")

  return (
    <section className="w-full py-12 md:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center md:mb-12">
            <h2 className="text-4xl font-bold tracking-tight text-foreground md:text-5xl">
              Project Highlights.
            </h2>
            {/* <p className="mt-4">Selected works that define my craft.</p> */}
        </div>

        <div className="flex flex-col gap-8 lg:flex-row lg:gap-12 bg-[#F5F5F7] md:p-20 rounded-4xl overflow-hidden">
          {/* Accordion Section */}
          <div className="w-full lg:w-2/5">
            <Accordion type="single" collapsible value={openItem} onValueChange={setOpenItem} className="space-y-4">
              {highlights.map((item) => (
                <AccordionItem
                  key={item.id}
                  value={item.id}
                  className="rounded-2xl border-none bg-[#F5F5F7] px-6 py-2 transition-colors data-[state=open]:bg-muted"
                >
                  <AccordionTrigger className="text-left text-xl font-semibold hover:no-underline md:text-2xl">
                    <span>{item.title}</span>
                  </AccordionTrigger>
                  <AccordionContent className="pt-2 text-base leading-relaxed text-muted-foreground md:text-lg">
                    {item.content}
                    {/* Show image on mobile within accordion */}
                    <div className="mt-6 lg:hidden">
                      <img
                        src={item.image || "/placeholder.svg"}
                        alt={item.title}
                        className="h-auto w-full rounded-xl object-contain"
                      />
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          {/* Image Section - Desktop Only */}
          <div className="hidden w-full items-center justify-center lg:flex lg:w-3/5 md:scale-150 translate-x-40">
            <div className="relative w-full">
              {highlights.map((item) => (
                <div
                  key={item.id}
                  className={`transition-opacity duration-500 ${
                    openItem === item.id ? "opacity-100" : "pointer-events-none absolute inset-0 opacity-0"
                  }`}
                >
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={item.title}
                    className="h-auto w-full rounded-2xl object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
