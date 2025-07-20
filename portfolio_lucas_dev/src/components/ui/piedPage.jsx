import { Box, Text, Flex, Link } from "@chakra-ui/react";
import { LuGithub, LuLinkedin, LuMail, LuPhone } from "react-icons/lu";

export default function PiedPage() {
  const anneeActuelle = new Date().getFullYear();

  return (
    <Box as="footer" marginTop={{base : 0, md: 0}} textAlign="center" bg="#1F2126">
      <Text fontSize="sm" color="#FFFFFF" paddingTop={{base: 2, md: 2, lg: 0}}>
        Me contacter
      </Text>
      <Flex justify="center" gap={4} pt={3} marginBottom={8} >
        <Link href="https://github.com/lucas-fauchart" isExternal _hover={{ transform: "scale(1.2)", color: "#999" }} transition="all 0.2s ease" _focus={{ boxShadow: "none", outline: "none" }} >
          <LuGithub size={32} color="#FFFFFF" />
        </Link>
        <Link href="https://www.linkedin.com/in/lucas-fauchart-0343a8297/" isExternal _hover={{ transform: "scale(1.2)", color: "#999" }} transition="all 0.2s ease" _focus={{ boxShadow: "none", outline: "none" }} >
          <LuLinkedin size={32} color="#FFFFFF" />
        </Link>
        <Link href="mailto:lucasfauchart75@gmail.com" isExternal as="a" _hover={{ transform: "scale(1.2)", color: "#999" }} transition="all 0.2s ease" _focus={{ boxShadow: "none", outline: "none" }} >
          <LuMail size={32} color="#FFFFFF" />
        </Link>
        <Link href="tel:+33610333434" isExternal as="a" _hover={{ transform: "scale(1.2)", color: "#999" }} transition="all 0.2s ease" _focus={{ boxShadow: "none", outline: "none" }} >
          <LuPhone size={32} color="#FFFFFF" />
        </Link>
      </Flex>
      <Flex justify="center"  gap={{ base: 0, md: 4 }} flexDirection={{ base: "column", md: "row" }}>
      <Text fontSize="sm" color="#FFFFFF" paddingBottom={{base: 2, md: 6}}>
        by <b>FAUCHART Lucas</b> with <b>Next.js</b> and <b>Chakra UI</b>
      </Text>
      <Text fontSize="sm" color="#FFFFFF" paddingBottom={{base: 4, md: 6}}>
        © {anneeActuelle} — FAUCHART Lucas. Tous droits réservés.
      </Text>
      </Flex>
    </Box>
  );
}