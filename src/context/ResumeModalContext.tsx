import { createContext, useContext, useState, type ReactNode } from 'react';

interface ResumeModalContextValue {
  isOpen: boolean;
  open: () => void;
  close: () => void;
  downloadAndPreview: () => void;
}

const ResumeModalContext = createContext<ResumeModalContextValue | undefined>(undefined);

export function ResumeModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const downloadAndPreview = () => {
    const link = document.createElement('a');
    link.href = '/resume.pdf';
    link.download = 'Neha_Madupalli_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setIsOpen(true);
  };

  return (
    <ResumeModalContext.Provider
      value={{ isOpen, open: () => setIsOpen(true), close: () => setIsOpen(false), downloadAndPreview }}
    >
      {children}
    </ResumeModalContext.Provider>
  );
}

export function useResumeModal() {
  const ctx = useContext(ResumeModalContext);
  if (!ctx) throw new Error('useResumeModal must be used within ResumeModalProvider');
  return ctx;
}
