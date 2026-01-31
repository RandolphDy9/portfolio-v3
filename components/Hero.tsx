"use client"

import { Star } from "lucide-react"
import { Avatar, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"

interface HeroProps {
  heading?: string
  description?: string
  button?: {
    text: string
    url: string
  }
  buttonTestimonials?: {
    text: string
    url: string
  }
  reviews?: {
    count: number
    rating?: number
    avatars: {
      src: string
      alt: string
    }[]
  }
}

export const Hero = ({
  heading = "Turning Designs into Scalable Products.",
  description = "I architect modern, high-performance web and mobile applications using React, Next.js, and React Native—helping teams ship faster, scale smarter, and deliver seamless user experiences.",
  button = {
    text: "View My Work",
    url: "#",
  },
  buttonTestimonials = {
    text: "Testimonials",
    url: "#",
  },
  reviews = {
    count: 500,
    rating: 4.9,
    avatars: [
      {
        src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-3.png",
        alt: "Avatar 1",
      },
      {
        src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-6.png",
        alt: "Avatar 2",
      },
      {
        src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png",
        alt: "Avatar 3",
      },
      {
        src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-16.png",
        alt: "Avatar 4",
      },
      {
        src: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-7.png",
        alt: "Avatar 5",
      },
    ],
  },
}: HeroProps) => {
  return (
    <section className="pt-20 pb-28">
      <div className="container text-center mx-auto flex flex-col gap-8">
        <div
          className="mx-auto mt-10 flex w-fit flex-col items-center gap-4 sm:flex-row justify-center"
        >
          <span className="mx-4 inline-flex items-center -space-x-4">
            {reviews.avatars.map((avatar, index) => (
              <Avatar key={index} className="size-12 border-2">
                <AvatarImage src={avatar.src || "/placeholder.svg"} alt={avatar.alt} />
              </Avatar>
            ))}
          </span>
          <div>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, index) => (
                <Star key={index} className="size-5 fill-yellow-400 text-yellow-400" />
              ))}
              <span className="ml-2 text-lg font-semibold">{reviews.rating?.toFixed(1)}</span>
            </div>
            <p className="text-muted-foreground text-left font-medium">{reviews.count}+ projects & client feedback</p>
          </div>
        </div>
        <div className="mx-auto flex max-w-5xl flex-col gap-6">
          <h1
            className="text-3xl font-extrabold lg:text-6xl font-heading text-balance"
          >
            {heading}
          </h1>
          <p
            className="text-muted-foreground text-balance lg:text-lg font-sans"
          >
            {description}
          </p>
        </div>
        <div className="flex gap-4 justify-center items-center">
          <Button asChild size="lg">
            <a href={button.url}>{button.text}</a>
          </Button>
          <Button asChild size="lg" variant='outline'>
            <a href={buttonTestimonials.url}>{buttonTestimonials.text}</a>
          </Button>
        </div>
      </div>
    </section>
  )
}

export default Hero;
