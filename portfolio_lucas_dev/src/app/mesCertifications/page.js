"use client";

import { Box, Text } from "@chakra-ui/react"
import { useState } from "react";

import Bouton4Choix from "@/components/bouton4Choix";
import Certification from "@/components/certification";
import BoutonRetourHautPage from "@/components/boutonRetourHautPage";
import { certificationsData } from "@/data/certificationsData";

export const metadata = {
  title: "Mes certifications – FAUCHART Lucas",
  description:
    "Consultez les certifications que j'ai obtenues dans diverts domaines.",
};

export default function MesCertifications() {

  const [selection, setSelection] = useState("Cybersécurité");

  const certificationsCybersecuriteAffichees = ["cnilAtelierRGPD", "ciscoNetworkingAcademy", "secNumAcademieANSSI"]
  const certificationsDeveloppementWebMobileAffichees = ["cursa", "freeCodeCamp"]
  const certificationsCompetencesNumériquesAffichees = ["pix"]
  const certificationsExpressionEcriteAffichees = ["projetVoltaire"]

  return (
    <Box alignItems="center" bg={"#3D4249"} >

      <BoutonRetourHautPage/>
      
      <Text bg={"#1F2126"} textAlign="center" fontSize={["2xl", "3xl", "4xl"]} fontWeight="bold" paddingTop={32} paddingBottom={2}>
        MES CERTIFICATIONS
      </Text>

      <Bouton4Choix nom1="Cybersécurité" nom2="Développement Web & Mobile" nom3="Compétences Numériques" nom4="Expression écrite" onSelect={setSelection}/>
            
      <Box marginBottom={{base: 0, md: 0, lg: 4}} as="svg" viewBox="0 0 1920 154" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" transform="scaleX(-1)">
        <path d="M0 138L1920 16L1920 0L0 0Z" fill="#1F2126"/>
      </Box> 

      {selection === "Cybersécurité" && (
        <Box>
          {certificationsCybersecuriteAffichees.map((key) => {
            const { nom, description, imageCertification, images, nomImage } = certificationsData[key];
              return (
                <Certification key={key} nom={nom} description={description} imageCertification={imageCertification} images={images} nomImage={nomImage}/>
              );
          })}
        </Box>
      )}

      {selection === "Développement Web & Mobile" && (
        <Box>
          {certificationsDeveloppementWebMobileAffichees.map((key) => {
            const { nom, description, imageCertification, images, nomImage } = certificationsData[key];
              return (
                <Certification key={key} nom={nom} description={description} imageCertification={imageCertification} images={images} nomImage={nomImage}/>
              );
          })}
        </Box>
      )}

      {selection === "Compétences Numériques" && (
        <Box>
          {certificationsCompetencesNumériquesAffichees.map((key) => {
            const { nom, description, imageCertification, images, nomImage } = certificationsData[key];
              return (
                <Certification key={key} nom={nom} description={description} imageCertification={imageCertification} images={images} nomImage={nomImage}/>
              );
          })}
        </Box>
      )}
      
      {selection === "Expression écrite" && (
        <Box>
          {certificationsExpressionEcriteAffichees.map((key) => {
            const { nom, description, imageCertification, images, nomImage } = certificationsData[key];
              return (
                <Certification key={key} nom={nom} description={description} imageCertification={imageCertification} images={images} nomImage={nomImage}/>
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