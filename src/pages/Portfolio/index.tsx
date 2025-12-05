import { Box, Text } from "@chakra-ui/react";
import TrailingReturns from "./TrailingReturns";
import EquityCurve from "./EquityCurve";
import { useState } from "react";

const Portfolio = () => {
  return (
    <Box>
      {/* Page Title */}
      <Text fontSize="2xl" fontWeight="700">
        Portfolio
      </Text>

      {/* Trailing Returns Section */}
      <TrailingReturns />

      {/* More sections coming later (chart, drawdown, etc.) */}

      <EquityCurve />
    </Box>
  );
};

export default Portfolio;
