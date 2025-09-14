import React from 'react';
import {
  Box,
  Flex,
  SimpleGrid,
  Text,
  useColorModeValue,
  Icon,
  Card,
  CardBody,
  Heading,
} from "@chakra-ui/react";
import { useCarbon } from "contexts/CarbonContext";
import { dashboardTypes } from "./CarbonDashboardType";

const DashboardTypeSelector = () => {
  const { dashboardType, setDashboardType } = useCarbon();
  const bgColor = useColorModeValue("white", "navy.800");
  const textColor = useColorModeValue("gray.700", "white");
  const borderColor = useColorModeValue("gray.200", "gray.600");
  const selectedBgPrefix = useColorModeValue("50", "900");
  const textColorSecondary = useColorModeValue("gray.500", "gray.400");
  
  return (
    <Box mb="20px">
      <Heading size="md" mb="15px" color={textColor}>
        Select Your Dashboard Type
      </Heading>
      <SimpleGrid columns={{ base: 1, md: 2, lg: 3, xl: 4 }} spacing="15px">
        {Object.entries(dashboardTypes).map(([key, config]) => {
          const isSelected = dashboardType === key;
          // Pre-compute color values outside of render loop
          const selectedBg = `${config.color}${selectedBgPrefix}`;
          const cardBg = isSelected 
            ? selectedBg 
            : bgColor;
          const cardBorder = isSelected 
            ? `2px solid ${config.color}` 
            : `1px solid ${borderColor}`;
          
          return (
            <Card 
              key={key}
              bg={cardBg}
              border={cardBorder}
              borderRadius="lg"
              cursor="pointer"
              onClick={() => setDashboardType(key)}
              transition="all 0.3s"
              _hover={{
                transform: 'translateY(-5px)',
                boxShadow: 'lg',
              }}
            >
              <CardBody>
                <Flex align="center">
                  <Icon 
                    as={config.icon} 
                    w="24px" 
                    h="24px" 
                    color={config.color} 
                    mr="10px"
                  />
                  <Box>
                    <Text fontWeight="bold" fontSize="md" color={textColor}>
                      {config.title}
                    </Text>
                    <Text fontSize="sm" color={textColorSecondary}>
                      {config.description}
                    </Text>
                  </Box>
                </Flex>
              </CardBody>
            </Card>
          );
        })}
      </SimpleGrid>
    </Box>
  );
};

export default DashboardTypeSelector;