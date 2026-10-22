"use client"

import { motion } from "framer-motion";
import { ArrowRight, Asterisk } from "lucide-react";

import { EASE, Reveal } from "@/components/site/motion";
import studio1 from "@/assets/studio-1.jpg";
import studio2 from "@/assets/studio-2.jpg";

export function Studio() {
    return (
        <section className="px-4 py-12 md:px-8">
            <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.15fr_1fr]">
                <Reveal className="flex flex-col">
                    <div className="flex items-start justify-between gap-4">
                        <div>
                            <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                                Volume
                            </span>
                            <h2 className="display-tight mt-2 max-w-md text-[clamp(1.75rem,4vw,3rem)]">
                                A fashion studio based in UK with Elegant Products
                            </h2>
                        </div>
                        <div className="hidden text-right md:block">
                            <p className="text-sm font-semibold text-peach">Get Coupon 20%</p>
                            <p className="text-xs text-muted-foreground">for summer month</p>
                        </div>
                    </div>

                    <div className="relative mt-8">
                        <motion.img
                            src={studio1.src}
                            alt="Man in pink suit against a blue sky"
                            loading="lazy"
                            width={1024}
                            height={1024}
                            className="w-full max-w-lg rounded-3xl object-cover"
                            whileHover={{ scale: 1.02 }}
                            transition={{ duration: 0.4, ease: EASE }}
                        />
                        <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                            <span>
                                Converse BB — <span className="font-semibold text-foreground">EST 2024</span>
                            </span>
                            <a href="#" className="flex items-center gap-1 font-semibold text-foreground">
                                View <ArrowRight className="size-3.5" />
                            </a>
                        </div>
                    </div>
                </Reveal>

                <Reveal className="flex flex-col" delay={0.12}>
                    <motion.div
                        animate={{ rotate: [0, 20, 0] }}
                        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                        className="flex justify-end"
                    >
                        <Asterisk className="size-16 text-lilac" aria-hidden />
                    </motion.div>
                    <div className="relative mt-2">
                        <motion.img
                            src={studio2.src}
                            alt="Man in white outfit with mirrored sunglasses"
                            loading="lazy"
                            width={1024}
                            height={1024}
                            className="w-full rounded-3xl object-cover"
                            whileHover={{ scale: 1.02 }}
                            transition={{ duration: 0.4, ease: EASE }}
                        />
                        <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                            <span>
                                Heraudy WHR — <span className="font-semibold text-foreground">From NY</span>
                            </span>
                            <a href="#" className="flex items-center gap-1 font-semibold text-foreground">
                                View <ArrowRight className="size-3.5" />
                            </a>
                        </div>
                    </div>
                    <p className="mt-6 text-sm font-semibold text-peach md:hidden">
                        Get Coupon 20% for summer month
                    </p>
                </Reveal>
            </div>
        </section>
    );
}
