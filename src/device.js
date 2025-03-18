import { useState, useEffect } from "react";

export const useIsDesktop = () => {
  const getIsDesktop = () => window.innerWidth > window.innerHeight;
  const [isDesktop, setIsDesktop] = useState(getIsDesktop);

  useEffect(() => {
    const handleResize = () => setIsDesktop(getIsDesktop);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return isDesktop;
};
