import { Asterisk } from "lucide-react";

const pills = Array.from({ length: 8 });

function PillRow() {
    return (
        <div className="flex shrink-0 items-center gap-3 pr-3">
            {pills.map((_, i) => (
                <span key={i} className="flex items-center gap-3">
                    <span
                        className={`flex items-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold ${i % 2 === 0 ? "bg-lime text-foreground" : "bg-primary text-primary-foreground"
                            }`}
                    >
                        <Asterisk className="size-4" aria-hidden />
                        Fashion Design
                    </span>
                    <Asterisk className="size-5 text-muted-foreground" aria-hidden />
                </span>
            ))}
        </div>
    );
}

export function TypeMarquee() {
    return (
        <section className="py-12">
            <div className="mx-auto flex max-w-7xl items-end gap-6 px-4 md:px-8">
                <div className="shrink-0">
                    <span className="font-accent text-5xl italic md:text-7xl">Products</span>
                    <span className="mt-2 block text-xs font-semibold tracking-widest text-muted-foreground">
                        — BASED 2024
                    </span>
                </div>
                <div className="pause-on-hover relative flex-1 overflow-hidden">
                    <div className="marquee-track-slow">
                        {[0, 1].map((half) => (
                            <span
                                key={half}
                                aria-hidden={half === 1}
                                className="display-tight whitespace-nowrap pr-12 text-[clamp(3rem,8vw,6.5rem)]"
                            >
                                Modern Fashion&nbsp;&nbsp;·&nbsp;&nbsp;Modern Fashion&nbsp;&nbsp;·&nbsp;&nbsp;
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            <div className="pause-on-hover mt-10 overflow-hidden border-y border-border py-4">
                <div className="marquee-track">
                    <PillRow />
                    <PillRow />
                </div>
            </div>
        </section>
    );
}
