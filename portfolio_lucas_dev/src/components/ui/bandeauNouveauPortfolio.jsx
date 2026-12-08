"use client"

import React, { useState, useEffect } from "react"
import { Box, Flex, Text, Badge, HStack } from "@chakra-ui/react"
import { keyframes } from "@emotion/react"

// 👇 Modifie simplement la date et l'heure de sortie directement ici (Format : AAAA-MM-JJTHH:MM:SS)
const DATE_LANCEMENT = "2026-12-27T22:00:00"

const defilementRubalise = keyframes`
  0% { background-position: 0 0; }
  100% { background-position: 56.57px 0; }
`

export function BandeauNouveauPortfolio() {
  const [temps, setTemps] = useState({ j: "00", h: "00", m: "00", s: "00", fini: false })
  const [monte, setMonte] = useState(false)

  useEffect(() => {
    setMonte(true)

    const majTimer = () => {
      const diff = new Date(DATE_LANCEMENT).getTime() - new Date().getTime()
      if (diff <= 0) {
        setTemps({ j: "00", h: "00", m: "00", s: "00", fini: true })
        return
      }

      const f = (n) => String(Math.floor(n)).padStart(2, "0")
      setTemps({
        j: f(diff / (1000 * 60 * 60 * 24)),
        h: f((diff / (1000 * 60 * 60)) % 24),
        m: f((diff / 1000 / 60) % 60),
        s: f((diff / 1000) % 60),
        fini: false,
      })
    }

    majTimer()
    const interval = setInterval(majTimer, 1000)
    return () => clearInterval(interval)
  }, [])

  if (!monte) return null

  return (
    <Box
      w="full"
      py={2.5}
      mb={{base: 16, md:24}}
      px={3}
      position="relative"
      zIndex={50}
      overflow="hidden"
      boxShadow="md"
      backgroundImage="repeating-linear-gradient(-45deg, #9b0c0c 0px, #9b0c0c 20px, #000000 20px, #000000 40px)"
      backgroundSize="56.57px 56.57px"
      animation={`${defilementRubalise} 0.8s linear infinite`}
    >
      <Flex maxW="6xl" mx="auto" justify="center">
        {/* Cartouche sombre au centre pour garder le texte parfaitement lisible */}
        <Flex
          bg="rgba(9, 9, 11, 0.95)"
          backdropFilter="blur(8px)"
          color="white"
          border="1px solid"
          borderColor="whiteAlpha.200"
          borderRadius={{ base: "2xl", sm: "full" }}
          px={{ base: 4, sm: 6 }}
          py={2}
          direction={{ base: "column", sm: "row" }}
          align="center"
          justify="center"
          gap={{ base: 2, sm: 4 }}
          boxShadow="xl"
        >
          {/* Badge + Texte d'annonce */}
          <HStack spacing={2} justify="center" textAlign="center">
            
            <Text fontSize={{ base: "xs", sm: "md" }} fontWeight="medium">
              La nouvelle version de mon portfolio,{" "}
              <Text
                as="span"
                fontWeight="extrabold"
              >
                entièrement remasterisé
              </Text>{" "}
              arrive dans
            </Text>
          </HStack>

          {/* Timer en pilules */}
          {!temps.fini ? (
            <HStack spacing={1.5} fontFamily="mono" fontSize={{ base: "xs", sm: "md" }} fontWeight="extrabold">
              <Box bg="whiteAlpha.200" px={2} py={0.5} borderRadius="md">
                {temps.j}
                <Text as="span" color="red.400" fontSize="12px" ml={0.5}>j</Text>
              </Box>
              <Text color="whiteAlpha.500">:</Text>
              <Box bg="whiteAlpha.200" px={2} py={0.5} borderRadius="md">
                {temps.h}
                <Text as="span" color="red.400" fontSize="12px" ml={0.5}>h</Text>
              </Box>
              <Text color="whiteAlpha.500">:</Text>
              <Box bg="whiteAlpha.200" px={2} py={0.5} borderRadius="md">
                {temps.m}
                <Text as="span" color="red.400" fontSize="12px" ml={0.5}>m</Text>
              </Box>
              <Text color="whiteAlpha.500">:</Text>
              <Box bg="whiteAlpha.200" color="white" px={2} py={0.5} borderRadius="md">
                {temps.s}
                <Text as="span" fontSize="12px" color="red.400" ml={0.5}>s</Text>
              </Box>
            </HStack>
          ) : (
            <Text fontSize="xs" fontWeight="extrabold" color="red.400">
              La nouvelle version est en ligne !
            </Text>
          )}
        </Flex>
      </Flex>
    </Box>
  )
}
