"use client";

import { Box, Flex, Button, useBreakpointValue } from "@chakra-ui/react";
import { useState } from "react";
import { LuArrowRight, LuArrowLeft } from "react-icons/lu";

export default function Carousel({ children }) {

  const [currentIndex, setCurrentIndex] = useState(0);
  const items = Array.isArray(children) ? children : [children];

  const isMobile = useBreakpointValue({ base: true, md: true, lg: false });

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? items.length - 1 : prevIndex - 1
    );
  };

  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === items.length - 1 ? 0 : prevIndex + 1
    );
  };

  return (
    <Flex position="relative" w="95%" maxW="1200px" mx="auto" align="center" justify="center" overflow="hidden" direction="column">
      <Box w="100%" display="flex" justifyContent="center">
        {items[currentIndex]}
      </Box>

      {isMobile ? (
        <Flex justify="center" mt={4} gap={16}>
          <Button onClick={prevSlide} bg="#1F2126" borderWidth={3} _hover={{ bg: "transparent", borderColor: "#1F2126" }} borderRadius="full" size="sm">
            <LuArrowLeft size={20} color="#FFFFFF" />
          </Button>

          <Button onClick={nextSlide} bg="#1F2126" borderWidth={3} _hover={{ bg: "transparent", borderColor: "#1F2126" }} borderRadius="full" size="sm">
            <LuArrowRight size={20} color="#FFFFFF" />
          </Button>
        </Flex>
      ) : (
        <>
          <Button onClick={prevSlide} position="absolute" left="10%" top="50%" transform="translateY(-50%)" zIndex="1" bg="#1F2126" borderWidth={3} _hover={{ bg: "transparent", borderColor: "#1F2126" }} borderRadius="full">
            <LuArrowLeft size={20} color="#FFFFFF" />
          </Button>

          <Button onClick={nextSlide} position="absolute" right="10%" top="50%" transform="translateY(-50%)" bg="#1F2126" borderWidth={3} _hover={{ bg: "transparent", borderColor: "#1F2126" }} borderRadius="full">
            <LuArrowRight size={20} color="#FFFFFF" />
          </Button>
        </>
      )}
    </Flex>
  );
}