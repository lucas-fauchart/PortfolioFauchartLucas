"use client";

import {Box, Flex, Text, Image, IconButton, Link} from "@chakra-ui/react";
import { LuDownload, LuArrowRight, LuGithub, LuGlobe, LuFileText } from "react-icons/lu";

export default function ElementPresentation({ texte, nom, date, image, projetTelecharge, lienGitHub, lienSiteInternet, pdfTelecharge, nomImage}) {
  return (
    <Box borderRadius={20} bg={"#1F2126"} borderWidth={8} borderStyle={"solid"} borderColor={"#3D4249"} marginBottom={12} mx={[4, 12, 24, 48]}>
      <Flex direction={{ base: "column", md: "column", lg: "row" }} align="center">

        <Flex direction="column" flex="1" px={12} py={{base : 6, md : 6, lg: 2}}>

          <Flex direction={{ base: "column", md: "column", lg: "row" }} justify="space-between" align={{ base: "center", md: "center" }} textAlign={{ base: "center", md: "left" }} mb={6}>
            <Text color={"#FFFFFF"} fontWeight="semibold" fontSize={["md", "lg"]}>
              {nom}
            </Text>
            <Text fontSize={["sm", "md"]} color="gray.400" mt={{ base: 1, md: 0 }}>
              {date}
            </Text>
          </Flex>

          <Text color={"#FFFFFF"} fontSize={["xs", "sm", "md"]} fontWeight="normal" textAlign="justify" dangerouslySetInnerHTML={{ __html: texte }}/>

          <Flex justify={{ base: "center", md: "center", lg:"flex-end" }} align="center" gap={2} mt={8} bflexWrap="wrap">

            {pdfTelecharge && (
              <IconButton as={Link} href={pdfTelecharge} download isExternal color={"#FFFFFF"} bg={"#3D4249"} w={"0%"} size={"sm"} borderRadius="full" py={6} px={6} borderWidth={3} _hover={{ bg: "transparent", color: "#FFFFFF", borderWidth: 3, borderStyle: "solid", borderColor: "#FFFFFF", transition: "0.3s",}}> <LuFileText size={20} color="#FFFFFF" /> </IconButton>
            )}

            {projetTelecharge && (
              <IconButton as={Link} href={projetTelecharge} download isExternal color={"#FFFFFF"} bg={"#3D4249"} w={"0%"} size={"sm"}borderRadius="full" py={6} px={6} borderWidth={3} _hover={{ bg: "transparent", color: "#FFFFFF", borderWidth : 3, borderStyle: "solid", borderColor: "#FFFFFF", transition: "0.3s" }}><LuDownload size={20} color="#FFFFFF"/></IconButton>
            )}

            {lienGitHub && (
              <IconButton href={lienGitHub} isExternal as={Link} color={"#FFFFFF"} bg={"#3D4249"} w={"0%"} size={"sm"}borderRadius="full" py={6} px={6} borderWidth={3} _hover={{ bg: "transparent", color: "#FFFFFF", borderWidth : 3, borderStyle: "solid", borderColor: "#FFFFFF", transition: "0.3s" }}><LuGithub size={20} color="#FFFFFF"/></IconButton>
            )}

            {lienSiteInternet && (
              <IconButton href={lienSiteInternet} isExternal as={Link} color={"#FFFFFF"} bg={"#3D4249"} w={"0%"} size={"sm"}borderRadius="full" py={6} px={6} borderWidth={3} _hover={{ bg: "transparent", color: "#FFFFFF", borderWidth : 3, borderStyle: "solid", borderColor: "#FFFFFF", transition: "0.3s" }}><LuGlobe size={20} color="#FFFFFF"/></IconButton>
            )}

            {/*
              <Button color={"#FFFFFF"} bg={"#3D4249"} borderRadius="full" size={"md"} py={6} px={10} borderWidth={3}
              _hover={{ bg: "transparent", color: "#FFFFFF", borderWidth: 3, borderStyle: "solid", borderColor: "#FFFFFF", transition: "0.3s",}}>
                En savoir plus <LuArrowRight size={20} color="#FFFFFF"/>
              </Button>
            */}

          </Flex>
        </Flex>

        <Flex justify="flex-start">
          <Image alt={nomImage} mb={{base :0, md: 0, lg:0}} src={image} borderBottomLeftRadius={{base: 12, md: 12, lg: 0}} 
            borderTopLeftRadius={{base: 0, md: 12, lg: 0}} borderBottomRightRadius={{base: 12, md: 12, lg: 12}} 
            borderTopRightRadius={{base: 0, md: 12, lg: 12}} order={{ base: 0, md: 1 }} 
            maxW={{ base: "100%",  md: "500px", lg: "400px" }} w={{base: "100%", md: "100%", lg: "100%"}} h="auto" 
            objectFit="cover"/>
        </Flex>
        
      </Flex>
    </Box>
  );
}