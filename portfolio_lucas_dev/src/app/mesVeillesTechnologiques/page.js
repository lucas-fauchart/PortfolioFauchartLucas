"use client";

import { Box, Text } from "@chakra-ui/react"

import ElementPresentation from "@/components/elementPresentation";
import BoutonRetourHautPage from "@/components/boutonRetourHautPage";
import { veillesTechnologiquesData } from "@/data/veillesTechnologiquesData";

export const metadata = {
  title: "Mes veilles technologiques – FAUCHART Lucas",
  description:
    "Retrouvez mes veilles technologiques sur les dernières tendances des frameworks.",
};

export default function MesVeillesTechnologiques() {

  const veillesTechnologiqueAffichees = Object.keys(veillesTechnologiquesData);

  return (
    <Box alignItems="center" bg={"#3D4249"} >

        <BoutonRetourHautPage/>
        
        <Text bg={"#1F2126"} textAlign="center" fontSize={["2xl", "3xl", "4xl"]} fontWeight="bold" paddingTop={32} paddingBottom={2}>
            MES VEILLES TECHNOLOGIQUES
        </Text>

        <Box marginBottom={{base: 0, md: 0, lg: 4}} as="svg" viewBox="0 0 1920 154" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" transform="scaleX(-1)">
            <path d="M0 138L1920 16L1920 0L0 0Z" fill="#1F2126"/>
        </Box>

        <Box>
            {veillesTechnologiqueAffichees.map((key) => {
                const { nom, description, date, imageVeilleTechnologique, veilleTechnologiqueTelecharge, nomImage } = veillesTechnologiquesData[key];

                return (
                    <ElementPresentation key={key} texte={description} nom={nom} date={date} image={imageVeilleTechnologique} pdfTelecharge={veilleTechnologiqueTelecharge} nomImage={nomImage}/>
                );
            })}
        </Box>

        <Box marginTop={{base: 0, md: 0, lg: -8}}  as="svg" viewBox="0 0 1920 154" width="100%" height="30" xmlns="http://www.w3.org/2000/svg" id="mesProjets">
            <path d="M0 14L1920 136L1920 155L0 155Z"fill="#1F2126"/>
        </Box>
    </Box>
  );
}