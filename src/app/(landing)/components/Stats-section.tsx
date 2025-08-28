import React, { useRef, useEffect, useState } from "react"

const stats = [
  {
    value: "800+",
    label: "AI Models",
    description: "Vetted and ready for deployment",
  },
  {
    value: "100+",
    label: "Large Language Models",
    description: "Comprehensive model coverage",
  },
  {
    value: "30K+",
    label: "AI Tools & Applications",
    description: "Extensive tool ecosystem",
  },
  {
    value: "50%+",
    label: "Workflow Cost Savings",
    description: "Average efficiency improvement",
  },
  {
    value: "$500B+",
    label: "Processing Power Saved",
    description: "In computing costs & time",
  },
]

// Helper to extract number and suffix (e.g. "30K+" => 30, "K+")
function parseStatValue(value: string) {
  const match = value.match(/^([^\d]*)([\d,.]+)([a-zA-Z$%+]+)?$/)
  if (!match) return { prefix: "", number: 0, suffix: "" }
  const [, prefix, number, suffix] = match
  // Remove commas for parsing
  return {
    prefix: prefix || "",
    number: parseFloat(number.replace(/,/g, "")),
    suffix: suffix || "",
  }
}

function useCountUp(target: number, inView: boolean, duration = 1200) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!inView) {
      setCount(0)
      return
    }
    const start = 0
    let startTime: number | null = null
    function animateCountUp(ts: number) {
      if (!startTime) startTime = ts
      const progress = Math.min((ts - startTime) / duration, 1)
      setCount(Math.floor(progress * (target - start) + start))
      if (progress < 1) {
        requestAnimationFrame(animateCountUp)
      } else {
        setCount(target)
      }
    }
    requestAnimationFrame(animateCountUp)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, target])
  return count
}

function StatNumber({ value }: { value: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  const { prefix, number, suffix } = parseStatValue(value)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new window.IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.5 }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const displayNumber = useCountUp(number, inView)

  // Format with commas if needed
  function formatNumber(n: number) {
    if (n >= 1000) {
      return n.toLocaleString()
    }
    return n.toString()
  }

  // If the original value had a K/M/B, show it at the end
  // But only animate the number part
  return (
    <div ref={ref}>
      <span>
        {prefix}
        {formatNumber(displayNumber)}
        {suffix}
      </span>
    </div>
  )
}

function StatsSection() {
  return (
    <section className="py-20 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-balance mb-6">Move faster with Tecto</h2>
          <p className="text-xl text-secondary text-balance max-w-2xl mx-auto">
            Join thousands of organizations accelerating their AI adoption with confidence and security.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                <StatNumber value={stat.value} />
              </div>
              <div className="text-lg font-semibold text-secondary mb-1">{stat.label}</div>
              <div className="text-sm text-secondary">{stat.description}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default StatsSection
