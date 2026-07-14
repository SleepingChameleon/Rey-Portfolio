import { useState, useEffect } from "react";
import { useScrollReveal } from "../hooks";

export default function Contact() {
    const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
    const [sent, setSent] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const sectionRef = useScrollReveal();

    useEffect(() => {
        const check = () => setIsMobile(window.innerWidth < 768);
        check();
        window.addEventListener('resize', check);
        return () => window.removeEventListener('resize', check);
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setForm(f => ({ ...f, [e.target.name]: e.target.value }));
    };

    const handleSubmit = (e: React.MouseEvent) => {
        e.preventDefault();

        // Build mailto link as fallback
        const subjectMap: Record<string, string> = {
            backend: 'Backend Development Inquiry',
            security: 'Security Assessment Inquiry',
            consulting: 'Technical Consulting Inquiry',
            other: 'General Inquiry',
        };
        const subject = subjectMap[form.subject] || 'Portfolio Contact';
        const body = `Hi Rey,\n\nName: ${form.name}\nEmail: ${form.email}\n\n${form.message}`;
        const mailto = `mailto:rlarombe10@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        window.open(mailto, '_blank');

        setSent(true);
        setTimeout(() => setSent(false), 3000);
        setForm({ name: '', email: '', subject: '', message: '' });
    };

    const socials = [
        { label: 'Github', handle: '@sleepingchameleon', url: 'https://github.com/SleepingChameleon' },
        { label: 'LinkedIn', handle: '/in/reylarombe', url: 'https://www.linkedin.com/in/rey-larombe-389b09363/' },
        { label: 'HackTheBox', handle: '@sTheOneWhoSleeps', url: 'https://profile.hackthebox.com/profile/019ebadf-d358-73fc-badb-eba1d31bdfe8' },
        { label: 'TryHackMe', handle: '@rlarombe10', url: 'https://tryhackme.com/p/rlarombe10' },
    ];

    return (
        <section className="py-28 border-t border-white/5" id="contact" ref={sectionRef}>
            <div style={{ maxWidth: '72rem', margin: '0 auto', padding: '0 1.5rem', width: '100%', paddingTop: '1rem', paddingBottom: '2rem' }}>

                {/* Header */}
                <div className="text-center mb-16 reveal">
                    <p className="section-label mb-3">// reach out</p>
                    <h2 className="font-display font-bold text-4xl md:text-5xl text-white">Let's Work Together</h2>
                </div>

                {/* 2-col layout: info left, form right */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: isMobile ? '1fr' : '2fr 3fr',
                    gap: '3rem',
                    alignItems: 'start',
                    paddingTop: '2rem'
                }}>

                    {/* LEFT — contact info */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                        <div className="reveal reveal-delay-1">
                            <p className="font-mono text-xs accent-text-dim mb-2">// email</p>
                            <a href="mailto:rlarombe10@gmail.com" className="font-body text-white hover:text-white/70 transition-colors">
                                rlarombe10@gmail.com
                            </a>
                        </div>

                        <div className="reveal reveal-delay-2">
                            <p className="font-mono text-xs accent-text-dim mb-2">// location</p>
                            <p className="text-white/60">Davao City, Philippines</p>
                            <p className="font-mono text-xs text-white/30 mt-1">Remote-friendly worldwide</p>
                        </div>

                        <div className="reveal reveal-delay-3">
                            <p className="font-mono text-xs accent-text-dim mb-4">// find me on</p>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                {socials.map(s => (
                                    <a
                                        key={s.label}
                                        href={s.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-between group border border-white/[0.08] px-4 py-3 hover:border-white/20 transition-colors"
                                    >
                                        <span className="font-mono text-xs text-white/40 group-hover:text-white/70 transition-colors">{s.label}</span>
                                        <span className="font-mono text-xs text-white/25 group-hover:text-white/50 transition-colors">{s.handle} <span className="link-arrow">→</span></span>
                                    </a>
                                ))}
                            </div>
                        </div>

                        <div className="border border-white/[0.08] bg-white/[0.02] p-5 reveal reveal-delay-4">
                            <div className="flex items-center gap-2 mb-2">
                                <div className="w-1.5 h-1.5 rounded-full accent-dot animate-pulse" />
                                <span className="font-mono text-xs text-white/60">Available for freelance</span>
                            </div>
                            <p className="font-mono text-xs text-white/30">Response time: &lt; 24 hrs</p>
                        </div>
                    </div>

                    {/* RIGHT — contact form */}
                    <div className="border border-white/10 bg-white/[0.02] p-7 reveal reveal-delay-2">
                        <p className="section-label mb-6">// send message</p>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

                            {/* Name + Email row */}
                            <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '1rem' }}>
                                <div>
                                    <label className="font-mono text-xs text-white/30 mb-1.5 block">Name</label>
                                    <input
                                        name="name" value={form.name} onChange={handleChange}
                                        placeholder="John Doe"
                                        className="w-full bg-transparent border border-white/[0.12] px-3 py-2.5 font-mono text-sm text-white placeholder:text-white/20 focus:outline-none transition-colors"
                                    />
                                </div>
                                <div>
                                    <label className="font-mono text-xs text-white/30 mb-1.5 block">Email</label>
                                    <input
                                        name="email" value={form.email} onChange={handleChange}
                                        placeholder="john@company.com"
                                        className="w-full bg-transparent border border-white/[0.12] px-3 py-2.5 font-mono text-sm text-white placeholder:text-white/20 focus:outline-none transition-colors"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="font-mono text-xs text-white/30 mb-1.5 block">Subject</label>
                                <select
                                    name="subject" value={form.subject} onChange={handleChange}
                                    className="w-full bg-[#0a0a0a] border border-white/[0.12] px-3 py-2.5 font-mono text-sm text-white focus:outline-none transition-colors appearance-none"
                                >
                                    <option value="">Select a topic...</option>
                                    <option value="backend">BackEnd Development</option>
                                    <option value="security">Security Assessment</option>
                                    <option value="consulting">Technical Consulting</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>

                            <div>
                                <label className="font-mono text-xs text-white/30 mb-1.5 block">Message</label>
                                <textarea
                                    name="message" value={form.message} onChange={handleChange}
                                    rows={5} placeholder="Tell me about your project..."
                                    className="w-full bg-transparent border border-white/[0.12] px-3 py-2.5 font-mono text-sm text-white placeholder:text-white/20 focus:outline-none resize-none transition-colors"
                                />
                            </div>

                            <button
                                onClick={handleSubmit}
                                className={`w-full font-mono text-xs tracking-widest uppercase py-3.5 transition-all duration-200 ${sent
                                    ? 'bg-white/20 text-white/60 cursor-default'
                                    : 'bg-white text-black hover:bg-white/90 cursor-pointer'
                                    }`}
                            >
                                {sent ? '// message sent ✓' : 'Send Message →'}
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}