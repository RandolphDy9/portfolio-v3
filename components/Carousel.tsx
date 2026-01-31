"use client"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Plus } from "lucide-react"

const carouselData = [
  {
    label: "Apple Trade In",
    title: "Save on a new iPhone with a trade-in.",
    description:
      "Get up to $200–$700 in credit toward iPhone 17, iPhone Air, or iPhone 17 Pro when you trade in iPhone 13 or higher.",
    image: "/iphone-trade-in-hands.jpg",
    buttonIcon: "plus",
  },
  {
    label: "Ways to Buy",
    title: "Pay over time, interest-free.",
    description:
      "When you choose to check out at Apple with Apple Card Monthly Installments.",
    image: "/apple-card-silver.jpg",
    buttonIcon: "plus",
  },
  {
    label: "Carrier Deals at Apple",
    title: "Get up to $830–$1100 in credit on a new iPhone.",
    description:
      "Explore deals that accept eligible trade-in devices in any condition — and some that don't require a trade-in at all.",
    image: "/carrier-logos-verizon-att-tmobile.jpg",
    buttonIcon: "arrow",
  },
  {
    label: "Personal Setup",
    title: "Make the most of your iPhone with an online session.",
    description:
      "Talk one on one with a Specialist to set up your device and discover new features.",
    image: "/iphone-setup-icons-blue.jpg",
    buttonIcon: "arrow",
  },
]

const Carousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  const scrollToIndex = (index: number) => {
    if (!scrollContainerRef.current) return
    const container = scrollContainerRef.current
    const cardWidth = container.clientWidth
    container.scrollTo({
      left: cardWidth * index,
      behavior: "smooth",
    })
    setCurrentIndex(index)
  }

  const handlePrevious = () => {
    const newIndex =
      currentIndex > 0 ? currentIndex - 1 : carouselData.length - 1
    scrollToIndex(newIndex)
  }

  const handleNext = () => {
    const newIndex =
      currentIndex < carouselData.length - 1 ? currentIndex + 1 : 0
    scrollToIndex(newIndex)
  }

  return (
    <div className="mx-auto max-w-6xl px-6">
      {/* Header */}
      <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center md:mb-12">
        <div className="text-start">
            <h2 className="text-4xl font-bold tracking-tight text-foreground md:text-5xl">
              More of my work.
            </h2>
            {/* <p className="mt-4">Other projects I&apos;ve designed and built.</p> */}
        </div>
      </div>

      {/* Carousel Container */}
      <div className="relative overflow-hidden">
        <div
          ref={scrollContainerRef}
          className="flex overflow-x-hidden scroll-smooth snap-x snap-mandatory no-scrollbar"
        >
          {carouselData.map((item, index) => (
            <div
              key={index}
              className="w-full flex-shrink-0 snap-start"
            >
              <div className="flex h-full flex-col rounded-3xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">
                <div className="mb-6 flex-grow">
                  <p className="mb-2 text-sm font-medium text-[#6e6e73]">
                    {item.label}
                  </p>
                  <h2 className="mb-4 text-balance text-2xl font-semibold leading-tight text-[#1d1d1f] md:text-3xl">
                    {item.title}
                  </h2>
                  <p className="text-pretty text-base leading-relaxed text-[#6e6e73] md:text-lg">
                    {item.description}
                  </p>
                </div>

                <div className="relative mt-auto">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-[200px] w-full rounded-2xl object-cover md:h-[240px]"
                    onError={(e) => {
                      e.currentTarget.style.display = "none"
                      e.currentTarget.nextElementSibling?.classList.remove("hidden")
                    }}
                  />
                  <div className="hidden h-[200px] w-full rounded-2xl bg-gradient-to-br from-gray-100 to-gray-200 md:h-[240px]" />
                  <Button
                    size="icon"
                    className="absolute bottom-4 right-4 h-12 w-12 rounded-full bg-[#1d1d1f] text-white shadow-lg hover:bg-[#424245]"
                  >
                    {item.buttonIcon === "plus" ? (
                      <Plus className="h-6 w-6" />
                    ) : (
                      <ChevronRight className="h-6 w-6" />
                    )}
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-between max-w-6xl mt-6">
          {/* Dots */}
          <div className="mt-6 flex justify-center gap-2">
            {carouselData.map((_, idx) => (
              <button
                key={idx}
                onClick={() => scrollToIndex(idx)}
                className={`h-2 rounded-full transition-all ${
                  currentIndex === idx ? "w-8 bg-[#1d1d1f]" : "w-2 bg-[#d2d2d7]"
                }`}
              />
            ))}
          </div>

          {/* Arrows */}
          <div className="flex items-center gap-3">
            <Button
              onClick={handlePrevious}
              size="icon"
              variant="outline"
              className="h-10 w-10 rounded-full border-2 border-[#d2d2d7] bg-white hover:bg-[#f5f5f7]"
              aria-label="Previous slide"
            >
              <ChevronLeft className="h-5 w-5 text-[#1d1d1f]" />
            </Button>
            <Button
              onClick={handleNext}
              size="icon"
              variant="outline"
              className="h-10 w-10 rounded-full border-2 border-[#d2d2d7] bg-white hover:bg-[#f5f5f7]"
              aria-label="Next slide"
            >
              <ChevronRight className="h-5 w-5 text-[#1d1d1f]" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Carousel
