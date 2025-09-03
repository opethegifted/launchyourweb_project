import { useEffect, useState } from 'react';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisible = () => setVisible(window.scrollY > 300);
    window.addEventListener('scroll', toggleVisible);
    return () => window.removeEventListener('scroll', toggleVisible);
  }, []);

  const scrollToTop = () => window.scrollTo({top:0, behavior:'smooth'});

  return (
    <button
      id="back-to-top"
      style={{ display: visible ? 'block' : 'none' }}
      onClick={scrollToTop}
    >↑</button>
  );
}
