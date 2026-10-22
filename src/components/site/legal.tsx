import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";

import { Reveal } from "@/components/site/motion";
import Link from "next/link";
import Image from "next/image";
import logo from "@/assets/maiomb-logo.png";

export type LegalSection = {
    heading: string;
    body: ReactNode;
};

export function LegalPage({
    title,
    intro,
    updated,
    sections,
}: {
    title: string;
    intro: string;
    updated: string;
    sections: LegalSection[];
}) {
    return (
        <div className="min-h-screen bg-background text-foreground">
            <header className="border-b border-border bg-background/90 backdrop-blur-md">
                <div className="mx-auto flex max-w-3xl items-center justify-between  py-4 md:px-8">
                    <Link href="/" className="flex items-center gap-2">
                        <Image
                            src={logo.src}
                            alt="Logo"
                            width={32}
                            height={32}
                            className="rounded-lg"
                        />
                        <span className="font-semibold text-[#2F2F2F] hidden sm:block">Maiomb</span>
                    </Link>

                    <Link
                        href="/"
                        className="flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold transition-colors hover:bg-secondary"
                    >
                        <ArrowLeft className="size-4" />
                        Back to home
                    </Link>
                </div>
            </header>

            <main className="px-4 py-12 md:px-8">
                <article className="mx-auto max-w-3xl">
                    <Reveal>
                        <h1 className="display-tight text-[clamp(2.25rem,6vw,3.75rem)]">{title}</h1>
                        <p className="mt-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                            Last updated — {updated}
                        </p>
                        <p className="mt-6 text-base leading-relaxed text-muted-foreground">{intro}</p>
                    </Reveal>

                    <div className="mt-12 space-y-10">
                        {sections.map((section, i) => (
                            <Reveal key={section.heading} delay={Math.min(i * 0.05, 0.25)}>
                                <section>
                                    <h2 className="font-display text-xl font-bold md:text-2xl">
                                        <span className="mr-2 text-muted-foreground/50">
                                            {String(i + 1).padStart(2, "0")}
                                        </span>
                                        {section.heading}
                                    </h2>
                                    <div className="mt-3 space-y-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                                        {section.body}
                                    </div>
                                </section>
                            </Reveal>
                        ))}
                    </div>

                    <Reveal>
                        <div className="mt-14 rounded-3xl bg-lime p-6 md:p-8">
                            <h2 className="font-display text-lg font-bold md:text-xl">Questions?</h2>
                            <p className="mt-2 text-sm leading-relaxed text-foreground/80">
                                If anything here is unclear, contact us at{" "}
                                <a href="mailto:hey@fesotive.com" className="font-semibold underline">
                                    hey@fesotive.com
                                </a>{" "}
                                or call{" "}
                                <a href="tel:+4400000000" className="font-semibold underline">
                                    +4 45 00 00 00
                                </a>
                                .
                            </p>
                        </div>
                    </Reveal>
                </article>
            </main>

            <footer className="border-t border-border px-4 py-6 md:px-8">
                <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground">
                    <span>©2024 UPWARDS</span>
                    <nav className="flex items-center gap-5 font-medium">
                        <Link href="/privacy-policy" className="hover:text-foreground">
                            Privacy Policy
                        </Link>
                        <Link href="/terms" className="hover:text-foreground">
                            Terms of Service
                        </Link>
                    </nav>
                </div>
            </footer>
        </div>
    );
}
