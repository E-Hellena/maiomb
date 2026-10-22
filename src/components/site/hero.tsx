"use client"

import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { EASE, Float } from "@/components/site/motion";
import heroImg from "@/assets/hero-silhouette.jpg";
import leftModel from "@/assets/collection-2.jpg";
import rightModel from "@/assets/collection-4.jpg";

export function Hero() {
    return (
        <section className="relative overflow-hidden h-screen px-4 md:px-8">
            <div className="relative mx-auto max-w-6xl h-full  flex flex-col justify-center items-center">
                <motion.h1
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: EASE }}
                    className="relative z-10 text-center display-tight text-[clamp(2.75rem,8vw,5.75rem)] top-24"
                >
                    Our Top Store
                    <span className="mt-1 flex items-baseline justify-center gap-3 md:gap-6">
                        <span className="font-accent text-[1.12em] font-normal italic leading-none">
                            Maiomb
                        </span>
                        <span>Official</span>
                    </span>
                </motion.h1>

                <div className="-mt-8 flex justify-center md:-mt-14 ">
                    <motion.img
                        src={heroImg.src}
                        width={1024}
                        height={1024}
                        alt="Model silhouette wearing colorful sunglasses"
                        className="w-[min(80vw,680px)] select-none rounded-xl"
                        fetchPriority="high"
                        initial={{ opacity: 0, scale: 0.9, y: 24 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
                    />

                    {/* Featured product card — left */}
                    <motion.div
                        initial={{ opacity: 0, x: -32 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7, ease: EASE, delay: 0.45 }}
                        className="absolute -left-2 bottom-4 hidden w-52 lg:block xl:-left-16"
                    >
                        <Float amplitude={8} duration={5.5}>
                            <div className="rounded-3xl bg-lilac p-3 shadow-xl">
                                <img
                                    src={leftModel.src}
                                    alt="Model wearing denim jacket"
                                    loading="lazy"
                                    width={1024}
                                    height={1024}
                                    className="h-36 w-full rounded-2xl object-cover"
                                />
                                <div className="mt-3 flex items-center justify-between">
                                    <span className="rounded-full bg-lime px-3 py-1 text-sm font-bold">$45.00</span>
                                    <span className="text-xs font-medium text-foreground/60">950+ sold</span>
                                </div>
                                <p className="mt-2 text-sm font-semibold leading-snug">
                                    Present your product with style
                                </p>
                                <button className="mt-3 w-full rounded-full bg-card py-2 text-sm font-semibold transition-colors hover:bg-secondary">
                                    Details
                                </button>
                            </div>
                        </Float>
                    </motion.div>

                    {/* Featured product card — right */}
                    <motion.div
                        initial={{ opacity: 0, x: 32 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7, ease: EASE, delay: 0.55 }}
                        className="absolute -right-2 bottom-16 hidden w-52 lg:block xl:-right-16"
                    >
                        <Float amplitude={10} duration={6} delay={0.8}>
                            <div className="rounded-3xl bg-card p-3 shadow-xl">
                                <img
                                    src={rightModel.src}
                                    alt="Model wearing straw hat"
                                    loading="lazy"
                                    width={1024}
                                    height={1024}
                                    className="h-36 w-full rounded-2xl object-cover"
                                />
                                <div className="mt-3 flex items-center justify-between">
                                    <p className="text-sm font-semibold">Malezbe tops</p>
                                    <span className="rounded-full bg-lime px-2.5 py-0.5 text-[10px] font-bold tracking-wide">
                                        NEW
                                    </span>
                                </div>
                                <div className="mt-3 flex items-center justify-between">
                                    <button
                                        aria-label="Previous slide"
                                        className="grid size-8 place-items-center rounded-full border border-border transition-colors hover:bg-secondary"
                                    >
                                        <ChevronLeft className="size-4" />
                                    </button>
                                    <button className="rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-85">
                                        Shop now
                                    </button>
                                    <button
                                        aria-label="Next slide"
                                        className="grid size-8 place-items-center rounded-full border border-border transition-colors hover:bg-secondary"
                                    >
                                        <ChevronRight className="size-4" />
                                    </button>
                                </div>
                            </div>
                        </Float>
                    </motion.div>
                </div>

                {/* Mobile featured cards */}
                <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:hidden">
                    {[
                        { key: "left", delay: 0.45 },
                        { key: "right", delay: 0.55 },
                    ].map(({ key, delay }) => (
                        <motion.div
                            key={key}
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, ease: EASE, delay }}
                        >
                            {key === "left" ? (
                                <div className="rounded-3xl bg-lilac p-3">
                                    <img
                                        src={leftModel.src}
                                        alt="Model wearing denim jacket"
                                        loading="lazy"
                                        width={1024}
                                        height={1024}
                                        className="h-36 w-full rounded-2xl object-cover"
                                    />
                                    <div className="mt-3 flex items-center justify-between">
                                        <span className="rounded-full bg-lime px-3 py-1 text-sm font-bold">$45.00</span>
                                        <span className="text-xs font-medium text-foreground/60">950+ sold</span>
                                    </div>
                                    <p className="mt-2 text-sm font-semibold">Present your product with style</p>
                                </div>
                            ) : (
                                <div className="rounded-3xl bg-card p-3">
                                    <img
                                        src={rightModel.src}
                                        alt="Model wearing straw hat"
                                        loading="lazy"
                                        width={1024}
                                        height={1024}
                                        className="h-36 w-full rounded-2xl object-cover"
                                    />
                                    <div className="mt-3 flex items-center justify-between">
                                        <p className="text-sm font-semibold">Malezbe tops</p>
                                        <span className="rounded-full bg-lime px-2.5 py-0.5 text-[10px] font-bold">
                                            NEW
                                        </span>
                                    </div>
                                    <button className="mt-3 w-full rounded-full bg-primary py-2 text-xs font-semibold text-primary-foreground">
                                        Shop now
                                    </button>
                                </div>
                            )}
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                    className="mt-8 flex items-center justify-center gap-2"
                >
                    <motion.span
                        className="h-2 w-8 rounded-full bg-lime"
                        animate={{ scaleX: [1, 1.4, 1] }}
                        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                        style={{ originX: 0 }}
                    />
                    <span className="size-2 rounded-full bg-border" />
                    <span className="size-2 rounded-full bg-border" />
                    <span className="size-2 rounded-full bg-border" />
                </motion.div>
            </div>
        </section>
    );
}
