import { useState, useEffect } from "react";

export const useIsDesktop = () => {
  const getIsDesktop = () => window.innerWidth / window.innerHeight > 0.8 && window.innerWidth > 1024;
  const [isDesktop, setIsDesktop] = useState(getIsDesktop);

  useEffect(() => {
    const handleResize = () => setIsDesktop(getIsDesktop);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return isDesktop;
};
