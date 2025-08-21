"use client";

import { Box, Flex, Text } from "@chakra-ui/react";

export default function BoxPresentationBis({ icon: Icon, texte }) {
    return (
        <Box borderRadius={15} bg={"#3D4249"} borderWidth={8} borderStyle={"solid"} borderColor={"#3D4249"} marginBottom={{base : 6, md : 16}} mx={[12, 24, 48]} >
            
            <Flex direction={{ base: "column", md: "row" }} align="center" justify="center">
                
                <Text color={"#FFFFFF"} fontSize={["sm", "md", "lg"]} px={8} py={{base: 4, sm: 4}} textAlign={"justify"}  order={{ base: 1, md: 0 }}>
                    {texte}
                </Text>
                
                <Flex borderLeftRadius={{base : 12, sm : 0}} borderRadius={{base : 12, sm : 12}} bg={"#1F2126"}  order={{ base: 0, md: 1 }}>
                    <Icon color={"#FFFFFF"} size={70} style={{ margin: 35 }} />
                </Flex> 
            </Flex>
        </Box>
    );
}