import { useEffect, useState } from 'react';

const SplashScreen = () => {
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFadeOut(true);
    }, 1700);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={`fixed inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600 animate-gradient transition-opacity duration-500 ${
        fadeOut ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center space-y-6 animate-pulse-slow">
        <img
          src="https://img.freepik.com/vetores-premium/design-de-logotipo-de-saude-moderna-com-cruz-medica-e-saude_375081-2244.jpg"
          alt="TechnoSUS Logo"
          className="w-24 h-24 md:w-32 md:h-32 drop-shadow-2xl rounded-2xl"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
            const fallback = document.createElement('div');
            fallback.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" class="w-24 h-24 md:w-32 md:h-32 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M19 3H5c-1.1 0-1.99.9-1.99 2L3 19c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-1 11h-4v4h-4v-4H6v-4h4V6h4v4h4v4z"/></svg>';
            e.currentTarget.parentNode?.appendChild(fallback.firstChild!);
          }}
        />
        <h1 className="text-5xl md:text-7xl font-bold text-white tracking-wider drop-shadow-lg">
          TECHNOSUS
        </h1>
        <p className="text-lg md:text-xl text-white/90 font-light tracking-wide px-4 text-center">
          Inovação para a Saúde Pública Brasileira
        </p>
      </div>
    </div>
  );
};

export default SplashScreen;
