import { useEffect, useState } from "react";

export function useLandscape() {
  const [shouldShowPrompt, setShouldShowPrompt] = useState(false);

  useEffect(() => {
    const check = () => {
      const isMobile = window.innerWidth <= 1024 || "ontouchstart" in window;
      const isPortrait = window.innerHeight > window.innerWidth;
      setShouldShowPrompt(isMobile && isPortrait);
    };

    check();
    window.addEventListener("resize", check);
    window.addEventListener("orientationchange", check);

    return () => {
      window.removeEventListener("resize", check);
      window.removeEventListener("orientationchange", check);
    };
  }, []);

  return { shouldShowPrompt, isPortraitMobile: shouldShowPrompt };
}
