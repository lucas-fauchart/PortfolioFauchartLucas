"use client";

import { Image, Box, Flex, Text, Button } from "@chakra-ui/react";
import { LuArrowRight } from "react-icons/lu";
import { BandeauNouveauPortfolio } from "./ui/bandeauNouveauPortfolio";

export default function Bienvenue({onClick}) {
    return (
        <Box>
            <Flex direction="column" align="center" justify="center" textAlign="center" minH="100vh" paddingTop={{base: 6, md: 24}} bgAttachment={{ base: "scroll", md: "fixed" }} bgImage="url('/images/imageCode.webp')" bgSize="cover">
             <BandeauNouveauPortfolio/>
                <Image src="/images/photo_de_lucas_2.jpg" boxSize={["120px", "150px", "190px"]} borderRadius="full" alt="Photo de Lucas FAUCHART - Développeur d'application web/mobile." border="3px solid #FFFFFF" />
    
                <Text color={"#FFFFFF"} fontSize={{base: "xl", md: "4xl"}} fontWeight="bold" paddingTop={6} paddingBottom={20}>
                    Hello, bienvenue sur mon portfolio !
                </Text>
        
                <Button onClick={onClick} bg="#FFFFFF" borderWidth={3} borderStyle={"solid"} borderColor={"#FFFFFF"} color="#111532" py={6} px={8} borderRadius="full" fontSize={["md", "lg", "xl"]} _hover={{ bg: "transparent", color: "#FFFFFF", borderWidth : 3, borderStyle: "solid", borderColor: "#FFFFFF", transition: "0.3s" }} >
                    Me découvrir <LuArrowRight style={{ marginLeft: 10 }} />
                </Button>
            </Flex>
        </Box>
    );
}