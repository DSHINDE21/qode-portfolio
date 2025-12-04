import { VStack, Text, HStack } from "@chakra-ui/react";
import { NavLink } from "react-router-dom";
import { appColors } from "../theme/colors";
import { IoBagOutline, IoHomeOutline } from "react-icons/io5";

const MobileSidebarLinks = ({ onNavigate }: { onNavigate?: () => void }) => {
  return (
    <VStack align="start" gap="4" mt="2">
      <Text
        fontSize="lg"
        fontWeight="700"
        mb="2"
        color={appColors.grey[900].value}
      >
        Menu
      </Text>

      <NavLink
        to="/"
        onClick={onNavigate}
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
        onClick={onNavigate}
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
  );
};

export default MobileSidebarLinks;
