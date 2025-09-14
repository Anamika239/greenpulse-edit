// Chakra imports
import {
  Box,
  Button,
  Flex,
  Icon,
  Text,
  useColorModeValue,
} from "@chakra-ui/react";
// Custom components
import Card from "components/card/CarbonCard.js";
import LineChart from "components/charts/LineChart";
import React from "react";
import { IoCheckmarkCircle } from "react-icons/io5";
import { MdBarChart, MdOutlineCalendarToday } from "react-icons/md";
// Assets
import { RiArrowUpSFill } from "react-icons/ri";
import {
  lineChartOptionsTotalSpent,
} from "variables/charts";
import { useCarbon } from "contexts/CarbonContext";

export default function TotalSpent(props) {
  const { ...rest } = props;

  // Chakra Color Mode
  const textColor = useColorModeValue("secondaryGray.900", "white");
  const textColorSecondary = useColorModeValue("secondaryGray.600", "white");
  const boxBg = useColorModeValue("secondaryGray.300", "whiteAlpha.100");
  const iconColor = useColorModeValue("brand.500", "white");
  const bgButton = useColorModeValue("secondaryGray.300", "whiteAlpha.100");
  const bgHover = useColorModeValue(
    { bg: "secondaryGray.400" },
    { bg: "whiteAlpha.50" }
  );
  const bgFocus = useColorModeValue(
    { bg: "secondaryGray.300" },
    { bg: "whiteAlpha.100" }
  );

  // Carbon data context
  const { getEnergyConsumptionData } = useCarbon();
  
  // State for energy data
  const [energyData, setEnergyData] = React.useState({
    monthly: [110, 95, 145, 140, 125, 135, 150, 140, 160, 155, 170, 180],
    efficiency: [85, 87, 86, 89, 88, 90, 91]
  });
  
  // State for efficiency trend and current efficiency
  const [efficiencyChange, setEfficiencyChange] = React.useState(0);
  const [currentEfficiency, setCurrentEfficiency] = React.useState(85);
  
  // Load energy data on component mount
  React.useEffect(() => {
    const loadData = async () => {
      try {
        // Get energy consumption data from the database
        const data = await getEnergyConsumptionData();
        setEnergyData(data);
        
        // Calculate efficiency trend
        if (data.efficiency && data.efficiency.length >= 2) {
          const currentEff = data.efficiency[data.efficiency.length - 1];
          const previousEff = data.efficiency[data.efficiency.length - 2];
          const change = ((currentEff - previousEff) / previousEff * 100).toFixed(1);
          setEfficiencyChange(change);
          setCurrentEfficiency(currentEff);
        }
      } catch (error) {
        console.error("Error loading energy data:", error);
      }
    };
    
    loadData();
  }, [getEnergyConsumptionData]);
  
  return (
    <Card
      justifyContent='center'
      align='center'
      direction='column'
      w='100%'
      mb='0px'
      {...rest}>
      <Flex justify='space-between' ps='0px' pe='20px' pt='5px'>
        <Flex align='center' w='100%'>
          <Button
            bg={boxBg}
            fontSize='sm'
            fontWeight='500'
            color={textColorSecondary}
            borderRadius='7px'>
            <Icon
              as={MdOutlineCalendarToday}
              color={textColorSecondary}
              me='4px'
            />
            This month
          </Button>
          <Button
            ms='auto'
            align='center'
            justifyContent='center'
            bg={bgButton}
            _hover={bgHover}
            _focus={bgFocus}
            _active={bgFocus}
            w='37px'
            h='37px'
            lineHeight='100%'
            borderRadius='10px'
            {...rest}>
            <Icon as={MdBarChart} color={iconColor} w='24px' h='24px' />
          </Button>
        </Flex>
      </Flex>
      <Flex w='100%' flexDirection={{ base: "column", lg: "row" }}>
        <Flex flexDirection='column' me='20px' mt='28px'>
          <Text
            color={textColor}
            fontSize='34px'
            textAlign='start'
            fontWeight='700'
            lineHeight='100%'>
            {energyData.current.toLocaleString()} kWh
          </Text>
          <Flex align='center' mb='20px'>
            <Text
              color='secondaryGray.600'
              fontSize='sm'
              fontWeight='500'
              mt='4px'
              me='12px'>
              Energy Consumption
            </Text>
            <Flex align='center'>
              <Icon as={RiArrowUpSFill} color={efficiencyChange >= 0 ? 'green.500' : 'red.500'} me='2px' mt='2px' />
              <Text color={efficiencyChange >= 0 ? 'green.500' : 'red.500'} fontSize='sm' fontWeight='700'>
                {efficiencyChange >= 0 ? '+' : ''}{efficiencyChange}%
              </Text>
            </Flex>
          </Flex>

          <Flex align='center'>
            <Icon as={IoCheckmarkCircle} color={currentEfficiency >= 85 ? 'green.500' : currentEfficiency >= 70 ? 'orange.500' : 'red.500'} me='4px' />
            <Text color={currentEfficiency >= 85 ? 'green.500' : currentEfficiency >= 70 ? 'orange.500' : 'red.500'} fontSize='md' fontWeight='700'>
              {currentEfficiency >= 85 ? 'Efficient' : currentEfficiency >= 70 ? 'Moderate' : 'Needs Improvement'}
            </Text>
          </Flex>
        </Flex>
        <Box h='260px' w='100%' mt='auto'>
          <LineChart
            chartData={[
              {
                name: "Energy Consumption (kWh)",
                data: energyData.monthly
              },
              {
                name: "Energy Efficiency (%)",
                data: energyData.efficiency
              }
            ]}
            chartOptions={lineChartOptionsTotalSpent}
          />
        </Box>
      </Flex>
    </Card>
  );
}
