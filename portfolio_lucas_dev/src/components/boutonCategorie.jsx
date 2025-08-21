"use client";

import { useState } from "react";
import { Box, Flex, Text } from "@chakra-ui/react";
import { LuArrowRight} from "react-icons/lu";
import { useRouter } from "next/navigation";

export default function BoutonCategorie({nom, icon: Icon, description, lienPage}) {
    const [estSurvole, setEstSurvole] = useState(false); 
    const router = useRouter();

    const cliqueBouton = () => {
      router.push(lienPage);
    };

    return (
        <Box borderRadius={50} borderWidth={3} borderStyle={"solid"} py={{base: 0, md: 6}} px={{base: 2, md: 10}} marginBottom={6} mx={{ base: 4, sm: 8, md: 12, lg: 20, xl: 80 }} borderColor={estSurvole ? "#1F2126" : "#3D4249"} bg={estSurvole ? "#3D4249" : "#1F2126"} onMouseEnter={() => setEstSurvole(true)} onMouseLeave={() => setEstSurvole(false)} transition="all 0.3s ease" cursor="pointer" onClick={cliqueBouton}> 
            <Flex direction={{ base: "column", md: "row" }} justify="center" align="center">
                <Flex direction="column" flex="1" px={8} py={2}>
                    <Flex direction={{ base: "column", md: "row" }} justify="space-between" align={{ base: "center", md: "center" }} mb={2}>

                        <Flex direction="column" marginLeft={{ base: 0, md: 4 }} textAlign={{ base: "center", md: "left" }}>
                            <Text color={"#FFFFFF"} fontWeight="bold" fontSize={["xl", "2xl", "3xl"]}>
                                {nom}
                            </Text>
                            
                            <Text fontSize={["xs", "sm", "md"]} color="#FFFFFF">
                                {description}
                            </Text>
                        </Flex>

                        <Box fontSize={["40px", "50px", "60px"]} mt={{ base: 4, md: 0 }}>
                            {estSurvole ? <LuArrowRight color="#FFFFFF"/> : <Icon color="#FFFFFF"/>}
                        </Box>

                    </Flex>     
                </Flex> 
            </Flex>
        </Box>
    );
};
