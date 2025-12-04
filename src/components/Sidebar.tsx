import { Box, VStack, Text, HStack } from "@chakra-ui/react";
import { NavLink } from "react-router-dom";
import { appColors } from "../theme/colors";
import { IoHomeOutline, IoBagOutline } from "react-icons/io5";

const Sidebar = () => {
  return (
    <Box
      w="230px"
      h="100vh"
      bg={appColors.grey[100].value}
      borderRight={`1px solid ${appColors.grey[200].value}`}
      p="6"
      position="fixed"
      top="0"
      left="0"
      display={{ base: "none", md: "block" }}
    >
      <Text
        fontSize="2xl"
        fontWeight="700"
        mb="8"
        color={appColors.grey[900].value}
      >
        Qode Portfolio
      </Text>

      <VStack gap="4" align="start">
        <NavLink
          to="/"
          style={({ isActive }) => ({
            color: isActive
              ? appColors.primary[700].value
              : appColors.grey[700].value,
            fontWeight: isActive ? 700 : 500,
            textDecoration: "none",
            display: "flex",
            alignItems: "center",
            gap: "8px",
          })}
        >
          <HStack gap="2">
            <IoHomeOutline size={18} />
            <Text>Home</Text>
          </HStack>
        </NavLink>

        <NavLink
          to="/portfolio"
          style={({ isActive }) => ({
            color: isActive
              ? appColors.primary[700].value
              : appColors.grey[700].value,
            fontWeight: isActive ? 700 : 500,
            textDecoration: "none",
            display: "flex",
            alignItems: "center",
            gap: "8px",
          })}
        >
          <HStack gap="2">
            <IoBagOutline size={18} />
            <Text>Portfolio</Text>
          </HStack>
        </NavLink>
      </VStack>
    </Box>
  );
};

export default Sidebar;
