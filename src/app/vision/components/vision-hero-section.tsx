function VisionHeroSection() {
    return (
      <section className="relative py-24 px-4 overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-muted"></div>
  
        <div className="container mx-auto max-w-7xl relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Vision Content */}
            <div className="space-y-8">
              <div className="space-y-6">
                <h1 className="text-5xl lg:text-6xl font-bold text-foreground leading-tight">Our Vision</h1>
                <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                  <p>
                    We envision a future where humans and AI systems work in seamless collaboration, powered by trust,
                    transparency, and responsible innovation.
                  </p>
                  <p>
                    Through comprehensive governance frameworks and cutting-edge technology, we&apos;re building the foundation
                    for AI systems that enhance human potential while maintaining ethical standards and regulatory
                    compliance.
                  </p>
                  <p>
                    Our mission is to democratize AI governance, making it accessible to organizations of all sizes while
                    ensuring that innovation and responsibility go hand in hand.
                  </p>
                </div>
              </div>
            </div>
  
            {/* Vision Visual */}
            <div className="relative">
              <div className="relative h-96 rounded-2xl overflow-hidden bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20 border border-border">
                {/* Abstract flowing pattern */}
                <div className="absolute inset-0 opacity-60">
                  <svg viewBox="0 0 400 300" className="w-full h-full">
                    <defs>
                      <linearGradient id="flowGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="rgb(250, 113, 106)" stopOpacity="0.8" />
                        <stop offset="50%" stopColor="rgb(75, 156, 211)" stopOpacity="0.6" />
                        <stop offset="100%" stopColor="rgb(250, 113, 106)" stopOpacity="0.4" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M50,150 Q100,50 200,100 T350,120 Q380,140 350,180 T200,200 Q100,250 50,150"
                      fill="none"
                      stroke="url(#flowGradient)"
                      strokeWidth="3"
                      className="animate-pulse"
                    />
                    <path
                      d="M80,180 Q130,80 230,130 T380,150 Q410,170 380,210 T230,230 Q130,280 80,180"
                      fill="none"
                      stroke="url(#flowGradient)"
                      strokeWidth="2"
                      opacity="0.7"
                      className="animate-pulse"
                      style={{ animationDelay: "1s" }}
                    />
                  </svg>
                </div>
  
                {/* Floating elements */}
                <div className="absolute top-8 left-8 w-3 h-3 bg-primary rounded-full animate-bounce"></div>
                <div
                  className="absolute top-16 right-12 w-2 h-2 bg-secondary rounded-full animate-bounce"
                  style={{ animationDelay: "0.5s" }}
                ></div>
                <div
                  className="absolute bottom-12 left-16 w-4 h-4 bg-primary/60 rounded-full animate-bounce"
                  style={{ animationDelay: "1s" }}
                ></div>
                <div
                  className="absolute bottom-8 right-8 w-2 h-2 bg-secondary/80 rounded-full animate-bounce"
                  style={{ animationDelay: "1.5s" }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    )
  }
  

  export default VisionHeroSection