"use client";

import { Box, Flex, Button } from "@chakra-ui/react";
import { useState, useEffect } from "react";

export default function Bouton3Choix({ nom1, nom2, nom3, onSelect }) {
  const [selection, setSelection] = useState(nom1);
  const boutons = [{ label: nom1 }, { label: nom2 }, { label: nom3 }];

  useEffect(() => {
    onSelect(selection);
  }, [selection, onSelect]);

  return (
    <Box py={8} bg={"#1F2126"}>
      <Flex direction={{ base: "column", md: "row", lg: "row" }} align="center" justify="center">
        
        {boutons.map((bouton, index) => {
          const isSelected = selection === bouton.label;

          const borderRadiusStyle =
            index === 0
              ? { borderBottomLeftRadius: { base: 0, md: 50 },
                  borderBottomRightRadius: { base: 0, md: 0 },
                  borderTopRightRadius: { base: 50, md: 0 },
                  borderTopLeftRadius: { base: 50, md: 50 }}
              : index === boutons.length - 1
              ? { borderBottomLeftRadius: { base: 50, md: 0 },
                  borderBottomRightRadius: { base: 50, md: 50 },
                  borderTopRightRadius: { base: 0, md: 50 },
                  borderTopLeftRadius: { base: 0, md: 0 } }
              : { borderRadius: 0, borderLeftWidth: {base : 2, md : 0}, borderRightWidth: {base : 2, md : 0}, borderTopWidth: {base: 0, md : 2}, borderBottomWidth: {base: 0, md : 2} };

          return (
            <Button key={bouton.label} onClick={() => setSelection(bouton.label)} _focus={{ boxShadow: "none", outline: "none" }}
              transition="background-color 0.3s ease" borderWidth={2} borderColor={"#3D4249"}  w={{ base: "60%", md: "22%", lg: "16%" }} {...borderRadiusStyle}
              bg={isSelected ? "#3D4249" : "#1F2126"} color="#FFFFFF" fontSize={18} py={{base: 6, md : 6}} px={{base: 16, md : 0}} textAlign="center">
              {bouton.label}
            </Button>
          );
        })}
      </Flex>
    </Box>
  );
}
