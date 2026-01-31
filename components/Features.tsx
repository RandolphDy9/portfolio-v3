import { Card, CardContent } from '@/components/ui/card'
import { Brain, PenTool, Code, Rocket } from 'lucide-react'
import Image from 'next/image'

export default function Features() {
    return (
        <section className="bg-gray-50 py-16 md:py-32 dark:bg-transparent">
            <div className="mx-auto max-w-6xl px-6">
                <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center md:mb-12">
                    <h2 className="text-4xl font-bold tracking-tight text-foreground md:text-5xl">
                        How I work.
                    </h2>
                    {/* <p className="mt-4">Building fast, clean, and user-focused products.</p> */}
                </div>
                <div className="relative">
                    <div className="relative z-10 grid grid-cols-6 gap-3">
                        <Card className="card variant-outlined relative col-span-full overflow-hidden lg:col-span-3">
                            <CardContent className="grid pt-6 sm:grid-cols-2">
                                <div className="relative z-10 flex flex-col justify-between space-y-12 lg:space-y-6">
                                    <h2 className="group-hover:text-secondary-950 text-lg font-semibold text-zinc-800 transition dark:text-white">Understand & Align</h2>
                                    <div className="space-y-2">
                                        <p className="text-foreground">Every build starts with clarity — goals, users, and vision all aligned.</p>
                                    </div>
                                </div>
                                <div>
                                    <Image
                                        src="/images/skills/skill-1.png"
                                        alt="skill-1"
                                        width={200}
                                        height={200}
                                        className="scale-150 translate-x-20 translate-y-10"
                                    />
                                </div>
                            </CardContent>
                        </Card>
                        <Card className="card variant-outlined relative col-span-full overflow-hidden lg:col-span-3">
                            <CardContent className="grid h-full pt-6 sm:grid-cols-2">
                                <div className="relative z-10 flex flex-col justify-between space-y-12 lg:space-y-6">
                                    <h2 className="text-lg font-semibold transition">Design to Code</h2>
                                    <div className="space-y-2">
                                        <p className="text-foreground">Transforming Figma ideas into pixel-perfect, scalable interfaces.</p>
                                    </div>
                                </div>
                                <div>
                                    <Image
                                        src="/images/skills/skill-2.png"
                                        alt="skill-1"
                                        width={200}
                                        height={200}
                                        className="scale-150 translate-x-20 translate-y-10"
                                    />
                                </div>
                            </CardContent>
                        </Card>
                        <Card className="card variant-outlined relative col-span-full overflow-hidden lg:col-span-3">
                            <CardContent className="grid pt-6 sm:grid-cols-2">
                                <div className="relative z-10 flex flex-col justify-between space-y-12 lg:space-y-6">
                                    <h2 className="text-lg font-semibold transition">Code That Scales</h2>
                                    <div className="space-y-2">
                                        <p className="text-foreground">Clean, modular, and performance-driven frontends built to last.</p>
                                    </div>
                                </div>
                                <div>
                                    <Image
                                        src="/images/skills/skill-3.png"
                                        alt="skill-1"
                                        width={200}
                                        height={200}
                                        className="scale-150 translate-x-20 translate-y-10"
                                    />
                                </div>
                            </CardContent>
                        </Card>
                        <Card className="card variant-outlined relative col-span-full overflow-hidden lg:col-span-3">
                            <CardContent className="grid h-full pt-6 sm:grid-cols-2">
                                <div className="relative z-10 flex flex-col justify-between space-y-12 lg:space-y-6">
                                <h2 className="text-lg font-semibold transition">Launch. Improve.</h2>
                                    <div className="space-y-2">
                                        <p className="text-foreground">Ship fast, gather feedback, and iterate smarter every time.</p>
                                    </div>
                                </div>
                                <div>
                                    <Image
                                        src="/images/skills/skill-4.png"
                                        alt="skill-1"
                                        width={200}
                                        height={200}
                                        className="scale-150 translate-x-20 translate-y-10"
                                    />
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </section>
    )
}