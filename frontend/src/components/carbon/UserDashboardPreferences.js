import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  Flex,
  FormControl,
  FormLabel,
  Heading,
  Switch,
  Text,
  useColorModeValue,
  VStack,
  HStack,
  Select,
  useToast,
} from "@chakra-ui/react";
import { useCarbon } from "contexts/CarbonContext";
import { dashboardTypes } from "./CarbonDashboardType";

const UserDashboardPreferences = () => {
  const { dashboardType, setDashboardType } = useCarbon();
  const [autoSave, setAutoSave] = useState(true);
  const [defaultDashboard, setDefaultDashboard] = useState(dashboardType);
  const toast = useToast();
  
  const bgColor = useColorModeValue("white", "navy.800");
  const textColor = useColorModeValue("gray.700", "white");
  const borderColor = useColorModeValue("gray.200", "gray.600");
  
  // Load saved preferences
  useEffect(() => {
    const savedAutoSave = localStorage.getItem('userDashboardAutoSave');
    if (savedAutoSave !== null) {
      setAutoSave(savedAutoSave === 'true');
    }
    
    const savedDefaultDashboard = localStorage.getItem('userDashboardType');
    if (savedDefaultDashboard) {
      setDefaultDashboard(savedDefaultDashboard);
    }
  }, []);
  
  // Save preferences
  const savePreferences = () => {
    localStorage.setItem('userDashboardType', defaultDashboard);
    localStorage.setItem('userDashboardAutoSave', autoSave.toString());
    setDashboardType(defaultDashboard);
    
    toast({
      title: "Preferences saved",
      description: "Your dashboard preferences have been updated.",
      status: "success",
      duration: 3000,
      isClosable: true,
    });
  };
  
  return (
    <Box
      bg={bgColor}
      borderRadius="lg"
      p={6}
      boxShadow="sm"
      border="1px solid"
      borderColor={borderColor}
    >
      <Heading size="md" mb={4} color={textColor}>
        Dashboard Preferences
      </Heading>
      
      <VStack spacing={4} align="stretch">
        <FormControl>
          <FormLabel color={textColor}>Default Dashboard Type</FormLabel>
          <Select 
            value={defaultDashboard}
            onChange={(e) => setDefaultDashboard(e.target.value)}
            color={textColor}
          >
            {Object.entries(dashboardTypes).map(([key, config]) => (
              <option key={key} value={key}>
                {config.title}
              </option>
            ))}
          </Select>
        </FormControl>
        
        <FormControl display="flex" alignItems="center">
          <FormLabel htmlFor="auto-save" mb="0" color={textColor}>
            Auto-save dashboard selection
          </FormLabel>
          <Switch 
            id="auto-save" 
            isChecked={autoSave}
            onChange={() => setAutoSave(!autoSave)}
            colorScheme="green"
          />
        </FormControl>
        
        <Text fontSize="sm" color={useColorModeValue("gray.500", "gray.400")}>
          When auto-save is enabled, your dashboard selection will be remembered for your next visit.
        </Text>
        
        <Button 
          colorScheme="green" 
          onClick={savePreferences}
          alignSelf="flex-start"
          mt={2}
        >
          Save Preferences
        </Button>
      </VStack>
    </Box>
  );
};

export default UserDashboardPreferences;