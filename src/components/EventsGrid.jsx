const events = [
  {
    tag:   'PREMIUM EXOTICS',
    title: 'Hypercar Showcase',
    span:  'md:col-span-8',
    src:   'https://lh3.googleusercontent.com/aida-public/AB6AXuB8GOJxK8QTSnl7MdC4SXSeRLJzwYx0q7ldKCdjXeiF5C5rGl3N31pPAnSN_l1FnCPSvm3EE6npoJ1OqN7GhfPb1PImATSTIqiuidkjn-mnARBBbOxUmONoXJ9ypip6ZoeCYKJg-p-aFHHeIJ8MYf4EsePjP4PclQ1JBwPBSp6EsiA1n5Y6Vk0_M4XQpH-iCDguZtxwY6E9B8kL7Px_yZFu8Xp2625XPaVkxiMrZjVhQKfXTqu50kIWYx7-NTvnHGoBXWNc3z4_WLk',
    alt:   'Futuristic supercar in a dark industrial hangar with blue neon highlights',
  },
  {
    tag:   'TUNING',
    title: 'JDM Culture',
    span:  'md:col-span-4',
    src:   'https://lh3.googleusercontent.com/aida-public/AB6AXuBpX2IdGLXD-qINj3Xd6wZPMK0-r61q9tFVOJxYMtyvvJkzBveuyn0hRf3Y8OWVlE5lg8o1MNoYrfyjZJbPGsZysDGt6UlGaUvXoPm07sR2KdEtwBrV_X1h-WXLGhl0cPtCIcDgZb4kR1pzPwOtNTe0QIAQuqNplkRk7k8o_4xijcKQJmg2lUE1jaJlNxEApkanbs5KqCL4G6FNAg4c17-kZW73o28SXtCMz5o3H_HEYY9qWrRWAj6zi9yGSGR4K9yhSh9GcJ_5MRs',
    alt:   'Modified car engine bay with polished chrome and neon blue lighting',
  },
  {
    tag:   'RACING',
    title: 'Drift Battle',
    span:  'md:col-span-4',
    src:   'https://lh3.googleusercontent.com/aida-public/AB6AXuCa2Kkg9UFYMlpKWYxdUMy3CI8-HRwuQOzmYMMasmXTiziliw-bnPQjeIiOLwPrMS-brGKJN7ZBfoSYC6gBVHJJ_PpBSniWYKSdLXgcSQS3eZr4qpiGuw7w_xQTokbPUoijHTJNRNu-hhslX5BB8jQErYox-pmEiND1jwphziaYMz0tOw7uVitJCcsE8kJz_Zb4Tus_NO0-SZ2IcffVwFooiBn0icJ7ZQbCLzdpl88ZZ6mqI84EDZczC_AWCXAhHRUIIcqWsJxDo_Q',
    alt:   'Racing car speeding at night with electric blue light trails',
  },
  {
    tag:   'AUDIO',
    title: 'Open Show Competition',
    span:  'md:col-span-8',
    src:   'https://lh3.googleusercontent.com/aida-public/AB6AXuDhyOyBBzaUEGV0p4WnsWgJXwfKTi_-qta_9mN8i0_gjp_jVTLP0xU4SwYWzKfdYY2zaKptheaKiBl9zSkktGDLE1I0UGg-1JGHFNhVUoFjOrMtp4RGk1MnnBRqxvmB0__d03l5EIIK6QM1uQz-e3C8O4DtFk3G-bjtcO84ZWW8KWQqdLBgK1ruTUiXmGuh8QsFhVgtLu5l6yJJNi9XAi_ORXZXRZFOLxycYFEqoceKoJGM-KK6nuhS1u6dHVupUnsDZSS7EZn9QIw',
    alt:   'Classic American muscle cars under stadium lights at night',
  },
]

export default function EventsGrid() {
  return (
    <section
      id="events"
      className="py-section-gap px-4 md:px-16 bg-surface-container-lowest bg-carbon"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 relative">
          <div className="space-y-3 z-10">
            <h2 className="font-anybody font-black italic uppercase
              text-[40px] md:text-headline-lg tracking-tighter leading-none">
              Main <span className="text-primary text-neon drop-shadow-[0_0_10px_rgba(173,199,255,0.4)]">Events</span>
            </h2>
            <div className="h-1.5 w-32 bg-primary clip-corner-sm" />
          </div>
          <p className="max-w-md text-on-surface-variant font-grotesk text-body-md opacity-80 leading-relaxed z-10">
            Experience the most intense automotive exhibition in Latin America.
            From precision engineering to raw muscle power.
          </p>
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-[60px] rounded-full pointer-events-none" />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {events.map(e => (
            <div
              key={e.title}
              className={`${e.span} group relative overflow-hidden h-[500px]
                border border-outline-variant/30 hover:border-primary/60
                transition-all duration-500 cursor-pointer shadow-lg hover:shadow-primary/10`}
            >
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent z-10 pointer-events-none" />

              {/* Hover metallic sweep (Animated) */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-20
                bg-gradient-to-br from-white via-transparent to-transparent
                -translate-x-full group-hover:translate-x-full
                transition-all duration-1000 ease-in-out z-20 pointer-events-none" />

              <img
                src={e.src}
                alt={e.alt}
                className="absolute inset-0 w-full h-full object-cover
                  group-hover:scale-105 transition-transform duration-[2000ms] ease-out"
              />

              {/* Label */}
              <div className="absolute bottom-10 left-10 z-30 transition-transform duration-500 group-hover:-translate-y-2">
                <span className="font-mono text-[10px] tracking-[0.2em] bg-primary text-background
                  px-3 py-1.5 italic mb-3 inline-block clip-corner-sm font-black">
                  {e.tag}
                </span>
                <h3 className="font-anybody text-headline-md md:text-[32px] font-black italic uppercase leading-tight tracking-tight">
                  {e.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
