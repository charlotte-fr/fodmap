import { useEffect } from 'react';

export function Modal({ isOpen, onClose, title, subtitle, children }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-sheet" onClick={e => e.stopPropagation()}>
        <div className="modal-sheet__handle" />
        {title && <h2 className="modal-sheet__title">{title}</h2>}
        {subtitle && <p className="modal-sheet__sub">{subtitle}</p>}
        {children}
      </div>
    </div>
  );
}
