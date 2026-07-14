export default function Footer() {
    const socials = [
        { label: 'Github', url: 'https://github.com/SleepingChameleon' },
        { label: 'LinkedIn', url: 'https://www.linkedin.com/in/rey-larombe-389b09363/' },
        { label: 'HTB', url: 'https://profile.hackthebox.com/profile/019ebadf-d358-73fc-badb-eba1d31bdfe8' },
    ];

    return (
        <footer className="border-t border-white/5">
            {/* Accent gradient line */}
            <div className="glow-line" />

            <div
                style={{ maxWidth: '72rem', margin: '0 auto', padding: '2.5rem 1.5rem', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}
                className="md:flex-row md:justify-between"
            >
                <div className="flex items-center gap-2">
                    <span className="font-mono text-xs accent-text-dim">[</span>
                    <span className="font-display font-bold text-xs tracking-widest uppercase text-white/40">R.LAROMBE</span>
                    <span className="font-mono text-xs accent-text-dim">]</span>
                </div>
                <p className="font-mono text-xs text-white/20">// designed & built by Rey Larombe — 2026</p>
                <div className="flex gap-6">
                    {socials.map(s => (
                        <a
                            href={s.url}
                            key={s.label}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-mono text-xs text-white/25 hover:text-white/60 transition-colors"
                        >
                            {s.label}
                        </a>
                    ))}
                </div>
            </div>
        </footer>
    );
}