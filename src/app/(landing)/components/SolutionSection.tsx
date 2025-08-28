"use client"
import Container from '@/components/common.tsx/container';
import Spotlight from '@/components/common.tsx/Spotlight';
import React, { useEffect, useRef, useState } from 'react'

const TypewriterData = [
    {
        step: "1. Use Case Mapping",
        desc: "Map your AI tools to specific business use cases. Identify where AI adds the most value and track performance metrics."
    },
    {
        step: "2. Pre-Vetted Tool Governance",
        desc: "Access our curated library of pre-vetted AI tools. Each tool comes with comprehensive security and compliance assessments."
    },
    {
        step: "3. Real-Time Insights Dashboard",
        desc: "Monitor AI tool usage, performance metrics, and ROI in real-time. Get actionable insights to optimize your AI strategy."
    },
    {
        step: "4. Policy & Regulation Tracking",
        desc: "Stay compliant with evolving AI regulations. Automated policy updates and compliance monitoring across all your AI tools."
    },
    {
        step: "5. Workflow Flagging",
        desc: "Identify potential risks and inefficiencies in your AI workflows. Proactive alerts help maintain optimal performance.",
    },
    {
        step: "6. Performance Analytics",
        desc: "Track key performance indicators across all AI implementations. Measure success and identify optimization opportunities."
    }
];

const SolutionSection = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const intervalId = setInterval(() => {
            setCurrentIndex(prev => (prev + 1) % TypewriterData.length);
        }, TypewriterData[currentIndex].desc.length * 60);

        return () => clearInterval(intervalId);
    }, []);

    return (
        <div className='bg-card'>
            <Container>
                <section className='flex flex-col gap-10 py-10'>
                    <div className=''>
                        <span className='text-text-muted'>The Solution</span>
                        <h1 className=' text-2xl lg:text-4xl lg:w-[20%] tracking-[-1px] md:text-2xl md:w-[40%]'>Confident AI Adoption From Start to Scale</h1>
                        <p className='text-xs mt-2 tracking-[1px] font-light text-secondary lg:w-[38%] md:w-[90%]'>
                            Tired of long onboarding cycles? Companies using our platform ship AI tools 10x faster with complete confidence in security and compliance.
                        </p>
                    </div>
                    <div className='grid md:grid-cols-2 gap-10 '>
                        <div className='w-full md:2/3 bg-muted/20 flex items-center justify-center'>
                            <Typewriter text={TypewriterData[currentIndex].desc} />
                        </div>
                        <div className='Stages flex flex-col gap-2 text-xl divide-y divide-neutral-700'>
                            {TypewriterData.map((data, index) => (
                                <span
                                    className={`py-2 cursor-pointer ${index === currentIndex ? 'text-primary font-semibold' : 'text-secondary'}`}
                                    key={index}
                                    onClick={() => setCurrentIndex(index)}
                                >
                                    
                                    {data.step}
                                </span>
                            ))}
                        </div>
                    </div>
                </section>
            </Container>

        </div>
    );
};

export default SolutionSection;

const Typewriter = ({ text }: { text: string }) => {
    const [displayed, setDisplayed] = useState("");
    const intervalRef = useRef<NodeJS.Timeout | null>(null);

    useEffect(() => {
        setDisplayed("");
        let i = 0;
        if (intervalRef.current) clearInterval(intervalRef.current);

        intervalRef.current = setInterval(() => {
            i++;
            setDisplayed(text.slice(0, i));
            if (i >= text.length) {
                if (intervalRef.current) clearInterval(intervalRef.current);
            }
        }, 30);

        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current);
        };
    }, [text]);

    return (
        <span className='lg:w-[80%] lg:text-4xl md:text-2xl'>{displayed}</span>
    );
};