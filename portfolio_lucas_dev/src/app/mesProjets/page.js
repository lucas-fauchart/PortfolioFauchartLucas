"use client";

import { Box, Text } from "@chakra-ui/react"
import { useState } from "react";

import ElementPresentation from "@/components/elementPresentation";
import Bouton2Choix from "@/components/bouton2Choix";
import BoutonRetourHautPage from "@/components/boutonRetourHautPage";
import { projetsBTSSIO, projetsPersonnel } from "@/data/projetsData";

export const metadata = {
  title: "Mes projets – FAUCHART Lucas",
  description:
    "Découvrez mes projets réalisés pendant le BTS SIO ainsi que mes projets personnels.",
};

export default function MesProjets() {

  const [selection, setSelection] = useState("BTS SIO");

  const projetsBTSSIOAffichees = Object.keys(projetsBTSSIO);
  const projetsPersonnelAffichees = Object.keys(projetsPersonnel)

  return (
    <Box alignItems="center" bg={"#3D4249"} >

      <BoutonRetourHautPage/>

      <Text bg={"#1F2126"} textAlign="center" fontSize={["2xl", "3xl", "4xl"]} fontWeight="bold" paddingTop={32} paddingBottom={2}>
        MES PROJETS
      </Text>

      <Bouton2Choix nom1="BTS SIO" nom2="Personnel" onSelect={setSelection}/>
            
      <Box marginBottom={{base: 0, md: 0, lg: 4}} as="svg" viewBox="0 0 1920 154" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" transform="scaleX(-1)">
        <path d="M0 138L1920 16L1920 0L0 0Z" fill="#1F2126"/>
      </Box>

      {selection === "BTS SIO" && (
        <Box>
          {projetsBTSSIOAffichees.map((key) => {
            const { nom, description, imageProjet, projetTelecharge, date, lienGitHub, lienSiteInternet, nomImage} = projetsBTSSIO[key];
            return (
              <ElementPresentation key={key} nom={nom} texte={description} date={date} projetTelecharge={projetTelecharge} image={imageProjet} lienGitHub={lienGitHub} lienSiteInternet={lienSiteInternet} nomImage={nomImage} />
            );
          })}
        </Box>
      )}

      {selection === "Personnel" && (
        <Box>
          {projetsPersonnelAffichees.map((key) => {
            const { nom, description, imageProjet, projetTelecharge, date, lienSiteInternet, lienGitHub } = projetsPersonnel[key];
            return (
              <ElementPresentation key={key} nom={nom} texte={description} date={date} projetTelecharge={projetTelecharge} image={imageProjet} lienSiteInternet={lienSiteInternet} lienGitHub={lienGitHub}/>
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