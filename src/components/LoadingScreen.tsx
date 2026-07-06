import { useEffect, useState } from 'react';
import './LoadingScreen.css';

export default function LoadingScreen() {
  const [hidden, setHidden] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        const next = p + Math.random() * 22;
        return next >= 100 ? 100 : next;
      });
    }, 120);

    const timeout = setTimeout(() => setHidden(true), 1400);
    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <div className={`loading-screen ${hidden ? 'loading-screen--hidden' : ''}`} aria-hidden={hidden}>
      <div className="loading-screen__mark">
        <span>N</span>
        <span className="loading-screen__mark-accent">M</span>
      </div>
      <div className="loading-screen__bar">
        <div className="loading-screen__bar-fill" style={{ width: `${progress}%` }} />
      </div>
      <p className="loading-screen__label">loading portfolio…</p>
    </div>
  );
}
