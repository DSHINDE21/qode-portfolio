import { Box } from "@chakra-ui/react";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { appColors } from "../theme/colors";
import Sidebar from "../components/Sidebar";
import MobileDrawer from "../components/MobileDrawer";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <Box>
      <Sidebar />
      <MobileDrawer />
      <Box
        ml={{ base: 0, md: "230px" }}
        p="6"
        pt={{ base: "20px", md: "20px" }}
        minH="100vh"
        bg={appColors.grey[50].value}
      >
        {children}
      </Box>
    </Box>
  );
};

export default Layout;
