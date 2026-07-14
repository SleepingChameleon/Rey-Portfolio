import { useScrollReveal } from '../hooks';

const experiences = [
    {
        period: '2023 - 2024',
        role: 'Student Assistant',
        company: 'AdDU - UITO Inc.',
        type: 'Part-Time',
        description: 'Assisted UITO in managing IT assets, providing technical assistance to students and faculty, and supporting various university IT initiatives.',
        responsibilities: [
            'Provided technical support and troubleshooting for hardware, software, and network issues.',
            'Managed IT asset inventory and documentation.',
            'Assisted in the deployment and maintenance of computer systems and peripherals.',
            'Collaborated with the IT team on special projects and events.'
        ],
        stack: [],
    },
    {
        period: '2025',
        role: 'Frontend Developer',
        company: 'AdDU - UITO Inc.',
        type: 'On-The-Job Trainee',
        description: 'Assisted UITO in managing IT assets, providing technical assistance to students and faculty, and supporting various university IT initiatives.',
        responsibilities: [
            'Collaborated with the design team to implement visually appealing user interfaces using modern web technologies.',
            'Developed and maintained responsive web applications using React, TypeScript, and Tailwind CSS.',
            'Integrated various APIs and external services to enhance application functionality.',
            'Participated in code reviews and implemented best practices for frontend development.'
        ],
        stack: ['React', 'TypeScript', 'Tailwind CSS'],
    },
];

export default function Experience() {
    const sectionRef = useScrollReveal();

    return (
        <section id="experience" className="py-28 border-t border-white/5" ref={sectionRef}>
            <div style={{ maxWidth: '72rem', margin: '0 auto', padding: '0 1.5rem', width: '100%', paddingTop: '2rem' }}>

                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4 reveal">
                    <div>
                        <p className="section-label mb-3">// career timeline</p>
                        <h2 className="font-display font-bold text-4xl md:text-5xl text-white">Experience</h2>
                    </div>
                    <span className="font-mono text-xs text-white/20 hidden md:block">section_04.experience</span>
                </div>

                {/* Timeline */}
                <div style={{ position: 'relative' }} className="space-y-12">

                    {/* Vertical line — inline positioned to match the dot */}
                    <div style={{
                        position: 'absolute',
                        left: '4px',
                        top: '12px',
                        bottom: '12px',
                        width: '1px',
                        background: 'linear-gradient(to bottom, var(--accent-glow), var(--accent-glow-dim), transparent)',
                    }} className="md:hidden" />
                    <div style={{
                        position: 'absolute',
                        left: '144px',
                        top: '12px',
                        bottom: '12px',
                        width: '1px',
                        background: 'linear-gradient(to bottom, var(--accent-glow), var(--accent-glow-dim), transparent)',
                    }} className="hidden md:block" />

                    {experiences.map((exp, i) => (
                        <div key={i} style={{ position: 'relative' }} className={`reveal reveal-delay-${Math.min(i + 1, 6)}`}>

                            {/* Desktop layout */}
                            <div className="hidden md:block">
                                <div style={{ display: 'grid', gridTemplateColumns: '144px 1fr', gap: '2rem', position: 'relative' }}>
                                    {/* Period + type */}
                                    <div style={{ textAlign: 'right', paddingTop: '4px' }}>
                                        <span className="font-mono text-xs text-white/30">{exp.period}</span>
                                        <div style={{ marginTop: '8px' }}>
                                            <span className="tag-pill">{exp.type}</span>
                                        </div>
                                    </div>

                                    {/* Diamond dot with accent glow */}
                                    <div className="timeline-dot" style={{
                                        position: 'absolute',
                                        left: '144px',
                                        top: '8px',
                                        width: '8px',
                                        height: '8px',
                                        transform: 'translateX(-50%)',
                                        clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
                                        zIndex: 10,
                                    }} />

                                    {/* Content */}
                                    <div style={{ paddingLeft: '2rem' }}>
                                        <h3 className="font-display font-bold text-xl text-white mb-1">{exp.role}</h3>
                                        <p className="font-mono text-xs accent-text-dim mb-4">{exp.company}</p>
                                        <p className="text-sm text-white/50 mb-5 leading-relaxed">{exp.description}</p>
                                        <ul className="space-y-1.5 mb-5">
                                            {exp.responsibilities.map((a, j) => (
                                                <li key={j} className="flex gap-2 text-xs text-white/55">
                                                    <span className="font-mono accent-text-dim mt-0.5">→</span>
                                                    {a}
                                                </li>
                                            ))}
                                        </ul>
                                        {exp.stack?.length > 0 && (
                                            <div className="flex flex-wrap gap-2">
                                                {exp.stack.map(s => <span key={s} className="tag-pill">{s}</span>)}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Mobile layout */}
                            <div className="md:hidden" style={{ paddingLeft: '1.5rem', position: 'relative' }}>
                                {/* Diamond dot with accent glow */}
                                <div className="timeline-dot" style={{
                                    position: 'absolute',
                                    left: '0px',
                                    top: '6px',
                                    width: '8px',
                                    height: '8px',
                                    clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
                                    zIndex: 10,
                                }} />
                                <div className="mb-2">
                                    <span className="font-mono text-xs text-white/30">{exp.period}</span>
                                    <span className="tag-pill ml-2">{exp.type}</span>
                                </div>
                                <h3 className="font-display font-bold text-xl text-white mb-1">{exp.role}</h3>
                                <p className="font-mono text-xs accent-text-dim mb-4">{exp.company}</p>
                                <p className="text-sm text-white/50 mb-5 leading-relaxed">{exp.description}</p>
                                <ul className="space-y-1.5 mb-5">
                                    {exp.responsibilities.map((a, j) => (
                                        <li key={j} className="flex gap-2 text-xs text-white/55">
                                            <span className="font-mono accent-text-dim mt-0.5">→</span>
                                            {a}
                                        </li>
                                    ))}
                                </ul>
                                {exp.stack?.length > 0 && (
                                    <div className="flex flex-wrap gap-2">
                                        {exp.stack.map(s => <span key={s} className="tag-pill">{s}</span>)}
                                    </div>
                                )}
                            </div>

                        </div>
                    ))}
                </div>

                {/* Education */}
                <div style={{ marginTop: '7rem', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '1rem', paddingBottom: '1rem' }}>
                    <p className="section-label mb-3 text-center reveal">// education</p>
                    <div className="flex flex-col items-center gap-3">
                        <div className="border border-white/[0.08] bg-white/[0.01] p-6 flex justify-between items-start hover:border-white/25 transition-colors w-full max-w-2xl card-hover reveal reveal-delay-1">
                            <div>
                                <h4 className="font-display font-semibold text-white mb-1">B.S. Computer Science</h4>
                                <p className="text-sm text-white/40">Ateneo de Davao University</p>
                            </div>
                            <div className="text-right">
                                <p className="font-mono text-xs text-white/40">2019 - 2026</p>
                            </div>
                        </div>
                        <div className="border border-white/[0.08] bg-white/[0.01] p-6 flex justify-between items-start hover:border-white/25 transition-colors w-full max-w-2xl card-hover reveal reveal-delay-2">
                            <div>
                                <h4 className="font-display font-semibold text-white mb-1">Technical Vocational - ICT</h4>
                                <p className="text-sm text-white/40">STI College of Davao</p>
                            </div>
                            <div className="text-right">
                                <p className="font-mono text-xs text-white/40">2018 - 2019</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}