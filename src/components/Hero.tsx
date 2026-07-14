import { useEffect, useState } from "react";
import { useScrollReveal } from "../hooks";

const roles = ['Backend Engineer', 'Security Researcher', 'API Architect', 'Penetration Tester'];

export default function Hero() {
    const [roleIDx, setRoleIdx] = useState(0);
    const [displayed, SetDisplayed] = useState('');
    const [deleting, setDeleting] = useState(false);
    const [charIdx, setCharIdx] = useState(0);
    const sectionRef = useScrollReveal(0.1);

    useEffect(() => {
        const current = roles[roleIDx];
        const timeout = setTimeout(() => {
            if (!deleting) {
                if (charIdx < current.length) {
                    SetDisplayed(current.slice(0, charIdx + 1));
                    setCharIdx(c => c + 1);
                } else {
                    setTimeout(() => setDeleting(true), 1800);
                }
            } else {
                if (charIdx > 0) {
                    SetDisplayed(current.slice(0, charIdx - 1));
                    setCharIdx(c => c - 1);
                } else {
                    setDeleting(false);
                    setRoleIdx(i => (i + 1) % roles.length);
                }
            }
        }, deleting ? 40 : 80);
        return () => clearTimeout(timeout);
    }, [charIdx, deleting, roleIDx]);

    return (
        <section id="about" className="relative min-h-screen grid place-items-center grid-bg overflow-hidden" ref={sectionRef}>
            <div className="absolute top-1/4 right-0 w-px h-1/2 bg-gradient-to-b from-transparent via-white/10 to-transparent" />
            <div className="absolute bottom-4 left-0 right-0 glow-line" />
            <span className="absolute top-28 left-6 font-mono text-xs text-white/15 select-none hidden md:block">0x0000</span>
            <span className="absolute top-28 right-6 font-mono text-xs text-white/15 select-none hidden md:block">SYS_ROOT</span>

            <div className="max-w-6xl mx-auto px-6 pt-28 pb-16 w-full">
                {/* TWO COLUMNS side by side */}
                <div className="grid md:grid-cols-2 gap-12 items-center">

                    {/* LEFT — text + buttons */}
                    <div className="flex flex-col items-start text-left">
                        <div className="flex items-center gap-3 mb-6 reveal-hero reveal-delay-1">
                            <div className="w-2 h-2 rounded-full accent-dot animate-pulse" />
                            <span className="section-label">Available for opportunities</span>
                        </div>

                        <div className="reveal-hero reveal-delay-2">
                            <h1 className="font-display font-bold text-5xl sm:text-6xl md:text-7xl leading-none text-white mb-2 glitch" data-text="Rey Larombe">
                                Rey Larombe
                            </h1>
                            <div className="name-underline w-3/4 mb-6" />
                        </div>

                        <div className="flex items-center gap-2 mb-8 h-8 reveal-hero reveal-delay-3">
                            <span className="font-mono text-sm accent-text-dim">$ whoami /</span>
                            <span className="font-mono text-sm text-white">{displayed}</span>
                            <span className="font-mono accent-text animate-pulse">_</span>
                        </div>

                        <p className="text-white/60 text-base md:text-lg mb-8 leading-relaxed max-w-md reveal-hero reveal-delay-4">
                            Building Secure, Scalable Backend Systems and Uncovering Vulnerabilities before the bad guys do.
                        </p>

                        <div className="flex flex-wrap gap-4 reveal-hero reveal-delay-5">
                            <button
                                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                                className="font-mono text-xs tracking-widest uppercase px-6 py-3 bg-white text-black hover:bg-white/90 transition-all duration-200 cursor-pointer"
                            >
                                View Work
                            </button>
                            <button
                                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                                className="font-mono text-xs tracking-widest uppercase px-6 py-3 border border-white/20 text-white hover:bg-white/10 hover:border-white/40 transition-all duration-200 cursor-pointer"
                            >
                                Get in Touch
                            </button>
                        </div>
                    </div>

                    {/* RIGHT — terminal card + stats */}
                    <div className="flex flex-col reveal-hero-right reveal-delay-3">
                        <div className="border border-white/10 bg-white/[0.02] backdrop-blur scanline text-left">
                            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10">
                                <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#ff5f57' }} />
                                <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#febc2e' }} />
                                <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#28c840' }} />
                                <span className="font-mono text-xs text-white/30 ml-2">bash — portfolio.sh</span>
                            </div>

                            <div className="p-4 sm:p-6 font-mono text-xs space-y-2 text-white/60">
                                <p><span className="accent-text-dim">~$</span> <span className="text-white">cat profile.json</span></p>
                                <p className="text-white/30">// loading...</p>
                                <div className="mt-3 border border-white/10 bg-black/30 p-3 sm:p-4 space-y-1 overflow-x-auto">
                                    <p><span className="text-white/40">"name"</span>: <span className="accent-text">"Rey Larombe"</span>,</p>
                                    <p><span className="text-white/40">"role"</span>: <span className="accent-text">"Backend + Security"</span>,</p>
                                    <p><span className="text-white/40">"exp"</span>: <span className="accent-text">"3 years"</span>,</p>
                                    <p><span className="text-white/40">"clearance"</span>: <span className="accent-text">"Certified"</span>,</p>
                                    <p><span className="text-white/40">"stack"</span>: [</p>
                                    <p className="pl-4"><span className="text-white">"NestJS"</span>, <span className="text-white">"NextJS"</span>, <span className="text-white">"PostgreSQL"</span>,</p>
                                    <p className="pl-4"><span className="text-white">"Kali"</span>, <span className="text-white">"Ubuntu"</span>, <span className="text-white">"Wireshark"</span></p>
                                    <p>],</p>
                                    <p><span className="text-white/40">"status"</span>: <span className="accent-text">"open_to_work"</span></p>
                                </div>
                                <p className="mt-2"><span className="accent-text-dim">~$</span> <span className="terminal-cursor text-white">_</span></p>
                            </div>
                        </div>

                        {/* Stats flush under terminal */}
                        <div className="grid grid-cols-3 border border-t-0 border-white/10 bg-white/[0.01]">
                            {[['3', 'Projects'], ['1', 'Clients'], ['2', 'Certifications']].map(([val, label]) => (
                                <div key={label} className="px-4 py-4 text-center border-r border-white/10 last:border-r-0">
                                    <p className="font-display font-bold text-2xl text-white">{val}</p>
                                    <p className="font-mono text-xs text-white/35 mt-1">{label}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}