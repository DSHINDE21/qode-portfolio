import { ChakraProvider } from "@chakra-ui/react";
import { BrowserRouter } from "react-router-dom";
import { system } from "../theme";

const Providers = ({ children }: { children: React.ReactNode }) => {
  return (
    <BrowserRouter>
      <ChakraProvider value={system}>{children}</ChakraProvider>
    </BrowserRouter>
  );
};

export default Providers;
