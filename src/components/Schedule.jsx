const days = [
  {
    icon:  'event',
    label: 'Day 01',
    date:  'Saturday July 11',
    items: [
      { time: '09:00 AM', event: 'Gates Open & Showcase Arrival' },
      { time: '01:00 PM', event: 'Exotic Car Reveal'             },
      { time: '05:00 PM', event: 'Car Audio Competition'         },
    ],
  },
  {
    icon:  'flag',
    label: 'Day 02',
    date:  'Sunday July 12',
    items: [
      { time: '10:00 AM', event: 'Best in Show Judging',  highlight: false },
      { time: '03:00 PM', event: 'Drift Demonstration',   highlight: false },
      { time: '07:00 PM', event: 'Awards Ceremony',       highlight: true  },
    ],
  },
]

export default function Schedule() {
  return (
    <section
      id="schedule"
      className="py-section-gap px-4 md:px-16 bg-background"
    >
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-anybody font-black italic uppercase
            text-headline-lg-mobile md:text-headline-lg mb-4">
            Event <span className="text-primary text-neon">Schedule</span>
          </h2>
          <p className="text-on-surface-variant font-grotesk text-body-md uppercase tracking-widest">
            Two days of pure octane
          </p>
        </div>

        {/* Day cards */}
        <div className="space-y-6">
          {days.map(day => (
            <div
              key={day.label}
              className="bg-surface-container border border-outline-variant/20
                hover:border-primary/50 transition-colors duration-300 p-8
                relative overflow-hidden group"
            >
              {/* Metallic sweep on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-5
                bg-gradient-to-r from-white via-transparent to-transparent
                transition-opacity duration-500 pointer-events-none" />

              {/* Day header */}
              <div className="flex items-center gap-4 mb-6">
                <span className="material-symbols-outlined text-primary">{day.icon}</span>
                <h3 className="font-anybody text-headline-md font-bold italic uppercase text-primary">
                  {day.label} | {day.date}
                </h3>
              </div>

              {/* Schedule items */}
              <ul className="space-y-4">
                {day.items.map(item => (
                  <li
                    key={item.time}
                    className="flex items-center justify-between
                      border-b border-outline-variant/10 pb-4 last:border-0 last:pb-0"
                  >
                    {/* Time badge */}
                    <span className="font-mono text-label-sm text-on-surface-variant
                      bg-surface-container-high px-2 py-1 min-w-[90px] text-center">
                      {item.time}
                    </span>
                    {/* Event name */}
                    <span
                      className={`font-anybody text-body-lg italic uppercase text-right
                        ${item.highlight ? 'text-primary text-neon' : 'text-on-surface'}`}
                    >
                      {item.event}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
