import { Box, Text } from "@chakra-ui/react";
import TrailingReturns from "./TrailingReturns";
import EquityCurve from "./EquityCurve";

const Portfolio = () => {
  return (
    <Box>
      <Text fontSize="2xl" fontWeight="700">
        Portfolio
      </Text>

      <TrailingReturns />

      <EquityCurve />
    </Box>
  );
};

export default Portfolio;
