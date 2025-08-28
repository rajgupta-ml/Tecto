import Image from "next/image"

const teamMembers = [
  {
    name: "Dr. Sarah Chen",
    role: "Co-Founder & CEO",
    description:
      "With over a decade of experience navigating highly regulated spaces, Niosha has developed AI-powered solutions for public and private sector, gaining firsthand expertise in the complexities and scrutiny of AI adoption. Driven by a commitment to accelerating the reliable adoption of AI, she focuses on building solutions that balance innovation with accountability.",
    image: "/Ceo.avif",
  },
  {
    name: "Marcus Rodriguez",
    role: "Co-Founder & CTO",
    description:
      "With over six years as an AI/ML engineer at Google, Roksana specializes in building scalable, trustworthy AI systems. Passionate about AI adoption and safety, she is dedicated to making AI accessible and secure for everyone, ensuring businesses and individuals can confidently leverage its potential.",
    image: "/cto.avif",
  },
]

export function TeamSection() {
  return (
    <section className="py-24 px-4 bg-muted/30">
      <div className="container mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Team Content */}
          <div className="space-y-12">
            <div className="space-y-6">
              <h2 className="text-4xl lg:text-5xl font-bold text-foreground">Meet the Team</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                The Tecto team combines expertise in AI development, safety, tech policy, and regulatory compliance.
              </p>
            </div>

            <div className="space-y-8">
              {teamMembers.map((member, index) => (
                <div
                  key={index}
                  className="flex gap-6 p-6 rounded-xl bg-card border border-border hover:shadow-lg transition-shadow"
                >
                  <div className="flex-shrink-0">
                    <Image
                        width = {100}
                        height = {100}
                        src={member.image }
                        alt={member.name}
                        className="w-20 h-20 rounded-full  border-2 border-primary/20"
                    />
                  </div>
                  <div className="space-y-3">
                    <div>
                      <h3 className="text-xl font-semibold text-foreground">{member.name}</h3>
                      <p className="text-primary font-medium">{member.role}</p>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">{member.description}</p>
                  </div>
                </div>
              ))}
            </div>

            
          </div>

          {/* Team Visual */}
          <div className="relative">
            <div className="relative h-96 rounded-2xl overflow-hidden bg-gradient-to-br from-primary/10 via-secondary/10 to-primary/20 border border-border">
              {/* Abstract network pattern */}
              <div className="absolute inset-0 opacity-50">
                <svg viewBox="0 0 400 300" className="w-full h-full">
                  <defs>
                    <radialGradient id="networkGradient" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="rgb(250, 113, 106)" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="rgb(250, 113, 106)" stopOpacity="0.2" />
                    </radialGradient>
                  </defs>

                  {/* Network nodes */}
                  <circle cx="100" cy="80" r="4" fill="rgb(250, 113, 106)" opacity="0.8" />
                  <circle cx="200" cy="60" r="3" fill="rgb(75, 156, 211)" opacity="0.7" />
                  <circle cx="300" cy="100" r="5" fill="rgb(250, 113, 106)" opacity="0.9" />
                  <circle cx="150" cy="150" r="3" fill="rgb(75, 156, 211)" opacity="0.6" />
                  <circle cx="250" cy="180" r="4" fill="rgb(250, 113, 106)" opacity="0.8" />
                  <circle cx="320" cy="220" r="3" fill="rgb(75, 156, 211)" opacity="0.7" />

                  {/* Connecting lines */}
                  <line x1="100" y1="80" x2="200" y2="60" stroke="rgb(250, 113, 106)" strokeWidth="1" opacity="0.4" />
                  <line x1="200" y1="60" x2="300" y2="100" stroke="rgb(75, 156, 211)" strokeWidth="1" opacity="0.3" />
                  <line x1="100" y1="80" x2="150" y2="150" stroke="rgb(250, 113, 106)" strokeWidth="1" opacity="0.4" />
                  <line x1="150" y1="150" x2="250" y2="180" stroke="rgb(75, 156, 211)" strokeWidth="1" opacity="0.3" />
                  <line x1="250" y1="180" x2="320" y2="220" stroke="rgb(250, 113, 106)" strokeWidth="1" opacity="0.4" />
                  <line x1="300" y1="100" x2="250" y2="180" stroke="rgb(75, 156, 211)" strokeWidth="1" opacity="0.3" />
                </svg>
              </div>

              {/* Floating collaboration elements */}
              <div className="absolute top-12 left-12 w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center animate-pulse">
                <div className="w-3 h-3 bg-primary rounded-full"></div>
              </div>
              <div
                className="absolute top-20 right-16 w-6 h-6 bg-secondary/20 rounded-lg flex items-center justify-center animate-pulse"
                style={{ animationDelay: "1s" }}
              >
                <div className="w-2 h-2 bg-secondary rounded-full"></div>
              </div>
              <div
                className="absolute bottom-16 left-20 w-10 h-10 bg-primary/15 rounded-lg flex items-center justify-center animate-pulse"
                style={{ animationDelay: "2s" }}
              >
                <div className="w-4 h-4 bg-primary/80 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}


export default TeamSection