"use client";

import { Box, Text } from "@chakra-ui/react"
import { useState } from "react";

import ElementPresentation from "@/components/elementPresentation";
import Bouton1Choix from "@/components/bouton1Choix";
import BoutonRetourHautPage from "@/components/boutonRetourHautPage";
import { stagesBTSSIO } from "@/data/stagesData";

export const metadata = {
  title: "Mes stages – FAUCHART Lucas",
  description:
    "Découvrez mes stages que j'ai réalisés dans le cadre de mes formations.",
};

export default function MesStages() {

  const [selection, setSelection] = useState("BTS SIO");

  const stagesBTSSIOAffichees = Object.keys(stagesBTSSIO);

  return (
    <Box alignItems="center" bg={"#3D4249"} >

      <BoutonRetourHautPage/>

      <Text bg={"#1F2126"} textAlign="center" fontSize={["2xl", "3xl", "4xl"]} fontWeight="bold" paddingTop={32} paddingBottom={2}>
        MES STAGES
      </Text>

      <Bouton1Choix nom1="BTS SIO" onSelect={setSelection}/>
            
      <Box marginBottom={{base: 0, md: 0, lg: 4}} as="svg" viewBox="0 0 1920 154" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" transform="scaleX(-1)">
        <path d="M0 138L1920 16L1920 0L0 0Z" fill="#1F2126"/>
      </Box> 

      {selection === "BTS SIO" && (
        <Box>
          {stagesBTSSIOAffichees.map((key) => {
            const { nom, description, imageStage, pdfTelecharge, date, lienSiteInternet, nomImage } = stagesBTSSIO[key];
            return (
              <ElementPresentation key={key} nom={nom} texte={description} date={date} image={imageStage} lienSiteInternet={lienSiteInternet} pdfTelecharge={pdfTelecharge} nomImage={nomImage} />
            );
          })}
        </Box>
      )}

      <Box marginTop={{base: 0, md: 0, lg: -8}}  as="svg" viewBox="0 0 1920 154" width="100%" height="30" xmlns="http://www.w3.org/2000/svg" id="mesProjets">
        <path d="M0 14L1920 136L1920 155L0 155Z"fill="#1F2126"/>
      </Box>
    </Box>
  );
}