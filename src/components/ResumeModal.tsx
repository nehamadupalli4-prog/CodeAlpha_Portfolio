import { useEffect } from 'react';
import { X, Download } from 'lucide-react';
import { useResumeModal } from '../context/ResumeModalContext';
import './ResumeModal.css';

export default function ResumeModal() {
  const { isOpen, close } = useResumeModal();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, close]);

  if (!isOpen) return null;

  return (
    <div className="resume-modal" onClick={close}>
      <div className="resume-modal__panel glass" onClick={(e) => e.stopPropagation()}>
        <div className="resume-modal__toolbar">
          <span className="resume-modal__title">Neha Madupalli — Resume</span>
          <div className="resume-modal__actions">
            <a href="/resume.pdf" download className="btn btn-primary btn-sm cursor-hover">
              <Download size={15} /> Download PDF
            </a>
            <button type="button" className="resume-modal__close cursor-hover" onClick={close} aria-label="Close preview">
              <X size={18} />
            </button>
          </div>
        </div>
        <div className="resume-modal__viewer">
          <object data="/resume.pdf" type="application/pdf" width="100%" height="100%">
            <p className="resume-modal__fallback">
              Preview isn&apos;t available in this browser.{' '}
              <a href="/resume.pdf" download>
                Download the PDF instead
              </a>
              .
            </p>
          </object>
        </div>
      </div>
    </div>
  );
}
