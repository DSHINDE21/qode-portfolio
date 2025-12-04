import { Card, Flex, Box, Text } from "@chakra-ui/react";
import { IoOpenOutline } from "react-icons/io5";
import { homeCards } from "../../constants";
import { appColors } from "../../theme/colors";

const HomeCards = () => {
  return (
    <Flex gap="4" flexWrap="wrap" mt="6">
      {homeCards.map((card, index) => (
        <Box
          as="a"
          key={index}
          href={card.url}
          target="_blank"
          rel="noopener noreferrer"
          width={{ base: "100%", md: "320px" }}
          _hover={{ textDecoration: "none" }}
        >
          <Card.Root
            border={`1px solid ${appColors.grey[200].value}`}
            bg="white"
            borderRadius="md"
            transition="0.2s"
            _hover={{
              borderColor: appColors.primary[300].value,
              cursor: "pointer",
            }}
          >
            <Card.Body>
              <Flex justify="space-between" align="start">
                <Text fontSize="lg" fontWeight="600">
                  {card.title}
                </Text>

                {/* Icon clickable but independent */}
                <Box
                  as="a"
                  href={card.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                >
                  <IoOpenOutline
                    size={18}
                    color={appColors.grey[700].value}
                    style={{ cursor: "pointer" }}
                  />
                </Box>
              </Flex>

              <Text mt="2" fontSize="sm" color={appColors.grey[700].value}>
                {card.description}
              </Text>
            </Card.Body>
          </Card.Root>
        </Box>
      ))}
    </Flex>
  );
};

export default HomeCards;
