import { useState, useEffect, useMemo } from 'react';
import { useActiveSection } from '../hooks';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const links = useMemo(() => ['About', 'Skills', 'Projects', 'Experience', 'Contact'], []);
    const activeSection = useActiveSection(links);

    const scrollTo = (id: string) => {
        document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
        setMenuOpen(false);
    };

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#0a0a0a]/95 backdrop-blur-md border-b border-white/5' : 'bg-transparent'}`}>
            <div style={{ maxWidth: '72rem', margin: '0 auto', padding: '1rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div className="flex items-center gap-2">
                    <span className="font-mono text-xs accent-text-dim">[</span>
                    <span className="font-display font-bold text-sm tracking-widest uppercase text-white">R.LAROMBE</span>
                    <span className="font-mono text-xs accent-text-dim">]</span>
                </div>

                {/* Desktop nav links */}
                <div className="hidden md:flex items-center gap-8">
                    {links.map(link => (
                        <button
                            key={link}
                            onClick={() => scrollTo(link)}
                            className={`nav-link cursor-pointer bg-transparent border-none ${activeSection === link ? 'active' : ''}`}
                        >
                            {link}
                        </button>
                    ))}
                </div>

                {/* Desktop CTA */}
                <div className="hidden md:flex items-center gap-4">
                    <span className="font-mono text-xs text-white/30">// avail. for work</span>
                    <button
                        onClick={() => scrollTo('Contact')}
                        className="font-mono text-xs tracking-widest uppercase px-4 py-2 border border-white/20 text-white hover:bg-white hover:text-black transition-all duration-200 cursor-pointer"
                    >
                        Hire Me
                    </button>
                </div>

                {/* Mobile hamburger */}
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="md:hidden flex flex-col justify-center items-end gap-1.5 p-2 cursor-pointer focus:outline-none"
                    aria-label="Toggle menu"
                >
                    <span className={`block h-0.5 w-6 bg-white transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-[8px]' : ''}`} />
                    <span className={`block h-0.5 w-4 bg-white/60 transition-all duration-300 ${menuOpen ? 'opacity-0 w-0' : ''}`} />
                    <span className={`block h-0.5 w-6 bg-white transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-[8px]' : ''}`} />
                </button>
            </div>

            {/* Mobile menu dropdown */}
            <div
                className={`md:hidden absolute top-full left-0 right-0 border-t border-white/5 bg-[#0a0a0a]/95 backdrop-blur-md px-6 flex flex-col gap-4 shadow-xl overflow-hidden transition-all duration-300 ease-in-out ${menuOpen ? 'max-h-96 py-6 opacity-100' : 'max-h-0 py-0 opacity-0'}`}
            >
                {links.map(link => (
                    <button
                        key={link}
                        onClick={() => scrollTo(link)}
                        className={`nav-link text-left cursor-pointer bg-transparent border-none text-base py-1 ${activeSection === link ? 'active' : ''}`}
                    >
                        {link}
                    </button>
                ))}
                <div className="pt-4 border-t border-white/5 flex flex-col gap-4">
                    <span className="font-mono text-xs text-white/30">// avail. for work</span>
                    <button
                        onClick={() => scrollTo('Contact')}
                        className="font-mono text-xs tracking-widest uppercase px-4 py-2.5 border border-white/20 text-white hover:bg-white hover:text-black transition-all duration-200 w-full text-center cursor-pointer"
                    >
                        Hire Me
                    </button>
                </div>
            </div>
        </nav>
    );
}