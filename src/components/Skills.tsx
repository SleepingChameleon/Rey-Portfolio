import { useEffect, useRef, useState } from "react";
import { useScrollReveal } from "../hooks";

const categories = [
    {
        label: 'Backend Developer',
        code: '01',
        skills: [
            { name: 'NestJS / Node.js', level: 95 },
            { name: 'PostgreSQL / Drizzle ORM', level: 90 },
            { name: 'REST API Design', level: 92 },
            { name: 'Docker / Kubernetes', level: 80 },
            { name: 'Redis / Message Queues', level: 78 },
        ],
    },
    {
        label: 'Security & Pentesting',
        code: '02',
        skills: [
            { name: 'Web App Pentesting', level: 70 },
            { name: 'Network Analysis', level: 82 },
            { name: 'Cryptography', level: 85 },
        ],
    },
    {
        label: 'Monitoring & DevOps',
        code: '03',
        skills: [
            { name: 'Linux / Bash', level: 88 },
            { name: 'CI/CD Pipelines', level: 80 },
            { name: 'Monitoring & Logging', level: 76 },
        ],
    },
];

const tools = [
    'NestJS', 'PostgreSQL', 'Drizzle ORM', 'TypeScript', 'Node.js',
    'Docker', 'Prisma', 'Kali Linux', 'Wireshark', 'Nmap', 'Git',
    'GraphQL', 'JWT/OAuth', 'GitHub Actions',
];

function SkillBar({ name, level, animate }: { name: string; level: number; animate: boolean }) {
    return (
        <div className="mb-4">
            <div className="flex justify-between mb-1.5">
                <span className="font-body text-sm text-white/70">{name}</span>
                <span className="font-mono text-sm accent-text-dim">{level}%</span>
            </div>
            <div className="skill-bar">
                <div className="skill-bar-fill" style={{ width: animate ? `${level}%` : '0%' }} />
            </div>
        </div>
    );
}

const CertList = () => (
    <div className="border border-white/[0.08] bg-white/[0.02] p-5">
        <p className="font-mono text-xs accent-text-dim mb-3">// certifications</p>
        {[
            ['CCNA', 'Cisco Certified Network Associate'],
            ['CCNA', 'Cisco Certified Network Security'],
            ['CCNA', 'Cisco Certified CyberOps Associate'],
        ].map(([code, name], i) => (
            <div key={`${code}-${i}`} className="flex items-center gap-3 py-2.5 border-b border-white/5 last:border-b-0">
                <span className="font-mono text-xs text-white bg-white/10 px-2 py-0.5 shrink-0">{code}</span>
                <span className="text-sm text-white/50">{name}</span>
            </div>
        ))}
    </div>
);

export default function Skills() {
    const ref = useRef<HTMLDivElement>(null);
    const [animated, setAnimated] = useState(false);
    const [activeTab, setActiveTab] = useState(0);
    const [isMobile, setIsMobile] = useState(false);
    const sectionRef = useScrollReveal();

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    useEffect(() => {
        const obs = new IntersectionObserver(([e]) => {
            if (e.isIntersecting) { setAnimated(true); obs.disconnect(); }
        }, { threshold: 0.2 });
        if (ref.current) obs.observe(ref.current);
        return () => obs.disconnect();
    }, []);

    const TabButtons = () => (
        <>
            {categories.map((cat, i) => (
                <button
                    key={i}
                    onClick={() => setActiveTab(i)}
                    style={{ textAlign: 'left' }}
                    className={`text-left px-3 py-3 border transition-all duration-200 font-mono text-xs cursor-pointer ${activeTab === i
                        ? 'border-white/30 bg-white/5 text-white'
                        : 'border-white/[0.08] text-white/35 hover:text-white/60 hover:border-white/15'
                        }`}
                >
                    <span className="block text-white/25 text-xs mb-1">{cat.code}</span>
                    <span className="text-xs leading-tight">{cat.label}</span>
                </button>
            ))}
        </>
    );

    return (
        <section id="skills" className="py-28 border-t border-white/5" ref={(el) => {
            (ref as any).current = el;
            (sectionRef as any).current = el;
        }}>
            <div style={{ maxWidth: '72rem', margin: '0 auto', padding: '0 1.5rem', width: '100%', paddingBottom: '2rem' }}>
                <div className="text-center mb-16 reveal">
                    <p className="section-label mb-3">// capabilities</p>
                    <h2 className="font-display font-bold text-4xl md:text-5xl text-white">Skills & Arsenal</h2>
                </div>

                {isMobile ? (
                    /* ── MOBILE: fully stacked ── */
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div className="reveal reveal-delay-1" style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
                            <TabButtons />
                        </div>
                        <div className="border border-white/[0.08] bg-white/[0.02] p-6 reveal reveal-delay-2">
                            <p className="section-label mb-6">{categories[activeTab].label}</p>
                            {categories[activeTab].skills.map(skill => (
                                <SkillBar key={skill.name} {...skill} animate={animated} />
                            ))}
                        </div>
                        <div className="reveal reveal-delay-3">
                            <p className="section-label mb-4">Tools & Technologies</p>
                            <div className="flex flex-wrap gap-2 mb-6">
                                {tools.map(tool => <span key={tool} className="tag-pill">{tool}</span>)}
                            </div>
                            <CertList />
                        </div>
                    </div>
                ) : (
                    /* ── DESKTOP: 3-col, all inline styles to guarantee layout ── */
                    <div className="reveal reveal-delay-1" style={{ display: 'grid', gridTemplateColumns: '140px 1fr 1fr', gap: '1.5rem' }}>
                        {/* Column 1 — Tabs */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <TabButtons />
                        </div>

                        {/* Column 2 — Skill bars */}
                        <div className="border border-white/[0.08] bg-white/[0.02] p-6">
                            <p className="section-label mb-6">{categories[activeTab].label}</p>
                            {categories[activeTab].skills.map(skill => (
                                <SkillBar key={skill.name} {...skill} animate={animated} />
                            ))}
                        </div>

                        {/* Column 3 — Tools + Certs */}
                        <div>
                            <p className="section-label mb-4">Tools & Technologies</p>
                            <div className="flex flex-wrap gap-2 mb-6">
                                {tools.map(tool => <span key={tool} className="tag-pill">{tool}</span>)}
                            </div>
                            <CertList />
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}