"use client"
import gsap from 'gsap'
import AnimationGsapCont from './_comps/AnimationGsapCont'
import AnitaingIcons from './_comps/AnitaingIcons'
import { useEffect, useRef } from 'react';
import { Flip } from 'gsap/Flip';

gsap.registerPlugin(Flip);

const AnimationGsap = () => {
    const scopRef = useRef<HTMLElement>(null);
    const runAnimation = () => {
        if (scopRef.current == null) return

        const icons = gsap.utils.toArray<Element>(scopRef.current.querySelectorAll(".anim-icon"))

        const state = Flip.getState(icons)

        gsap.set(icons, {
            left: "50%",
            top: "50%",
            xPercent: -50,
            yPercent: -50,
            scale: 0.6,
            opacity: 1,

        });

        const timline = gsap.timeline()

        timline.add(Flip.to(state, {
            duration: 1,
            ease: "power1.inOut",
            // clearProps: "left,top,xPercent,yPercent,scale,opacity",
            stagger: { from: "random", amount: 0.25 },
        }))

        // .to(
        //     icons,
        //     {
        //         yPercent: -1,
        //         duration: 3,
        //         ease: "sine.inOut",
        //         yoyo: true,
        //         repeat: -1,
        //         stagger: { each: 0.25, from: "random" },
        //     },
        //     "-=0.2"
        // )


    }

    useEffect(() => {
        const gsapCtx = gsap.context(() => {
            runAnimation()
        }, scopRef)
        return () => gsapCtx.revert()
    }, [])

    return (
        <section ref={scopRef} className="relative w-full h-full">
            <AnimationGsapCont />
            <AnitaingIcons />
        </section>
    )
}

export default AnimationGsap