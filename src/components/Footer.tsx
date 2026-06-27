export default function Footer() {
    return (
        <footer className="border-t border-white/5 py-10">
            <div style={{ maxWidth: '72rem', margin: '0 auto', padding: '0 1.5rem', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', paddingTop: '1rem' }}
                className="md:flex-row md:justify-between">
                <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-white/20">[</span>
                    <span className="font-display font-bold text-xs tracking-widest uppercase text-white/40">R.LAROMBE</span>
                    <span className="font-mono text-xs text-white/20">]</span>
                </div>
                <p className="font-mono text-xs text-white/20">// designed & built by Rey Larombe — 2026</p>
                <div className="flex gap-6">
                    {['Github', 'LinkedIn', 'HTB'].map(s => (
                        <a href="#" key={s} className="font-mono text-xs text-white/25 hover:text-white/60 transition-colors">{s}</a>
                    ))}
                </div>
            </div>
        </footer>
    );
}