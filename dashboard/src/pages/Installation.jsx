import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';

const Installation = () => {
    const [copied, setCopied] = useState(false);

    const embedCode = `<script src="https://cdn.ai-search-widget.com/v1/loader.js" 
  data-widget-id="WIDGET_8823_XK"
  defer>
</script>`;

    const handleCopy = () => {
        navigator.clipboard.writeText(embedCode);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div style={{ maxWidth: '800px' }}>
            <div style={{ marginBottom: '2rem' }}>
                <h1>DEPLOYMENT PROTOCOLS</h1>
                <p style={{ color: 'var(--text-muted)' }}>INTEGRATION SEQUENCE</p>
            </div>

            <div style={{ background: 'var(--bg-card)', padding: '2rem', border: 'var(--border-retro)' }}>
                <p style={{ marginBottom: '1rem', lineHeight: '1.6' }}>
                    To activate the AI Search Module, inject the following code sequence into your target HTML document, preferably within the <code style={{ color: 'var(--neon-pink)' }}>&lt;head&gt;</code> or just before the closing <code style={{ color: 'var(--neon-pink)' }}>&lt;/body&gt;</code> tag.
                </p>

                <div style={{
                    background: 'var(--space-black)',
                    padding: '1.5rem',
                    border: '1px solid var(--border)',
                    position: 'relative',
                    borderRadius: '4px',
                    fontFamily: 'var(--font-mono)',
                    color: 'var(--neon-green)'
                }}>
                    <pre style={{ margin: 0, whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}>
                        {embedCode}
                    </pre>

                    <button
                        onClick={handleCopy}
                        style={{
                            position: 'absolute',
                            top: '1rem',
                            right: '1rem',
                            border: '1px solid var(--border)',
                            background: 'rgba(255,255,255,0.1)',
                            color: '#fff',
                            fontSize: '0.8rem'
                        }}
                    >
                        {copied ? <Check size={16} /> : <Copy size={16} />}
                        {copied ? ' COPIED' : ' COPY'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Installation;
