import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react";
import { appColors } from "./colors";

const customConfig = defineConfig({
  globalCss: {
    body: {
      bg: "secondary.500",
      color: "white",
    },
  },
  theme: {
    tokens: {
      colors: {
        ...appColors,
      },
    },
  },
});

export const system = createSystem(defaultConfig, customConfig);
