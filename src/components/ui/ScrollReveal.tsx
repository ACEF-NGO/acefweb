'use client';

import { motion, useInView, UseInViewOptions } from 'framer-motion';
import { useRef } from 'react';

interface ScrollRevealProps {
    children: React.ReactNode;
    width?: "fit-content" | "100%";
    delay?: number;
    duration?: number;
    threshold?: number;
    className?: string;
    direction?: 'up' | 'down' | 'left' | 'right' | 'none';
}

export function ScrollReveal({
    children,
    width = "100%",
    delay = 0,
    duration = 0.5,
    threshold = 0.1,
    className = "",
    direction = 'up'
}: ScrollRevealProps) {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, amount: threshold });

    const getVariants = () => {
        const distance = 50;
        const variants = {
            hidden: { opacity: 0, y: 0, x: 0 },
            visible: { opacity: 1, y: 0, x: 0 }
        };

        switch (direction) {
            case 'up':
                variants.hidden.y = distance;
                break;
            case 'down':
                variants.hidden.y = -distance;
                break;
            case 'left':
                variants.hidden.x = distance;
                break;
            case 'right':
                variants.hidden.x = -distance;
                break;
            case 'none':
                // just fade
                break;
        }
        return variants;
    };

    return (
        <div ref={ref} style={{ width, overflow: 'hidden' }} className={className}>
            <motion.div
                variants={getVariants()}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                transition={{ duration, delay, ease: "easeOut" }}
            >
                {children}
            </motion.div>
        </div>
    );
}
