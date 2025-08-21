"use client";

import { Box, Text, Wrap, WrapItem, Image, VStack } from "@chakra-ui/react";

export default function BoxCompetence({ title, logos = [], noms = [], niveaux = [], noMarginBottom = false, fullWidth = false, nomImage = []}) {

  return (
    <Box bg="#1F2126" p={10} mx={"auto"} borderRadius="xl"  w={fullWidth ? "90%" : "80%"} mb={noMarginBottom ? 0 : 14} h="100%">
      
      {title && (
        <Text color={"#FFFFFF"} fontSize={["md", "lg", "xl"]} fontWeight="bold" mb={4} pt={{ base: 6, md: 6, lg: 0 }} textAlign="center">
          {title}
        </Text>
      )}

      <Wrap justify="center" mt={12}>
        {logos.map((logo, index) => (
          <WrapItem key={index} mb={{ base: 8, md: 8, lg: 0 }}>
            <VStack align="center">

              <Box bg="#FFFFFF" borderRadius="full" boxSize={{ base: "60px", md: "80px" }} overflow="hidden" display="flex" alignItems="center" justifyContent="center" mx={6}>
                <Image src={logo} alt={nomImage[index] || ""} boxSize={{ base: "42px", md: "60px" }} objectFit="cover"/>
              </Box>

              <Text color={"#FFFFFF"} fontSize={{ base: "xs", md: "md" }} textAlign="center" maxW={{ base: "136px", md: "136px" }} mt={2}>
                {noms[index] || ""}
              </Text>

              <Text color="#E4E3E3" fontSize={{ base: "2xs", md: "xs" }} textAlign="center" maxW={{ base: "132px", md: "132px" }}>
                {niveaux[index] || ""}
              </Text>
              
            </VStack>
          </WrapItem>
        ))}
      </Wrap>
    </Box>
  );
}