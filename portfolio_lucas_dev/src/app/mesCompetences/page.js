"use client";

import { Box, Text, Grid } from "@chakra-ui/react"

import BoxCompetence from "@/components/boxCompetence";
import BoutonRetourHautPage from "@/components/boutonRetourHautPage";
import { competencesData } from "@/data/competencesData";

export const metadata = {
  title: "Mes compétences – FAUCHART Lucas",
  description:
    "Découvrez mes compétences en développement, ainsi que les technologies et outils que je maîtrise.",
};

export default function MesCompetences() {

  const toutesLesCompetences = Object.values(competencesData);
  const groupesAvecPlusieursLogos = toutesLesCompetences.filter(c => c.logos.length > 1);
  const groupesAvecUnSeulLogo = toutesLesCompetences.filter(c => c.logos.length === 1);

  return (
    <Box alignItems="center" bg={"#3D4249"} >

      <BoutonRetourHautPage/>

      <Text bg={"#1F2126"} textAlign="center" fontSize={["2xl", "3xl", "4xl"]} fontWeight="bold" paddingTop={32} paddingBottom={2}>
        MES COMPETENCES
      </Text>
            
      <Box marginBottom={{base: 0, md: 0, lg: 4}} as="svg" viewBox="0 0 1920 154" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" transform="scaleX(-1)" paddingBottom={{ base: 4, md: 4, lg: 0 }}>
        <path d="M0 138L1920 16L1920 0L0 0Z" fill="#1F2126"/>
      </Box>  

      {groupesAvecPlusieursLogos.map(({ title, logos, noms, niveaux, nomLogos }, index) => (
        <BoxCompetence key={index} title={title} logos={logos} noms={noms} niveaux={niveaux} nomImage={nomLogos}/>
      ))} 

      <Grid templateColumns={["repeat(1, 1fr)", "repeat(2, 1fr)", "repeat(3, 1fr)"]} w={"100%"} gap={{ base: 12, md: 4, lg: 4 }} px={{ base: 4, md: 16, lg: 48 }} pb={14} justifyItems="center" >
        {groupesAvecUnSeulLogo.map(({ title, logos, noms, niveaux, nomLogos }, index) => (
          <BoxCompetence key={index} title={title} logos={logos} noms={noms} niveaux={niveaux} nomImage={nomLogos} noMarginBottom fullWidth/>
        ))}
      </Grid> 

      <Box marginTop={{base: 0, md: 0, lg: -8}}  as="svg" viewBox="0 0 1920 154" width="100%" height="30" xmlns="http://www.w3.org/2000/svg" id="mesProjets">
        <path d="M0 14L1920 136L1920 155L0 155Z"fill="#1F2126"/>
      </Box>
    </Box>
  );
}