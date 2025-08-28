import Image from 'next/image'
import React from 'react'

const TrustCard = [
    {
        logo : "/Security.png",
        title : "Enterprise Security First",
        desc : "SOC 2 compliant with end-to-end encryption and comprehensive audit trails."
    },
    {
        logo : "/User.png",
        title : "Built for Scale",
        desc : "Support for thousands of users with role-based access and advanced governance controls."
    },
    {
        logo : "/Lightning.png",
        title : "Rapid Deployment",
        desc : "Get up and running in minutes, not months. Pre-built integrations and automated workflows."
    }
]

const TrustSection = () => {
  return (
    <section className="pb-20">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="lg:text-4xl md:w-1/3 w-full tracking-[-1px] md:text-2xl">
            Trust, Verify, and Scale AI with Confidence
          </h1>
          <p className="mt-2 tracking-[1px] font-light text-secondary md:w-1/2 w-full">
            Built by enterprise teams solving for enterprise buyers. We know the challenges of AI adoption at scale because we&apos;ve lived them.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-14 w-full">
          <div className="flex flex-col gap-6 lg:w-1/2 w-full">
            {TrustCard.map((data, idx) => {
              return (
                <div className="bg-card p-4" key={idx}>
                  <div className="flex items-center gap-2 mb-2">
                    <Image src={data.logo} width={20} height={20} alt={data.title}></Image>
                    <h1 className="text-xl tracking-[-1px]">{data.title}</h1>
                  </div>
                  <p className="px-7 text-xs text-secondary text-light w-full md:w-1/2">{data.desc}</p>
                </div>
              )
            })}
          </div>

          <div className="TrustSection | bg-card flex-1 flex items-center justify-center flex-col text-center p-4 gap-2">
            <Image src={"/Security.png"} width={40} height={40} alt="Security"></Image>
            <h1 className="text-xl w-full tracking-[-1px] md:text-4xl md:w-1/2 md:tracking-[-1px]">
              Ready to Transform Your AI Strategy?
            </h1>
            <p className="text-secondary tracking-[-1px] w-full md:w-2/5">
              Join the waitlist and be among the first to experience the future of AI governance.
            </p>
            <button className="cta | bg-primary px-4 rounded-lg text-black text-md cursor-pointer shadow-[inset_0px_-4px_4px_rgba(0,0,0,0.25),0px_10px_10px_rgba(16,16,16,1)] p-2">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default TrustSection