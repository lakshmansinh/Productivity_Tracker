import { X } from 'lucide-react';
import { useEffect } from 'react';

export function Modal({ title, children, onClose }) {
    // Close on escape key
    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [onClose]);

    return (
        <div
            className="modal-wrapper"
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                background: 'rgba(15, 23, 42, 0.6)',
                backdropFilter: 'blur(4px)',
                zIndex: 1000,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '1rem'
            }}
            onClick={onClose}
        >
            <div
                className="modal-content glass-panel"
                onClick={e => e.stopPropagation()} // Prevent closing when clicking content
            >
                <div style={{
                    padding: '1.5rem',
                    borderBottom: '1px solid rgba(255,255,255,0.05)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    position: 'sticky',
                    top: 0,
                    background: 'inherit',
                    backdropFilter: 'inherit',
                    zIndex: 10
                }}>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>{title}</h3>
                    <button
                        onClick={onClose}
                        style={{
                            padding: '0.5rem',
                            borderRadius: '0.5rem',
                            color: 'var(--text-secondary)',
                            transition: 'all 0.2s'
                        }}
                        onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = 'var(--text-primary)'; }}
                        onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-secondary)'; }}
                    >
                        <X size={20} />
                    </button>
                </div>

                <div style={{ padding: '1.5rem' }}>
                    {children}
                </div>
            </div>

            <style>{`
                @keyframes modalSlideUp {
                    from { opacity: 0; transform: translateY(20px) scale(0.96); }
                    to { opacity: 1; transform: translateY(0) scale(1); }
                }
                @keyframes sheetSlideUp {
                    from { transform: translateY(100%); }
                    to { transform: translateY(0); }
                }
                
                .modal-content {
                    width: 100%;
                    max-width: 500px;
                    max-height: 90vh;
                    overflow-y: auto;
                    border: 1px solid rgba(255,255,255,0.1);
                    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
                    animation: modalSlideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1);
                    border-radius: 1rem;
                    background: var(--bg-card); /* Ensure solid background for readability */
                    backdrop-filter: blur(16px);
                }

                @media (max-width: 768px) {
                    .modal-wrapper {
                        align-items: flex-end !important; /* Bottom align */
                        padding: 0 !important;
                    }
                    .modal-content {
                        max-width: 100%;
                        border-radius: 1.5rem 1.5rem 0 0; /* Sheet look */
                        border-bottom: none;
                        max-height: 85vh; /* slightly less than full height */
                        animation: sheetSlideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1);
                    }
                }
            `}</style>
        </div>
    );
}
