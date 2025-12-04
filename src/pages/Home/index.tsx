import { Box, Text } from "@chakra-ui/react";
import HomeCards from "./HomeCard";
import { appColors } from "../../theme/colors";
import LatestPosts from "./LatestPosts";

const Home = () => {
  return (
    <Box>
      <Text fontSize="2xl" fontWeight="700" color={appColors.grey[900].value}>
        Home
      </Text>

      <HomeCards />

      <LatestPosts />
    </Box>
  );
};

export default Home;
