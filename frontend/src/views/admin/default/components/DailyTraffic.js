import React from "react";

// Chakra imports
import { Box, Flex, Icon, Text, useColorModeValue } from "@chakra-ui/react";
import BarChart from "components/charts/BarChart";

// Custom components
import Card from "components/card/CarbonCard.js";
import {
  barChartOptionsDailyTraffic,
} from "variables/charts";
import { useCarbon } from "contexts/CarbonContext";

// Assets
import { RiArrowUpSFill } from "react-icons/ri";

export default function DailyTraffic(props) {
  const { ...rest } = props;

  // Chakra Color Mode
  const textColor = useColorModeValue("secondaryGray.900", "white");
  
  // Carbon data context
  const { getEnergyConsumptionData } = useCarbon();
  
  // State for energy data
  const [barChartDataDailyTraffic, setBarChartDataDailyTraffic] = React.useState([
    {
      name: "Carbon Levels",
      data: [20, 30, 40, 20, 45, 50, 30],
    },
  ]);
  
  // Load energy data on component mount
  React.useEffect(() => {
    const loadData = async () => {
      try {
        // Get energy consumption data from the database
        const data = await getEnergyConsumptionData();
        if (data.daily) {
          setBarChartDataDailyTraffic(data.daily);
        }
      } catch (error) {
        console.error("Error loading energy data:", error);
      }
    };
    
    loadData();
  }, [getEnergyConsumptionData]);
  return (
    <Card align='center' direction='column' w='100%' {...rest}>
      <Flex justify='space-between' align='start' px='10px' pt='5px'>
        <Flex flexDirection='column' align='start' me='20px'>
          <Flex w='100%'>
            <Text
              me='auto'
              color='secondaryGray.600'
              fontSize='sm'
              fontWeight='500'>
              Daily Ento Rate
            </Text>
          </Flex>
          <Flex align='end'>
            <Text
              color={textColor}
              fontSize='34px'
              fontWeight='700'
              lineHeight='100%'>
              2.579
            </Text>
            <Text
              ms='6px'
              color='secondaryGray.600'
              fontSize='sm'
              fontWeight='500'>
              Ento
            </Text>
          </Flex>
        </Flex>
        <Flex align='center'>
          <Icon as={RiArrowUpSFill} color='green.500' />
          <Text color='green.500' fontSize='sm' fontWeight='700'>
            +2.45%
          </Text>
        </Flex>
      </Flex>
      <Box h='240px' w='100%' mt='auto'>
        <BarChart
          chartData={barChartDataDailyTraffic}
          chartOptions={barChartOptionsDailyTraffic}
        />
      </Box>
    </Card>
  );
}
