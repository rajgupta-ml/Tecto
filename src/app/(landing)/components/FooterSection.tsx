import Image from "next/image"

function Footer() {
    return (
      <footer className="bg-card">
        <div className="container mx-auto px-4 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <div className="h-8 w-8 rounded-lg flex items-center justify-center">
                  <Image src = "/Logo.png" width={60} height={60} alt = "Logo"></Image>
                </div>
                <span className="text-2xl font-bold text-foreground">Tecto</span>
              </div>
              <p className="text-muted-foreground mb-4 max-w-md">
                Governance for Agentic AI Tools. Explore, Vet, Monitor with confidence.
              </p>
              <p className="text-sm text-muted-foreground">© 2024 Tecto. All rights reserved.</p>
            </div>
  
            <div>
              <h3 className="font-semibold text-foreground mb-4">Product</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Solutions
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Early Access
                  </a>
                </li>
              </ul>
            </div>
  
            <div>
              <h3 className="font-semibold text-foreground mb-4">Company</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    )
  }


  export default Footer
  