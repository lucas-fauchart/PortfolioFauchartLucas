"use client";

import { Box } from "@chakra-ui/react";

import Bienvenue from "@/components/bienvenue";
import TousBoutonsCategories from "@/components/tousBoutonsCategories";
import MaPresentation from "@/components/maPresentation";
import BoutonRetourHautPage from "@/components/boutonRetourHautPage";

export default function Home() {
  const scrollPresentation = () => {
    const section = document.getElementById("maPresentation");
    section?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <Box bg={"#3D4249"}>

      <BoutonRetourHautPage/>
      
      <Bienvenue onClick={scrollPresentation}/>

      <Box marginTop={8} as="svg" viewBox="0 0 1920 154" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" id="maPresentation">
        <path d="M0 14L1920 136L1920 155L0 155Z"fill="#1F2126"/>
      </Box>

      <MaPresentation/>
    
      <Box as="svg" viewBox="0 0 1920 154" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg">
        <path d="M0 138L1920 16L1920 0L0 0Z" fill="#1F2126"/>
      </Box>

      <TousBoutonsCategories/>

      <Box  as="svg" viewBox="0 0 1920 154" width="100%" height="30" xmlns="http://www.w3.org/2000/svg" id="mesProjets">
        <path d="M0 14L1920 136L1920 155L0 155Z"fill="#1F2126"/>
      </Box>
    </Box>
  );
}
