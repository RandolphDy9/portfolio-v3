const Stats = () => {
  return (
    <section className="py-12 md:py-20">
      <div className="mx-auto max-w-5xl space-y-8 px-6 md:space-y-16">
        <div className="text-center">
          <h2 className="text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            Let&apos;s create something exceptional.
          </h2>
          <p className="mt-4 text-muted-foreground">
            Got an idea? I turn concepts into scalable, high-impact products.
          </p>
        </div>

        <div className="grid gap-0.5 *:text-center md:grid-cols-3 dark:[--color-muted:var(--color-zinc-900)]">
          <div className="bg-muted rounded-(--radius) space-y-4 py-12">
            <div className="text-5xl font-bold">1.2k+</div>
            <p>GitHub Stars</p>
          </div>
          <div className="bg-muted rounded-(--radius) space-y-4 py-12">
            <div className="text-5xl font-bold">56%</div>
            <p>Higher Conversions</p>
          </div>
          <div className="bg-muted rounded-(--radius) space-y-4 py-12">
            <div className="text-5xl font-bold">500+</div>
            <p>Live Products</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Stats;
