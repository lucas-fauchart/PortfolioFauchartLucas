"use client";

import { useEffect, useState } from "react";
import { Button } from "@chakra-ui/react";
import { LuArrowUp } from "react-icons/lu";

export default function BoutonRetourHautPage() {
    
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <Button onClick={scrollToTop} aria-label="Remonter" position="fixed" bottom="6" right="6" zIndex="999" color="white" 
    bg="transparent" borderRadius="full" size="lg" borderStartWidth={"solid"} borderWidth={3} borderColor={"#FFFFFF"} 
    display={isVisible ? "flex" : "none"} _hover={{ bg: "transparent", borderColor: "#FFFFFF", transition: "0.3s" }}>
        <LuArrowUp size={20} color="#FFFFFF" />
    </Button>
  );
}
