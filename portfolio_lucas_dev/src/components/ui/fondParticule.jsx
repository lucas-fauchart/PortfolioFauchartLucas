"use client";
import { Box } from "@chakra-ui/react";
import { useCallback } from "react";
import { loadSlim } from "tsparticles-slim";
import Particles from "react-particles";
import fondParticuleConfig from "../../config/particles.json";
console.log("Config Particles:", fondParticuleConfig);

export default function ParticlesBackground() {
  const particlesInit = useCallback(async (engine) => {
    console.log("Particles init");
    await loadSlim(engine);
  }, []);

  return (
    <Box position="absolute" top="0" left="0" w="100vw" h="100vh" zIndex="0" pointerEvents="none">
      <Particles options={fondParticuleConfig} init={particlesInit} />
    </Box>
  );
}