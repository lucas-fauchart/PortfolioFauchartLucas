"use client";

import { Box, Flex, Text, Image as ImageBis} from "@chakra-ui/react";
import Carrousel from "@/components/carousel"
import ElementCertification from "@/components/elementCertification";
import { useEffect } from "react";

export default function Certification({ nom, description, imageCertification, images = []}) {

    useEffect(() => {
        images.forEach(src => { const img = new Image(); img.src = src; });
    }, [images]);

    return (
        <Box borderRadius={15} bg={"#3D4249"} borderWidth={8} borderStyle={"solid"} borderColor={"#3D4249"} marginBottom={{base : 6, md : 16}} w={"100%"} mx={"auto"} >
            
            <Flex borderRadius={20} bg={"#1F2126"} direction={{ base: "column", md: "row", lg: "row" }} justify="space-between" align={{ base: "center", md: "center" }}  mb={6} mx="auto" w={{ base: "85%", md: "80%", lg: "75%" }}>
                <Flex direction="column" flex="1" px={{base : 8, md : 8, lg: 12}} py={8}>
                    <Flex justify={{ base: "center", md: "flex-start" }}>
                        <Text color={"#FFFFFF"} fontWeight="semibold" fontSize={["md", "lg"]} mb={2} textAlign={{ base: "center", md: "left" }}>
                            {nom}
                        </Text>
                    </Flex>

                    <Text fontSize={["xs", "sm", "md"]} textAlign={"left"} color="gray.400" mt={{ base: 1, md: 0 }}>
                        {description}
                    </Text>
                </Flex>

                <Flex justify={{ base: "center", md: "center", lg:"flex-end" }}>
                  <ImageBis src={imageCertification} borderBottomLeftRadius={{base: 12, md: 0, lg: 0}} borderTopLeftRadius={{base: 0, md: 0, lg: 0}} borderBottomRightRadius={{base: 12, md: 12, lg: 12}} borderTopRightRadius={{base: 0, md: 12, lg: 12}} maxW={{ base: "100%",  md: "160px", lg: "180px" }} w="100%" h="auto"/>
                </Flex>
            </Flex>

            {images.length > 1 ? (
                <Carrousel>
                    {images.map((image, index) => (<ElementCertification key={index} image={image} />))}
                </Carrousel>
                ) 
                : images.length === 1 ? ( 
                    <ElementCertification image={images[0]} /> 
                ) 
                : null
            }
        </Box>
    );
}