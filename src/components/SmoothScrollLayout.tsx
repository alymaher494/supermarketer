"use client";
import { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CustomCursor from "@/components/ui/CustomCursor";
import Preloader from "@/components/Preloader";
import gsap from "gsap";

export default function SmoothScrollLayout({ children }: { children: React.ReactNode }) {

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);
        const lenis = new Lenis();

        // Sync ScrollTrigger with Lenis
        lenis.on('scroll', ScrollTrigger.update);

        function raf(time: number) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);

        return () => {
            lenis.destroy();
        };
    }, []);

    return (
        <>
            <Preloader />
            <CustomCursor />
            {children}
        </>
    );
}

