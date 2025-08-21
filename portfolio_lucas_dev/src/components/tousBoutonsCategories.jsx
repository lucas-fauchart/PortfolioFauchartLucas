"use client";

import { Box, Text, Flex } from "@chakra-ui/react";
import { LuBadgeCheck, LuFolderCode, LuBriefcase, LuBookOpenCheck, LuCode } from "react-icons/lu";

import BoutonCategorie from "./boutonCategorie";

export default function TousBoutonsCategories() {
    return (
        <Box  bg="#3D4249">
            <Flex  direction="column" minH={{ base: "100vh", md: "100vh" }} justify="center" >

                <Text color={"#FFFFFF"} textAlign="center" fontSize={{base: "2xl", md: "4xl"}} mx={{base : 10, md : 0}} fontWeight="bold" paddingTop={2} paddingBottom={{ base: 10, md: 16 }}>
                    CE QUE VOUS RETROUVEZ SUR MON PORTFOLIO
                </Text>

                <BoutonCategorie nom={"PROJETS"} description={<><b><u>Mes projets effectués</u></b> durant mon <b><u>BTS SIO</u></b> et mes <b><u>projets personnels</u></b>.</>} icon={LuFolderCode} lienPage={"/mesProjets"}/>
                
                <BoutonCategorie nom={"STAGES"} description={<>Mes <b><u>stages effectués</u></b> durant mon <b><u>BTS SIO</u></b>.</>} icon={LuBriefcase} lienPage={"/mesStages"}/>
                
                <BoutonCategorie nom={"VEILLES TECHNOLOGIQUES"} description={<>Mes <b><u>veilles technologiques</u></b> sont sur <b><u>les frameworks</u></b>.</>} icon={LuBookOpenCheck} lienPage={"/mesVeillesTechnologiques"}/>

                <BoutonCategorie nom={"COMPETENCES"} description={<>Mes <b><u>compétences acquises</u></b> durant mon parcours en <b><u>BTS SIO et personnellement</u></b> .</>} icon={LuCode} lienPage={"/mesCompetences"}/>
                
                <BoutonCategorie nom={"CERTIFICATIONS"} description={<>Mes <b><u>certifications obtenues</u></b>.</>} icon={LuBadgeCheck} lienPage={"/mesCertifications"}/>
            </Flex>
        </Box>
    );
};