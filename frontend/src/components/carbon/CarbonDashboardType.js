import React from 'react';
import {
  Box,
  Heading,
  SimpleGrid,
  useColorModeValue,
  Icon,
  Flex,
  Text,
  Select,
} from "@chakra-ui/react";
import { useCarbon } from "contexts/CarbonContext";
import CarbonMiniStats from "components/card/CarbonMiniStats";
import IconBox from "components/icons/IconBox";
import {
  MdBarChart,
  MdAttachMoney,
  MdAddTask,
  MdFileCopy,
  MdEco,
  MdLocalFireDepartment,
  MdNature,
  MdPublic,
  MdShowChart,
  MdTimeline,
  MdAssessment,
  MdSpeed,
  MdLightbulb,
  MdWaterDrop,
  MdRecycling,
  MdSolarPower,
  MdWindPower,
  MdElectricBolt,
  MdThermostat,
  MdInsights,
} from "react-icons/md";

// Dashboard type definitions with their unique properties
const dashboardTypes = {
  standard: {
    title: "Standard Carbon Dashboard",
    description: "Overview of your carbon metrics and performance",
    icon: MdBarChart,
    color: "green.400",
  },
  emissions: {
    title: "Emissions Tracker",
    description: "Detailed breakdown of your carbon emissions sources",
    icon: MdLocalFireDepartment,
    color: "red.400",
  },
  renewable: {
    title: "Renewable Energy Dashboard",
    description: "Track your renewable energy usage and impact",
    icon: MdSolarPower,
    color: "yellow.400",
  },
  efficiency: {
    title: "Energy Efficiency Monitor",
    description: "Measure and improve your energy efficiency",
    icon: MdLightbulb,
    color: "blue.400",
  },
  waste: {
    title: "Waste Management",
    description: "Track waste reduction and recycling metrics",
    icon: MdRecycling,
    color: "purple.400",
  },
  biodiversity: {
    title: "Biodiversity Impact",
    description: "Monitor your impact on local biodiversity",
    icon: MdNature,
    color: "green.600",
  },
  offset: {
    title: "Carbon Offset Projects",
    description: "Track your carbon offset investments and impact",
    icon: MdPublic,
    color: "teal.400",
  },
  financial: {
    title: "Carbon Financial Dashboard",
    description: "Financial metrics related to carbon management",
    icon: MdAttachMoney,
    color: "green.500",
  },
  compliance: {
    title: "Regulatory Compliance",
    description: "Track compliance with carbon regulations",
    icon: MdAssessment,
    color: "orange.400",
  },
  forecast: {
    title: "Carbon Forecast",
    description: "Predictive analytics for carbon metrics",
    icon: MdShowChart,
    color: "blue.500",
  },
  historical: {
    title: "Historical Performance",
    description: "Long-term trends in carbon performance",
    icon: MdTimeline,
    color: "gray.500",
  },
  realtime: {
    title: "Real-time Monitoring",
    description: "Live carbon metrics and alerts",
    icon: MdSpeed,
    color: "red.500",
  },
  insights: {
    title: "Carbon Insights",
    description: "AI-powered insights and recommendations",
    icon: MdInsights,
    color: "purple.500",
  },
};

const CarbonDashboardType = ({ dashboardType = "standard" }) => {
  // Get dashboard type configuration or default to standard
  const dashboardConfig = dashboardTypes[dashboardType] || dashboardTypes.standard;
  
  // Chakra Color Mode
  const brandColor = useColorModeValue(dashboardConfig.color, "white");
  const boxBg = useColorModeValue("green.50", "whiteAlpha.100");
  const textColor = useColorModeValue("gray.700", "white");
  
  // Carbon data context
  const { dashboardData, loading, currentInstitute } = useCarbon();
  
  // Use real data or fallback to defaults
  const co2Savings = dashboardData?.co2Savings ?? 350.4;
  const carbonBudgetUsed = dashboardData?.carbonBudgetUsed ?? 642.39;
  const walletBalance = dashboardData?.walletBalance ?? 1000;
  const instituteId = dashboardData?.instituteId || null;
  const instituteName = currentInstitute?.name || 'General';
  
  // Pre-compute all color values to avoid conditional hook calls
  const textColorSecondary = useColorModeValue("gray.500", "gray.400");
  const instituteTextColor = useColorModeValue("green.600", "green.300");
  const headerBg = useColorModeValue("white", "navy.800");

  // Show loading state if data is not available
  if (loading && !dashboardData) {
    return (
      <Box pt={{ base: "20px", md: "20px", xl: "20px" }} textAlign="center">
        <Text fontSize="lg" color="gray.600">Loading dashboard data...</Text>
      </Box>
    );
  }
  
  return (
    <Box w="100%">
      {/* Dashboard Header */}
      <Flex 
        direction="column" 
        align="flex-start" 
        mb="25px"
        bg={headerBg}
        p={4}
        borderRadius="lg"
        boxShadow="sm"
      >
        <Flex align="center" mb={2}>
          <IconBox
            w="40px"
            h="40px"
            bg={boxBg}
            icon={<Icon w="24px" h="24px" as={dashboardConfig.icon} color={brandColor} />}
            mr={3}
          />
          <Heading size="md" color={textColor}>
            {instituteName} - {dashboardConfig.title}
          </Heading>
        </Flex>
        <Text color={textColorSecondary}>
          {dashboardConfig.description}
        </Text>
        {instituteId && (
          <Text mt={2} fontSize="sm" color={instituteTextColor} fontWeight="medium">
            Institute-specific dashboard
          </Text>
        )}
      </Flex>

      {/* Dashboard Content - Customize based on dashboard type */}
      <SimpleGrid
        columns={{ base: 1, md: 2, lg: 3, "2xl": 6 }}
        gap="15px"
        mb="15px"
      >
        <CarbonMiniStats
          startContent={
            <IconBox
              w="56px"
              h="56px"
              bg={boxBg}
              icon={
                <Icon w="32px" h="32px" as={dashboardConfig.icon} color={brandColor} />
              }
            />
          }
          name="CO₂ Savings (tonnes)"
          value={co2Savings.toFixed(1)}
          growth="+12.5%"
        />
        <CarbonMiniStats
          startContent={
            <IconBox
              w="56px"
              h="56px"
              bg={boxBg}
              icon={
                <Icon w="32px" h="32px" as={MdAttachMoney} color={brandColor} />
              }
            />
          }
          name="Carbon Budget Used (this month)"
          value={`${carbonBudgetUsed.toFixed(2)} ENTO`}
        />
        <CarbonMiniStats growth="+23%" name="Offsets Purchased" value="574.34" />
        <CarbonMiniStats
          endContent={
            <Flex me="-16px" mt="10px">
              <Select
                id="balance"
                variant="mini"
                mt="5px"
                me="0px"
                defaultValue="carbon"
              >
                <option value="carbon">CO₂</option>
                <option value="water">Water</option>
                <option value="gba">Biodiversity</option>
              </Select>
            </Flex>
          }
          name="Carbon Wallet Balance"
          value={`${walletBalance.toLocaleString()} ENTO`}
        />
        <CarbonMiniStats
          startContent={
            <IconBox
              w="56px"
              h="56px"
              bg={`linear-gradient(90deg, ${brandColor} 0%, #64b5f6 100%)`}
              icon={<Icon w="28px" h="28px" as={MdAddTask} color="white" />}
            />
          }
          name="New Reduction Initiatives"
          value="154"
        />
        <CarbonMiniStats
          startContent={
            <IconBox
              w="56px"
              h="56px"
              bg={boxBg}
              icon={
                <Icon w="32px" h="32px" as={MdFileCopy} color={brandColor} />
              }
            />
          }
          name="Carbon Value"
          value="2,935"
        />
      </SimpleGrid>
    </Box>
  );
};

export default CarbonDashboardType;
export { dashboardTypes };