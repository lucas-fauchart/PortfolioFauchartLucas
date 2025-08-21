"use client";

import { useEffect, useState } from "react";
import { Text, Box, Flex, Link, IconButton, VStack, Image } from "@chakra-ui/react";
import { LuMenu, LuX } from "react-icons/lu";
import NextLink from "next/link";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOuvert, setMenuOuvert] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const liens = [
    { label: "Accueil", href: "/" },
    { label: "Projets", href: "/mesProjets" },
    { label: "Stages", href: "/mesStages" },
    { label: "Veilles technologiques", href: "/mesVeillesTechnologiques" },
    { label: "Compétences", href: "/mesCompetences" },
    { label: "Certifications", href: "/mesCertifications" },
  ];

  return (
    <Box position="fixed" top="0" left="0" right="0" bg="#1F2126" px={6} py={isScrolled ? 3 : 4} color="white" zIndex="100" transition="all 0.3s ease" boxShadow={isScrolled ? "md" : "none"}>
      <Flex justify="space-between" align="center">
        <Flex align="center" gap={3}>
          <Image src="/images/lf.png" alt="Logo LF pour Lucas FAUCHART" boxSize={isScrolled ? "30px" : "40px"} transition="all 0.3s ease" />

          <Text color={"#FFFFFF"} fontWeight="bold" fontSize={isScrolled ? 16 : 20} transition="all 0.3s ease">
            FAUCHART Lucas
          </Text>
        </Flex>

        <Flex gap={5} fontWeight="bold" display={{ base: "none", lg: "flex" }}>
          {liens.map((lien) => (
            <Link key={lien.href} fontSize={isScrolled ? 14 : 16} transition="all 0.3s ease" borderRadius={30} _hover={{ bg: "white", color: "#111532", transform: "scale(1.1)", transition: "all 0.5s ease-in-out",}} px={5} py={2} as={NextLink} href={lien.href}>
              {lien.label}
            </Link>
          ))}
        </Flex>

        <IconButton bg="transparent" display={{ base: "block", lg: "none" }} onClick={() => setMenuOuvert(!menuOuvert)}> 
          <Box transition="transform 0.3s ease, opacity 0.3s ease" transform={menuOuvert ? "rotate(180deg)" : "rotate(0deg)"} opacity={1} transformOrigin="center" display="flex" alignItems="center" justifyContent="center" ml={menuOuvert ? 0.25 : 0}>
            {menuOuvert ? <LuX color="#FFFFFF" /> : <LuMenu color="#FFFFFF" />} 
          </Box> 
        </IconButton>
      </Flex>

      {menuOuvert && (
         <VStack spacing={3} mt={4} display={{ base: "flex", lg: "none" }}>
          {liens.map((lien) => (
            <Link key={lien.href} as={NextLink} href={lien.href} fontSize="md" color="#FFFFFF" 
            _hover={{ textDecoration: "underline", }} _focus={{ boxShadow: "none", outline: "none" }} 
            onClick={() => setMenuOuvert(false)} borderTopStyle={"solid"} borderTopWidth={1} borderTopColor={"#CCCCCC"} 
            display="block" width="100%" textAlign="center" paddingTop={2}>
              {lien.label}
            </Link>
          ))}
        </VStack>
      )}
    </Box>
  );
}