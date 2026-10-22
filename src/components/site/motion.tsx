"use client"

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

export const EASE = [0.22, 1, 0.36, 1] as const;

export const fadeUp: Variants = {
    hidden: { opacity: 0, y: 28 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.65, ease: EASE },
    },
};

export const staggerContainer: Variants = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.09, delayChildren: 0.05 },
    },
};

export const staggerItem: Variants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.55, ease: EASE },
    },
};

/** Fades + rises into view the first time it scrolls into the viewport. */
export function Reveal({
    children,
    className,
    delay = 0,
    y = 28,
}: {
    children: ReactNode;
    className?: string;
    delay?: number;
    y?: number;
}) {
    return (
        <motion.div
            className={className}
            initial={{ opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65, ease: EASE, delay }}
        >
            {children}
        </motion.div>
    );
}

/** Staggered reveal for groups of children wrapped in <StaggerItem />. */
export function Stagger({
    children,
    className,
    delayChildren = 0.05,
}: {
    children: ReactNode;
    className?: string;
    delayChildren?: number;
}) {
    return (
        <motion.div
            className={className}
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            transition={{ staggerChildren: 0.09, delayChildren }}
        >
            {children}
        </motion.div>
    );
}

export function StaggerItem({
    children,
    className,
}: {
    children: ReactNode;
    className?: string;
}) {
    return (
        <motion.div className={className} variants={staggerItem}>
            {children}
        </motion.div>
    );
}

/** Gentle infinite floating bob. */
export function Float({
    children,
    className,
    delay = 0,
    amplitude = 10,
    duration = 5,
}: {
    children: ReactNode;
    className?: string;
    delay?: number;
    amplitude?: number;
    duration?: number;
}) {
    return (
        <motion.div
            className={className}
            animate={{ y: [0, -amplitude, 0] }}
            transition={{ duration, repeat: Infinity, ease: "easeInOut", delay }}
        >
            {children}
        </motion.div>
    );
}
