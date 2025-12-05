import { Box, Text, Flex, IconButton, Table } from "@chakra-ui/react";
import { IoDownloadOutline } from "react-icons/io5";
import { appColors } from "../../theme/colors";
import navHistory from "../../data/navHistory.json";
import { useTrailingReturns } from "../../hooks/useTrailingReturns";

const columns = [
  "NAME",
  "YTD",
  "1D",
  "1W",
  "1M",
  "3M",
  "6M",
  "1Y",
  "3Y",
  "SI",
  "DD",
  "MAXDD",
];

const TrailingReturns = () => {
  const focused = useTrailingReturns(navHistory);

  if (!focused) return null;

  const rowData = [
    {
      name: "Focused",
      values: [
        focused.ytd,
        focused.d1,
        focused.w1,
        focused.m1,
        focused.m3,
        focused.m6,
        focused.y1,
        focused.y3,
        focused.si,
        focused.dd,
        focused.maxdd,
      ],
    },
    {
      name: "NIFTY50",
      values: [
        "3.1%",
        "0.1%",
        "1.1%",
        "1.4%",
        "4.4%",
        "16.2%",
        "26.2%",
        "16.0%",
        "14.5%",
        "-1.5%",
        "-38.4%",
      ],
    },
  ];

  return (
    <Box
      border={`1px solid ${appColors.grey[200].value}`}
      bg="white"
      borderRadius="md"
      p="4"
      mt="8"
      width="100%"
      overflowX="auto"
    >
      {/* Header Row */}
      <Flex justify="space-between" align="center" mb="4">
        <Text fontSize="lg" fontWeight="700" color={appColors.grey[700].value}>
          Trailing Returns
        </Text>

        <IconButton aria-label="download" size="sm" variant="ghost">
          <IoDownloadOutline />
        </IconButton>
      </Flex>

      <Table.Root size="sm" w="100%" tableLayout="fixed">
        <Table.Header>
          <Table.Row>
            {columns.map((col, index) => (
              <Table.ColumnHeader
                key={col}
                fontSize="sm"
                color={appColors.grey[500].value}
                whiteSpace="nowrap"
                textAlign={index === 0 ? "start" : "end"} // ✅ ALIGN FIX
              >
                {col}
              </Table.ColumnHeader>
            ))}
          </Table.Row>
        </Table.Header>

        <Table.Body>
          {rowData.map((row) => (
            <Table.Row key={row.name}>
              {/* NAME column */}
              <Table.Cell
                fontWeight="600"
                color={appColors.grey[700].value}
                textAlign="start"
              >
                {row.name}
              </Table.Cell>

              {/* Numeric columns */}
              {row.values.map((value, idx) => (
                <Table.Cell
                  key={idx}
                  textAlign="end" // ✅ stays right-aligned
                  fontSize="sm"
                  color={appColors.grey[700].value}
                  whiteSpace="nowrap"
                >
                  {value}
                </Table.Cell>
              ))}
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>

      <Text mt="3" fontSize="xs" color={appColors.grey[500].value}>
        Note: Returns above 1 year are annualised.
      </Text>
    </Box>
  );
};

export default TrailingReturns;
