import { useEffect, useState } from 'react';
import moon from '../assets/moon.svg';
import './components.css';

export const Hero = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute(
      'data-theme',
      isDark ? 'dark' : 'light',
    );
  }, [isDark]);

  const toggleTheme = (e: React.ChangeEvent<HTMLInputElement>) => {
    setIsDark(e.target.checked);
  };

  return (
    // <header className="w-full max-w-6xl hero flex justify-between items-center h-[200px] px-2 border fixed top-0 left-1/2 -translate-x-1/2">
    <header className="w-full max-w-6xl fixed top-0 left-1/2 -translate-x-1/2">
      <div className="hero h-[200px] px-2 flex justify-between items-center">
        <p className="font-bold text-[clamp(1.5rem,4vw,4.5rem)] ">
          Taste of Beacham
        </p>
        <div className="border-4 border-gray-100 rounded-full">
          <div className="theme-switch">
            <input
              type="checkbox"
              id="theme-toggle"
              checked={isDark}
              onChange={toggleTheme}
            />
            <label htmlFor="theme-toggle" className="toggle-label">
              <span className="sun">☀</span>
              <img src={moon} alt={''} className="moon" />
              <span className="toggle-ball"></span>
            </label>
          </div>
        </div>
      </div>
      <nav className="flex justify-evenly items-center py-2 backdrop-blur-2xl">
        <a className="slider" href="#share-sides">
          Share/sides
        </a>
        <a className="slider" href="#main-menu">
          Main
        </a>
        <a className="slider" href="#pub-classics">
          Pub classics
        </a>
      </nav>
    </header>
  );
};
