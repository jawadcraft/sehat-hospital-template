import { useEffect, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { useFocusTrap, useLockBodyScroll } from '../../hooks/useFocusTrap';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  className?: string;
  hideTitle?: boolean;
  labelId?: string;
  variant?: 'default' | 'sheet';
}

export function Modal({
  open,
  onClose,
  title,
  children,
  className = '',
  hideTitle = false,
  labelId = 'modal-title',
  variant = 'default',
}: ModalProps) {
  const dialogRef = useFocusTrap<HTMLDivElement>(open, onClose);
  useLockBodyScroll(open);

  useEffect(() => {
    if (!open) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    open ? (
      <div className={`modal${variant === 'sheet' ? ' modal--sheet' : ''}`}>
        <div className="modal__backdrop" onClick={onClose} aria-hidden="true" />
        <div
          ref={dialogRef}
          className={`modal__dialog ${className}`.trim()}
          role="dialog"
          aria-modal="true"
          aria-labelledby={hideTitle ? undefined : labelId}
          aria-label={hideTitle ? title : undefined}
          tabIndex={-1}
        >
          <div className="modal__header">
            {hideTitle ? (
              <span className="modal__eyebrow">{title}</span>
            ) : (
              <h2 id={labelId} className="modal__title">
                {title}
              </h2>
            )}
            <button type="button" className="icon-button" onClick={onClose} aria-label="Close dialog">
              <X size={20} aria-hidden="true" />
            </button>
          </div>
          <div className="modal__body">{children}</div>
        </div>
      </div>
    ) : null,
    document.body,
  );
}
