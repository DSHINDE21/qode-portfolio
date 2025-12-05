import { Box, Flex, Text, Input } from "@chakra-ui/react";
import { RiResetLeftLine } from "react-icons/ri";
import { appColors } from "../../theme/colors";

interface EquityFiltersProps {
  from: string;
  to: string;
  onFromChange: (val: string) => void;
  onToChange: (val: string) => void;
  onReset: () => void;
  error?: string | null;
  liveSince: string;
}

const EquityFilters = ({
  from,
  to,
  onFromChange,
  onToChange,
  onReset,
  error,
  liveSince,
}: EquityFiltersProps) => {
  return (
    <Flex
      justify="space-between"
      align={{ base: "flex-start", md: "center" }}
      direction={{ base: "column", md: "row" }}
      gap="4"
      mb="4"
    >
      {/* Left: Live since + Reset */}
      <Flex align="center" gap="3">
        <Text fontSize="sm" color={appColors.grey[700].value}>
          Live since {liveSince}
        </Text>

        <Flex
          align="center"
          gap="1.5"
          color={appColors.primary[700].value}
          cursor="pointer"
          _hover={{ textDecoration: "underline" }}
          onClick={onReset} // ✅ RESET WIRED
        >
          <RiResetLeftLine size={16} /> {/* ✅ ICON ADDED */}
          <Text fontSize="sm">Reset</Text>
        </Flex>
      </Flex>

      {/* Right: Date Inputs */}
      <Flex direction="column" gap="1" w={{ base: "100%", md: "auto" }}>
        <Flex gap="3" w={{ base: "100%", md: "auto" }}>
          {/* From Date */}
          <Box w={{ base: "100%", md: "160px" }}>
            <Text fontSize="xs" mb="1" color={appColors.grey[700].value}>
              From date
            </Text>
            <Input
              type="date"
              value={from}
              max={new Date().toISOString().split("T")[0]}
              onChange={(e) => onFromChange(e.target.value)}
              size="sm"
              color={appColors.grey[900].value}
              borderColor={
                error ? appColors.red[500].value : appColors.grey[300].value
              }
              _focus={{
                borderColor: error
                  ? appColors.red[500].value
                  : appColors.primary[500].value,
                boxShadow: "none",
              }}
            />
          </Box>

          {/* To Date */}
          <Box w={{ base: "100%", md: "160px" }}>
            <Text fontSize="xs" mb="1" color={appColors.grey[700].value}>
              To date
            </Text>
            <Input
              type="date"
              value={to}
              max={new Date().toISOString().split("T")[0]}
              onChange={(e) => onToChange(e.target.value)}
              size="sm"
              color={appColors.grey[900].value}
              borderColor={
                error ? appColors.red[500].value : appColors.grey[300].value
              }
              _focus={{
                borderColor: error
                  ? appColors.red[500].value
                  : appColors.primary[500].value,
                boxShadow: "none",
              }}
            />
          </Box>
        </Flex>

        {error && (
          <Text fontSize="xs" mt="1" color={appColors.red[500].value}>
            {error}
          </Text>
        )}
      </Flex>
    </Flex>
  );
};

export default EquityFilters;
