"use client";

import {Box, Flex, Image} from "@chakra-ui/react";

export default function ElementCertification({ image, nomImage }) {
  return (
    <Box borderStyle={"solid"} borderColor={"red"}  mx="auto">
      <Flex direction={{ base: "column", md: "column", lg: "column" }} align="center">

        <Flex justify="flex-start">
          <Image mb={{base :0, md: 6, lg:0}} alt={nomImage} src={image} borderRadius={{base: 12, md: 12, lg: 12}} order={{ base: 0, md: 1 }} w={"600px"}  objectFit="cover"/>
        </Flex>

      </Flex>
    </Box>
  );
}