"use client";

import { Box, Text, Flex } from "@chakra-ui/react";
import { LuUser, LuBook, LuCode } from "react-icons/lu";

import BoxPresentation from "@/components/boxPresentation";
import BoxPresentationBis from "@/components/boxPresentationBis";

export default function MaPresentation() {
    return (
        <Box  bg="#1F2126">
            <Flex  direction="column" minH={{ base: "100vh", md: "100vh" }} justify="center" >
                <Text color={"#FFFFFF"} textAlign="center" fontSize={["2xl", "3xl", "4xl"]} fontWeight="bold" paddingTop={2} paddingBottom={{ base: 10, md: 16 }}>
                    QUI SUIS-JE ?
                </Text>

                <BoxPresentation icon={LuUser} texte={`Je m'appelle Lucas. J’ai obtenu mon BTS SIO au campus Carlos-Acutis de Vernon.
                Je souhaite maintenant poursuivre mes études vers un bachelor en développement d’applications web et/ou mobiles.
                C’est au cours de mon BTS que ma passion pour le développement s’est affirmée,
                à travers différents projets concrets que vous pouvez découvrir sur ce portfolio.`}/>

                <BoxPresentationBis icon={LuCode} texte={`Depuis longtemps attiré par l’univers du jeu vidéo et des applications, 
                j’ai toujours été curieux de comprendre ce qui se cache derrière l’écran : leur conception, leur fonctionnement, leur logique. 
                Cette curiosité m’a naturellement conduit à m’intéresser de près à l’intelligence artificielle et à son intégration dans 
                ces environnements numériques.`}/>

                <BoxPresentation marginBottom={20} icon={LuBook} texte={`Motivé, curieux et rigoureux, je souhaite poursuivre mes études en licence professionnelle 
                spécialisée en IA et Data Science, avec l’objectif d’atteindre un master. À travers chaque projet, je cherche à progresser, 
                expérimenter, et construire une véritable expertise dans le développement.`}/>
            </Flex>
        </Box>
    );
};
