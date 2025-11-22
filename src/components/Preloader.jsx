import { useEffect, useState } from 'react';

export default function Preloader() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    // Add preload class to html
    document.documentElement.classList.add('ss-preload');
    
    // Simulate the window load event behavior
    const timer = setTimeout(() => {
      document.documentElement.classList.remove('ss-preload');
      document.documentElement.classList.add('ss-loaded');
      document.body.classList.add('ss-show');
      
      // Hide preloader after short delay
      setTimeout(() => {
        setShow(false);
      }, 100);
    }, 300);

    return () => {
      clearTimeout(timer);
    };
  }, []);

  if (!show) return null;

  return (
    <div id="preloader">
      <div id="loader" className="dots-fade">
        <div></div>
        <div></div>
        <div></div>
      </div>
    </div>
  );
}
