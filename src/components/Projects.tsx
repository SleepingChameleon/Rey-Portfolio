import { useState, useEffect } from 'react';
import { useScrollReveal } from '../hooks';

const projects = [
    {
        id: '001',
        title: 'HiveManaged',
        category: 'Academic Project',
        tags: ['NextJS', 'PostgreSQL', 'shadcn/ui', 'TypeScript', 'ExpressJS', 'Docker'],
        description: 'Is an all-in-one Business Management System designed to centralize operations for small to mid-sized businesses',
        highlight: 'Created API and Modules',
        link: { github: 'https://github.com/Khesir/HiveManage' },
        featured: true,
    },
    {
        id: '002',
        title: 'AirWatch',
        category: 'Academic Project',
        tags: ['C++', 'ESP32', 'IoT'],
        description: 'A project that monitors environmental factors built with C++ and ESP32',
        link: { github: 'https://github.com/SleepingChameleon/AirWatch' },
        featured: true,
    },
    {
        id: '003',
        title: 'AgriBot',
        category: 'Academic Project',
        tags: ['Python', 'RAG', 'LLM'],
        description: 'A collaborative project for our Thesis, an agricultural chatbot for crop care and management built using RAG and Large Language Models.',
        link: { github: 'https://agri-pinoy-web.netlify.app/' },
        featured: true,
    },
    {
        id: '004',
        title: 'Thermal Computation Project',
        category: 'Academic Project',
        tags: ['HTML', 'CSS', 'Javascript'],
        description: 'A Thermal Computation Project that I did in 2nd Year College.',
        link: { github: 'https://github.com/SleepingChameleon/Web-Project' },
        featured: true,
    },
    {
        id: '005',
        title: 'ShowCase Website',
        category: 'Personal Project',
        tags: ['HTML', 'CSS', 'Javascript'],
        description: 'A Website Showcasing my Brothers Classmate different Projects and Groups',
        link: { github: 'https://github.com/SleepingChameleon/showcase-website' },
        featured: false,
    },
    {
        id: '006',
        title: 'Pokedex',
        category: 'Personal Project',
        tags: ['Flutter', 'Dart'],
        description: 'A simple Pokedex App built using Flutter and Dart.',
        link: { github: 'https://github.com/SleepingChameleon/pokedex_flutter' },
        featured: false,
    },
    {
        id: '007',
        title: 'Employee Management System',
        category: 'Academic Project',
        tags: ['React', 'ExpressJS', 'NodeJS', 'MySQL'],
        description: 'A Web Application System for managing employees.',
        link: { github: 'https://github.com/SleepingChameleon/Event-Driven-Programming' },
        featured: false,
    },
];

const filters = ['All', 'Personal Project', 'Academic Project'];

export default function Projects() {
    const [active, setActive] = useState('All');
    const [isMobile, setIsMobile] = useState(false);
    const sectionRef = useScrollReveal();

    // Fixed: using proper useEffect instead of useState side-effect
    useEffect(() => {
        const check = () => setIsMobile(window.innerWidth < 768);
        check();
        window.addEventListener('resize', check);
        return () => window.removeEventListener('resize', check);
    }, []);

    const filtered = active === 'All' ? projects : projects.filter(p => p.category === active);
    const featured = filtered.filter(p => p.featured);
    const regular = filtered.filter(p => !p.featured);

    return (
        <section id="projects" className="py-28 border-t border-white/5" ref={sectionRef}>
            <div style={{ maxWidth: '72rem', margin: '0 auto', padding: '0 1.5rem', width: '100%' }}>

                {/* Header */}
                <div className="reveal" style={{
                    display: 'flex',
                    flexDirection: isMobile ? 'column' : 'row',
                    alignItems: isMobile ? 'flex-start' : 'flex-end',
                    justifyContent: 'space-between',
                    marginBottom: '3rem',
                    gap: '1rem',
                    marginTop: '2rem'
                }}>
                    <div>
                        <p className="section-label mb-3">// selected work</p>
                        <h2 className="font-display font-bold text-4xl md:text-5xl text-white">Projects</h2>
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                        {filters.map(f => (
                            <button
                                key={f}
                                onClick={() => setActive(f)}
                                className={`font-mono text-xs tracking-widest uppercase px-4 py-2 border transition-all duration-200 cursor-pointer ${active === f
                                    ? 'border-white/40 bg-white/[0.08] text-white'
                                    : 'border-white/10 text-white/40 hover:text-white/70'
                                    }`}
                            >
                                {f}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Featured grid — 2 cols on desktop, 1 on mobile */}
                {featured.length > 0 && (
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)',
                        gap: '1rem',
                        marginBottom: '1rem',
                    }}>
                        {featured.map((project, i) => (
                            <div
                                key={project.id}
                                className={`border border-white/10 bg-white/[0.02] p-7 card-hover card-glow relative overflow-hidden group reveal reveal-delay-${Math.min(i + 1, 6)}`}
                                style={{ display: 'flex', flexDirection: 'column' }}
                            >
                                <div className="absolute top-0 right-0 w-16 h-16 border-t border-r border-white/10 transition-all group-hover:border-white/20" />

                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                                    <span className="font-mono text-xs accent-text-dim">{project.id}</span>
                                    <span className="tag-pill">{project.category}</span>
                                </div>

                                <h3 className="font-display font-bold text-2xl text-white mb-3">{project.title}</h3>
                                <p className="text-sm text-white/50 mb-5 leading-relaxed">{project.description}</p>

                                {project.highlight && (
                                    <div className="border-l-2 border-white/20 pl-3 mb-5" style={{ borderColor: 'var(--accent-glow-dim)' }}>
                                        <p className="font-mono text-xs text-white/40">{project.highlight}</p>
                                    </div>
                                )}

                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.25rem' }}>
                                    {project.tags.map(tag => <span key={tag} className="tag-pill">{tag}</span>)}
                                </div>

                                <div style={{ display: 'flex', gap: '1rem', marginTop: 'auto', paddingTop: '0.75rem', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                                    <a href={project.link.github} target="_blank" rel="noopener noreferrer" className="font-mono text-xs text-white/50 hover:text-white transition-colors flex items-center gap-2" style={{ padding: '0.25rem 0' }}>
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style={{ flexShrink: 0 }}>
                                            <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                                        </svg>
                                        GitHub <span className="link-arrow">→</span>
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Regular grid — 3 cols on desktop, 1 on mobile */}
                {regular.length > 0 && (
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)',
                        gap: '1rem',
                    }}>
                        {regular.map((project, i) => (
                            <div
                                key={project.id}
                                className={`border border-white/[0.08] bg-white/[0.015] p-5 card-hover group reveal reveal-delay-${Math.min(i + 1, 6)}`}
                                style={{ display: 'flex', flexDirection: 'column' }}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                    <span className="font-mono text-xs accent-text-dim">{project.id}</span>
                                    <span className="tag-pill">{project.category}</span>
                                </div>
                                <h3 className="font-display font-semibold text-lg text-white mb-2">{project.title}</h3>
                                <p className="text-xs text-white/45 mb-4 leading-relaxed">{project.description}</p>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '1rem' }}>
                                    {project.tags.slice(0, 3).map(tag => <span key={tag} className="tag-pill">{tag}</span>)}
                                </div>
                                <div style={{ display: 'flex', gap: '0.75rem', marginTop: 'auto', paddingTop: '0.75rem', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                                    <a href={project.link.github} target="_blank" rel="noopener noreferrer" className="font-mono text-xs text-white/50 hover:text-white transition-colors flex items-center gap-2" style={{ padding: '0.25rem 0' }}>
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" style={{ flexShrink: 0 }}>
                                            <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                                        </svg>
                                        GitHub <span className="link-arrow">→</span>
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

            </div>
        </section>
    );
}