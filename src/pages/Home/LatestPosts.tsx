import { Box, Text, Card, Collapsible, SimpleGrid } from "@chakra-ui/react";

import { useState } from "react";
import { latestPosts } from "../../constants";
import { appColors } from "../../theme/colors";

const LatestPosts = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <Box mt="6">
      <Text fontSize="xl" fontWeight="700" mb="4">
        Latest Posts
      </Text>

      {/* SimpleGrid for 1 column mobile / 2 columns desktop */}
      <SimpleGrid columns={{ base: 1, md: 2 }} gap="32px">
        {latestPosts.map((post, index) => (
          <Card.Root
            key={index}
            border={`1px solid ${appColors.grey[200].value}`}
            bg="white"
            borderRadius="md"
            p="4"
          >
            <Card.Body>
              {/* Date */}
              <Text fontSize="sm" color={appColors.grey[500].value}>
                {post.date}
              </Text>

              {/* Title */}
              <Text
                fontSize="lg"
                fontWeight="600"
                mt="1"
                color={appColors.grey[900].value}
              >
                {post.title}
              </Text>

              {/* Collapsible Section */}
              <Collapsible.Root
                open={openIndex === index}
                onOpenChange={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
              >
                {/* Short Description - only show when collapsed */}
                {openIndex !== index && (
                  <Text mt="2" fontSize="sm" color={appColors.grey[700].value}>
                    {post.description}...
                  </Text>
                )}

                {/* Trigger */}
                <Collapsible.Trigger asChild>
                  <Text
                    mt="2"
                    fontSize="sm"
                    color={appColors.primary[700].value}
                    fontWeight="600"
                    cursor="pointer"
                  >
                    {openIndex === index ? "Hide" : "Read full post"}
                  </Text>
                </Collapsible.Trigger>

                {/* Full Content */}
                <Collapsible.Content>
                  <Box mt="3">
                    <Text
                      fontSize="sm"
                      color={appColors.grey[700].value}
                      lineHeight="1.5"
                    >
                      {post.full}
                    </Text>
                  </Box>
                </Collapsible.Content>
              </Collapsible.Root>
            </Card.Body>
          </Card.Root>
        ))}
      </SimpleGrid>
    </Box>
  );
};

export default LatestPosts;
