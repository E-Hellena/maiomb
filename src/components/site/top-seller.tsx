"use client"

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { useState } from "react";

import { EASE } from "@/components/site/motion";
import topSeller from "@/assets/top-seller.jpg";
import slide2 from "@/assets/collection-3.jpg";
import slide3 from "@/assets/collection-2.jpg";

const slides = [
    { src: topSeller.src, price: "$21.36", alt: "Top seller — oversized yellow shirt" },
    { src: slide2.src, price: "$18.40", alt: "Top seller — summer printed shirt" },
    { src: slide3.src, price: "$24.90", alt: "Top seller — denim jacket" },
];

const tabs = [
    { label: "Men Fashion", count: 120 },
    { label: "Bath Suits", count: 86 },
    { label: "Two Pieces", count: 64 },
    { label: "Adjustable Pants", count: 92 },
    { label: "Chiffon Blouse", count: 47 },
    { label: "Cinched", count: 31 },
];

export function TopSeller() {
    const [index, setIndex] = useState(0);
    const [activeTab, setActiveTab] = useState(0);
    const [direction, setDirection] = useState(1);

    const go = (delta: number) => {
        setDirection(delta);
        setIndex((index + delta + slides.length) % slides.length);
    };

    const current = slides[index]!;
    const prev = slides[(index + slides.length - 1) % slides.length]!;
    const next = slides[(index + 1) % slides.length]!;

    return (
        <section className="overflow-hidden px-4 py-12 md:px-8">
            <div className="mx-auto max-w-6xl text-center">
                <motion.div
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.65, ease: EASE }}
                >
                    <h2 className="display-tight mx-auto max-w-lg text-[clamp(2rem,4.5vw,3.25rem)]">
                        Our Top Seller Product
                    </h2>
                    <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
                        Enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
                        commodo consequat. Duis aute irure dolor in reprehenderit in voluptate.
                    </p>
                </motion.div>

                <div className="relative mt-10 flex items-center justify-center">
                    <motion.img
                        src={prev.src}
                        alt=""
                        aria-hidden
                        loading="lazy"
                        width={1024}
                        height={1024}
                        className="absolute -left-24 hidden w-52 rounded-3xl object-cover opacity-80 lg:block xl:-left-10"
                        animate={{ y: [0, -8, 0] }}
                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    />
                    <motion.img
                        src={next.src}
                        alt=""
                        aria-hidden
                        loading="lazy"
                        width={1024}
                        height={1024}
                        className="absolute -right-24 hidden w-52 rounded-3xl object-cover opacity-80 lg:block xl:-right-10"
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    />

                    <button
                        aria-label="Previous product"
                        onClick={() => go(-1)}
                        className="absolute left-0 z-10 grid size-11 place-items-center rounded-full border border-border bg-card transition-colors hover:bg-secondary md:left-16"
                    >
                        <ChevronLeft className="size-5" />
                    </button>

                    <div className="relative">
                        <AnimatePresence mode="wait" initial={false} custom={direction}>
                            <motion.img
                                key={current.src}
                                src={current.src}
                                alt={current.alt}
                                loading="lazy"
                                width={1024}
                                height={1024}
                                className="w-[min(80vw,480px)] rounded-[2.5rem] object-cover"
                                initial={{ opacity: 0, x: 56 * direction, scale: 0.96 }}
                                animate={{ opacity: 1, x: 0, scale: 1 }}
                                exit={{ opacity: 0, x: -56 * direction, scale: 0.96 }}
                                transition={{ duration: 0.35, ease: EASE }}
                            />
                        </AnimatePresence>
                        <AnimatePresence mode="wait" initial={false}>
                            <motion.span
                                key={current.price}
                                initial={{ opacity: 0, y: -8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 8 }}
                                transition={{ duration: 0.25, ease: EASE }}
                                className="absolute left-1/2 top-6 -translate-x-1/2 rounded-full bg-lime px-4 py-1.5 text-sm font-bold"
                            >
                                {current.price}
                            </motion.span>
                        </AnimatePresence>
                        <button className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-lime py-1.5 pl-5 pr-1.5 text-sm font-bold shadow-lg transition-transform hover:scale-105">
                            Checkout Now
                            <span className="grid size-8 place-items-center rounded-full bg-primary text-primary-foreground">
                                <ArrowRight className="size-4" />
                            </span>
                        </button>
                    </div>

                    <button
                        aria-label="Next product"
                        onClick={() => go(1)}
                        className="absolute right-0 z-10 grid size-11 place-items-center rounded-full border border-border bg-card transition-colors hover:bg-secondary md:right-16"
                    >
                        <ChevronRight className="size-5" />
                    </button>
                </div>

                <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
                    {tabs.map((tab, i) => (
                        <button
                            key={tab.label}
                            onClick={() => setActiveTab(i)}
                            className={`relative pb-1 text-sm font-medium transition-colors ${i === activeTab ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                                }`}
                        >
                            {tab.label} <sup className="text-[10px] text-muted-foreground">{tab.count}</sup>
                            {i === activeTab && (
                                <motion.span
                                    layoutId="top-seller-tab-underline"
                                    className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-primary"
                                    transition={{ duration: 0.3, ease: EASE }}
                                />
                            )}
                        </button>
                    ))}
                </div>
            </div>
        </section>
    );
}
