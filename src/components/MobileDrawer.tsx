import {
  CloseButton,
  Drawer,
  Portal,
  IconButton,
  Flex,
  Text,
} from "@chakra-ui/react";
import { FiMenu } from "react-icons/fi";
import MobileSidebarLinks from "./MobileSidebarLinks";
import { appColors } from "../theme/colors";

const MobileDrawer = () => {
  return (
    <Drawer.Root>
      <Drawer.Trigger asChild>
        <Flex
          display={{ base: "flex", md: "none" }}
          w="100%"
          position="fixed"
          top="0"
          left="0"
          h="56px"
          align="center"
          justify="space-between"
          px="4"
          bg={appColors.grey[100].value}
          borderBottom={`1px solid ${appColors.grey[200].value}`}
          zIndex={50}
        >
          {/* Left Text */}
          <Text
            fontSize="xl"
            fontWeight="700"
            color={appColors.grey[900].value}
          >
            Qode Portfolio
          </Text>

          {/* Right Hamburger */}
          <IconButton aria-label="open-menu" size="md" variant="ghost">
            <FiMenu />
          </IconButton>
        </Flex>
      </Drawer.Trigger>

      <Portal>
        <Drawer.Backdrop />
        <Drawer.Positioner>
          <Drawer.Content style={{ width: 280, maxWidth: "85vw" }}>
            <Drawer.Header>
              <Drawer.Title>Menu</Drawer.Title>
            </Drawer.Header>

            <Drawer.Body>
              <MobileSidebarLinks
                onNavigate={() => {
                  // Drawer will auto close when NavLink changes route,
                  // but if you need to programmatically close, you can
                  // use a controlled Drawer (not necessary here).
                }}
              />
            </Drawer.Body>

            <Drawer.Footer></Drawer.Footer>

            <Drawer.CloseTrigger asChild>
              <CloseButton
                size="sm"
                position="absolute"
                top="8px"
                right="8px"
              />
            </Drawer.CloseTrigger>
          </Drawer.Content>
        </Drawer.Positioner>
      </Portal>
    </Drawer.Root>
  );
};

export default MobileDrawer;
