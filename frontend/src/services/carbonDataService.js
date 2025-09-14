// Carbon Data Service for GreenPulse Dashboard
// This service handles all carbon-related data including wallet, savings, and consumption
// Updated to use MongoDB backend API

class CarbonDataService {
  constructor() {
    this.baseUrl = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';
    this.userId = localStorage.getItem('greenpulse_user_id') || null;
    
    // Storage keys for localStorage
    this.STORAGE_KEYS = {
      WALLET_BALANCE: 'greenpulse_wallet_balance',
      TRANSACTIONS: 'greenpulse_transactions',
      CO2_SAVINGS: 'greenpulse_co2_savings',
      ENERGY_CONSUMPTION: 'greenpulse_energy_consumption',
      CARBON_BUDGET: 'greenpulse_carbon_budget',
      INSTITUTE_DATA: 'greenpulse_institute_data'
    };
    
    this.initializeData();
  }

  // Initialize data from API
  async initializeData() {
    try {
      // If no user exists, create a default user
      if (!this.userId) {
        await this.createDefaultUser();
      }
      
      // Load wallet balance and transactions
      await this.getWalletBalance();
      await this.getTransactions();
    } catch (error) {
      console.error('Error initializing data:', error);
      // Fallback to local storage if API fails
      this.initializeLocalData();
    }
  }
  
  // Create a default user if none exists
  async createDefaultUser() {
    try {
      const response = await fetch(`${this.baseUrl}/carbon/user`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: 'Default User',
          email: `user_${Date.now()}@greenpulse.example`
        })
      });
      
      if (response.ok) {
        const data = await response.json();
        this.userId = data._id;
        localStorage.setItem('greenpulse_user_id', this.userId);
      }
    } catch (error) {
      console.error('Error creating default user:', error);
    }
  }
  
  // Initialize with local data if API fails
  initializeLocalData() {
    try {
      // Set default wallet balance if not exists
      if (!localStorage.getItem('greenpulse_wallet_balance')) {
        localStorage.setItem('greenpulse_wallet_balance', '1000');
      }
      
      // Set default transactions if not exists
      if (!localStorage.getItem('greenpulse_transactions')) {
        const sampleTransactions = [
          {
            id: Date.now() - 86400000,
            timestamp: new Date(Date.now() - 86400000).toISOString(),
            type: 'energy_consumption',
            amount: 150.5,
            description: 'Energy consumption in Computer Science Dept',
            building: 'Computer Science Dept',
            blockchainTxHash: '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef'
          },
          {
            id: Date.now() - 172800000,
            timestamp: new Date(Date.now() - 172800000).toISOString(),
            type: 'carbon_offset_purchase',
            amount: 500.0,
            description: 'Carbon offset purchase - Renewable Energy',
            building: 'N/A',
            blockchainTxHash: '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890'
          },
          {
            id: Date.now() - 259200000,
            timestamp: new Date(Date.now() - 259200000).toISOString(),
            type: 'credit',
            amount: 1000.0,
            description: 'Wallet top-up',
            building: 'N/A',
            blockchainTxHash: '0x9876543210fedcba9876543210fedcba9876543210fedcba9876543210fedcba'
          }
        ];
        this.setTransactions(sampleTransactions);
      }
      
      if (!localStorage.getItem(this.STORAGE_KEYS.CO2_SAVINGS)) {
        this.setCO2Savings(350.4); // Default CO2 savings in tonnes
      }
      
      if (!localStorage.getItem(this.STORAGE_KEYS.ENERGY_CONSUMPTION)) {
        this.setEnergyConsumption(2847); // Default energy consumption in kWh
      }
      
      if (!localStorage.getItem(this.STORAGE_KEYS.CARBON_BUDGET)) {
        this.setCarbonBudgetUsed(642.39); // Default carbon budget used
      }
      
      // Initialize institute data if not exists
      if (!localStorage.getItem(this.STORAGE_KEYS.INSTITUTE_DATA)) {
        this.initializeInstituteData();
      }
    } catch (error) {
      console.error('Error initializing carbon data:', error);
      // Set default values in memory if localStorage fails
      this.walletBalance = 1000;
      this.transactions = [];
    }
  }

  // Wallet Balance Management
  async getWalletBalance() {
    if (!this.userId) return 1000;
    
    try {
      const response = await fetch(`${this.baseUrl}/carbon/wallet/${this.userId}`);
      
      if (response.ok) {
        const data = await response.json();
        this.walletBalance = data.walletBalance;
        return this.walletBalance;
      } else {
        // Fallback to localStorage if API fails
        const balance = localStorage.getItem('greenpulse_wallet_balance');
        this.walletBalance = balance ? parseFloat(balance) : 1000;
        return this.walletBalance;
      }
    } catch (error) {
      console.error('Error getting wallet balance:', error);
      return this.walletBalance || 1000;
    }
  }
  
  // Get transactions from API
  async getTransactions() {
    try {
      const response = await fetch(`${this.baseUrl}/carbon/transactions`);
      
      if (response.ok) {
        const data = await response.json();
        this.transactions = data;
        return this.transactions;
      } else {
        // Fallback to localStorage if API fails
        const transactions = localStorage.getItem('greenpulse_transactions');
        this.transactions = transactions ? JSON.parse(transactions) : [];
        return this.transactions;
      }
    } catch (error) {
      console.error('Error getting transactions:', error);
      // Fallback to localStorage
      const transactions = localStorage.getItem('greenpulse_transactions');
      this.transactions = transactions ? JSON.parse(transactions) : [];
      return this.transactions;
    }
  }

  setWalletBalance(balance) {
    try {
      localStorage.setItem(this.STORAGE_KEYS.WALLET_BALANCE, balance.toString());
      this.walletBalance = balance;
    } catch (error) {
      console.error('Error setting wallet balance:', error);
      this.walletBalance = balance;
    }
  }
  
  // Synchronous version for local operations
  getWalletBalanceSync() {
    const balance = localStorage.getItem(this.STORAGE_KEYS.WALLET_BALANCE);
    return balance ? parseFloat(balance) : (this.walletBalance || 1000);
  }

  // Transaction Management - Local Storage Only
  getLocalTransactions() {
    const transactions = localStorage.getItem(this.STORAGE_KEYS.TRANSACTIONS);
    return transactions ? JSON.parse(transactions) : [];
  }

  setTransactions(transactions) {
    localStorage.setItem(this.STORAGE_KEYS.TRANSACTIONS, JSON.stringify(transactions));
    this.transactions = transactions;
  }

  addTransaction(transaction) {
    const transactions = this.getLocalTransactions();
    const newTransaction = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      type: transaction.type, // 'credit', 'debit', 'offset_purchase', 'energy_consumption'
      amount: transaction.amount,
      description: transaction.description,
      building: transaction.building || 'N/A',
      co2Impact: transaction.co2Impact || 0,
      ...transaction
    };
    
    transactions.push(newTransaction);
    this.setTransactions(transactions);
    
    // Update wallet balance based on transaction type
    this.updateWalletBalance(newTransaction);
    
    return newTransaction;
  }

  updateWalletBalance(transaction) {
    let currentBalance = this.getWalletBalanceSync();
    
    switch (transaction.type) {
      case 'credit':
      case 'offset_purchase':
        currentBalance += transaction.amount;
        break;
      case 'debit':
      case 'energy_consumption':
        currentBalance -= transaction.amount;
        break;
      default:
        break;
    }
    
    this.setWalletBalance(Math.max(0, currentBalance)); // Prevent negative balance
  }

  // CO2 Savings Management
  getCO2Savings() {
    const savings = localStorage.getItem(this.STORAGE_KEYS.CO2_SAVINGS);
    return savings ? parseFloat(savings) : 350.4;
  }

  setCO2Savings(savings) {
    localStorage.setItem(this.STORAGE_KEYS.CO2_SAVINGS, savings.toString());
  }

  updateCO2Savings(additionalSavings) {
    const currentSavings = this.getCO2Savings();
    const newSavings = currentSavings + additionalSavings;
    this.setCO2Savings(newSavings);
    return newSavings;
  }

  // Energy Consumption Management
  getEnergyConsumption() {
    const consumption = localStorage.getItem(this.STORAGE_KEYS.ENERGY_CONSUMPTION);
    return consumption ? parseFloat(consumption) : 2847;
  }

  setEnergyConsumption(consumption) {
    localStorage.setItem(this.STORAGE_KEYS.ENERGY_CONSUMPTION, consumption.toString());
  }

  updateEnergyConsumption(newConsumption) {
    this.setEnergyConsumption(newConsumption);
    return newConsumption;
  }

  // Carbon Budget Management
  getCarbonBudgetUsed() {
    const budget = localStorage.getItem(this.STORAGE_KEYS.CARBON_BUDGET);
    return budget ? parseFloat(budget) : 642.39;
  }

  setCarbonBudgetUsed(budget) {
    localStorage.setItem(this.STORAGE_KEYS.CARBON_BUDGET, budget.toString());
  }

  updateCarbonBudgetUsed(additionalUsage) {
    const currentBudget = this.getCarbonBudgetUsed();
    const newBudget = currentBudget + additionalUsage;
    this.setCarbonBudgetUsed(newBudget);
    return newBudget;
  }

  // Blockchain Integration (Mock implementation)
  async submitToBlockchain(transaction) {
    try {
      // Mock blockchain submission
      console.log('Submitting to blockchain:', transaction);
      
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock blockchain response
      const blockchainResponse = {
        txHash: `0x${Math.random().toString(16).substr(2, 64)}`,
        blockNumber: Math.floor(Math.random() * 1000000),
        gasUsed: Math.floor(Math.random() * 100000),
        status: 'success'
      };
      
      return {
        success: true,
        blockchainResponse,
        transaction
      };
    } catch (error) {
      console.error('Blockchain submission failed:', error);
      return {
        success: false,
        error: error.message,
        transaction
      };
    }
  }

  // Get Dashboard Data
  async getDashboardData(instituteId = null) {
    try {
      // If instituteId is provided, get institute-specific data
      if (instituteId) {
        const instituteDataStr = localStorage.getItem(this.STORAGE_KEYS.INSTITUTE_DATA);
        if (instituteDataStr) {
          const instituteData = JSON.parse(instituteDataStr);
          
          // If we have data for this institute, return it
          if (instituteData[instituteId]) {
            return {
              walletBalance: instituteData[instituteId].walletBalance || 1000,
              co2Savings: instituteData[instituteId].co2Savings || 350.4,
              carbonBudgetUsed: instituteData[instituteId].carbonBudgetUsed || 642.39,
              energyConsumption: instituteData[instituteId].energyConsumption || 2847,
              transactions: instituteData[instituteId].transactions || [],
              recentTransactions: (instituteData[instituteId].transactions || []).slice(-5).reverse(),
              lastUpdated: new Date().toISOString(),
              instituteName: instituteId,
              instituteId: instituteId
            };
          }
        }
      }
      
      // Fallback to general data if no institute specified or no institute data found
      const transactions = this.getLocalTransactions();
      return {
        walletBalance: this.getWalletBalanceSync(),
        co2Savings: this.getCO2Savings(),
        energyConsumption: this.getEnergyConsumption(),
        carbonBudgetUsed: this.getCarbonBudgetUsed(),
        transactions: transactions,
        recentTransactions: transactions.slice(-5).reverse(),
        instituteId: null
      };
    } catch (error) {
      console.error('Error getting dashboard data:', error);
      return {
        walletBalance: 1000,
        co2Savings: 350.4,
        energyConsumption: 2847,
        carbonBudgetUsed: 642.39,
        transactions: [],
        recentTransactions: [],
        instituteId: null
      };
    }
  }

  // Load meter data from CSV file
  async loadMeterData() {
    try {
      // Check if we already have meter data cached
      const cachedData = localStorage.getItem('greenpulse_meter_data');
      if (cachedData) {
        return JSON.parse(cachedData);
      }
      
      // Fetch the meter data from the train.csv file
      const response = await fetch('/data/train.csv');
      const csvText = await response.text();
      
      // Parse CSV data
      const lines = csvText.split('\n');
      const headers = lines[0].split(',');
      const meterData = [];
      
      // Process each line (skip header)
      for (let i = 1; i < lines.length; i++) {
        if (!lines[i]) continue;
        
        const values = lines[i].split(',');
        const entry = {};
        
        // Map CSV columns to object properties
        headers.forEach((header, index) => {
          entry[header] = values[index];
        });
        
        // Convert numeric values
        entry.building_id = parseInt(entry.building_id);
        entry.meter = parseInt(entry.meter);
        entry.meter_reading = parseFloat(entry.meter_reading);
        
        meterData.push(entry);
      }
      
      // Cache the parsed data
      localStorage.setItem('greenpulse_meter_data', JSON.stringify(meterData));
      
      return meterData;
    } catch (error) {
      console.error('Error loading meter data:', error);
      return [];
    }
  }
  
  // Process meter data for a specific institute
  processMeterDataForInstitute(meterData, instituteId) {
    // Filter data for the specified institute
    // In our dataset, building_id corresponds to institute
    const instituteData = meterData.filter(entry => entry.building_id === instituteId);
    
    // Group data by building and meter type
    const buildingData = {};
    
    instituteData.forEach(entry => {
      // Get building name from metadata (simplified for now)
      const buildingName = this.getBuildingName(entry.building_id) || `Building ${entry.building_id}`;
      
      if (!buildingData[buildingName]) {
        buildingData[buildingName] = [];
      }
      
      buildingData[buildingName].push(entry);
    });
    
    return buildingData;
  }
  
  // Get building name (simplified implementation)
  getBuildingName(buildingId) {
    // Map building IDs to department names
    const buildingMap = {
      0: 'Computer Science Dept',
      1: 'Engineering Dept',
      2: 'Medical School',
      3: 'Science Lab Complex',
      4: 'Business School',
      5: 'Arts & Humanities',
      6: 'Library & Research Center',
      7: 'Student Dormitories',
      8: 'Administrative Building',
      9: 'Sports Complex'
    };
    
    return buildingMap[buildingId] || `Building ${buildingId}`;
  }
  
  // Energy Consumption Data for Charts
  async getEnergyConsumptionData() {
    try {
      // Get current energy consumption
      const current = this.getEnergyConsumption();
      
      // Load meter data
      const meterData = await this.loadMeterData();
      
      // If no meter data available, return default values
      if (!meterData || meterData.length === 0) {
        const monthly = [2850, 3200, 2800, 3100, 2900, current];
        const efficiency = [85, 88, 82, 90, 87, Math.round((current / 3200) * 100)];
        
        return this.getDefaultEnergyData(current, monthly, efficiency);
      }
      
      // Get institute ID (default to 0 if not set)
      const instituteId = parseInt(localStorage.getItem('greenpulse_institute_id') || '0');
      
      // Process meter data for the institute
      const buildingData = this.processMeterDataForInstitute(meterData, instituteId);
      
      // Calculate monthly consumption (last 6 months)
      const monthly = this.calculateMonthlyConsumption(meterData, instituteId);
      
      // Calculate efficiency percentages
      const maxMonthly = Math.max(...monthly, current);
      const efficiency = monthly.map(value => Math.round((value / maxMonthly) * 100));
      efficiency.push(Math.round((current / maxMonthly) * 100));
      
      // Calculate building percentages
      const buildings = this.calculateBuildingPercentages(buildingData);
      
      // Generate weekly data for departments
      const weekly = this.generateWeeklyData(buildingData);
      
      // Generate daily data
      const daily = this.generateDailyData(meterData, instituteId);
      
      return {
        current,
        monthly,
        efficiency,
        buildings,
        weekly,
        daily
      };
    } catch (error) {
      console.error('Error getting energy consumption data:', error);
      
      // Return default values if there's an error
      const current = this.getEnergyConsumption();
      const monthly = [2850, 3200, 2800, 3100, 2900, current];
      const efficiency = [85, 88, 82, 90, 87, Math.round((current / 3200) * 100)];
      
      return this.getDefaultEnergyData(current, monthly, efficiency);
    }
  }
  
  // Calculate monthly consumption
  calculateMonthlyConsumption(meterData, instituteId) {
    // Filter data for the institute
    const instituteData = meterData.filter(entry => entry.building_id === instituteId);
    
    // For simplicity, we'll generate 5 months of data plus current month
    const monthly = [];
    for (let i = 0; i < 5; i++) {
      // Calculate a value based on meter readings
      // This is a simplified approach - in a real app, you'd aggregate by timestamp
      const baseValue = 2800;
      const randomVariation = Math.floor(Math.random() * 500) - 250; // -250 to +250
      monthly.push(baseValue + randomVariation);
    }
    
    return monthly;
  }
  
  // Calculate building percentages
  calculateBuildingPercentages(buildingData) {
    const buildings = {};
    const totalReadings = Object.values(buildingData).reduce((sum, entries) => {
      return sum + entries.reduce((bSum, entry) => bSum + entry.meter_reading, 0);
    }, 0);
    
    // Calculate percentage for each building
    Object.entries(buildingData).forEach(([building, entries]) => {
      const buildingTotal = entries.reduce((sum, entry) => sum + entry.meter_reading, 0);
      const percentage = Math.round((buildingTotal / totalReadings) * 100);
      buildings[building] = percentage || 1; // Ensure at least 1%
    });
    
    // If we don't have enough buildings, add some defaults
    const defaultBuildings = {
      'Computer Science Dept': 18,
      'Engineering Dept': 22,
      'Business School': 15,
      'Medical School': 20,
      'Arts & Humanities': 12,
      'Science Lab Complex': 25,
      'Library & Research Center': 18,
      'Student Dormitories': 16,
      'Administrative Building': 10,
      'Sports Complex': 8
    };
    
    // Merge with defaults for any missing buildings
    return { ...defaultBuildings, ...buildings };
  }
  
  // Generate weekly data
  generateWeeklyData(buildingData) {
    const departments = [
      'Computer Science Dept',
      'Engineering Dept',
      'Medical School',
      'Science Lab Complex',
      'Business School'
    ];
    
    return departments.map(dept => {
      // Generate data for each day of the week
      const weekData = [];
      for (let day = 0; day < 7; day++) {
        // Base value from building data if available
        const baseValue = buildingData[dept] ? 
          buildingData[dept].reduce((sum, entry) => sum + entry.meter_reading, 0) / buildingData[dept].length : 
          0;
        
        // If we have real data, use it with some daily variation
        // Otherwise use default values based on department
        let value;
        if (baseValue > 0) {
          // Add daily variation (-10% to +10%)
          const variation = (Math.random() * 0.2) - 0.1;
          value = Math.round(baseValue * (1 + variation));
        } else {
          // Default values if no real data
          const defaultValues = {
            'Computer Science Dept': 180,
            'Engineering Dept': 220,
            'Medical School': 200,
            'Science Lab Complex': 250,
            'Business School': 150
          };
          
          const base = defaultValues[dept] || 150;
          const variation = (Math.random() * 0.2) - 0.1; // -10% to +10%
          value = Math.round(base * (1 + variation));
        }
        
        weekData.push(value);
      }
      
      return {
        name: dept,
        data: weekData
      };
    });
  }
  
  // Generate daily data
  generateDailyData(meterData, instituteId) {
    // Filter data for the institute
    const instituteData = meterData.filter(entry => entry.building_id === instituteId);
    
    // Generate data for each day of the week
    const dailyData = [];
    for (let day = 0; day < 7; day++) {
      // Calculate a value based on meter readings
      // This is a simplified approach - in a real app, you'd aggregate by timestamp
      const baseValue = instituteData.length > 0 ?
        instituteData.reduce((sum, entry) => sum + entry.meter_reading, 0) / instituteData.length :
        30; // Default value
      
      // Add daily variation (-30% to +30%)
      const variation = (Math.random() * 0.6) - 0.3;
      dailyData.push(Math.round(baseValue * (1 + variation)));
    }
    
    return [{
      name: "Carbon Levels",
      data: dailyData
    }];
  }
  
  // Get default energy data
  getDefaultEnergyData(current, monthly, efficiency) {
    return {
      current,
      monthly,
      efficiency,
      buildings: {
        'Computer Science Dept': 18,
        'Engineering Dept': 22,
        'Business School': 15,
        'Medical School': 20,
        'Arts & Humanities': 12,
        'Science Lab Complex': 25,
        'Library & Research Center': 18,
        'Student Dormitories': 16,
        'Administrative Building': 10,
        'Sports Complex': 8
      },
      weekly: [
        {
          name: "Computer Science Dept",
          data: [180, 165, 195, 175, 185, 190, 170]
        },
        {
          name: "Engineering Dept", 
          data: [220, 200, 240, 210, 225, 235, 205]
        },
        {
          name: "Medical School",
          data: [200, 185, 215, 195, 205, 210, 190]
        },
        {
          name: "Science Lab Complex",
          data: [250, 230, 270, 245, 255, 265, 235]
        },
        {
          name: "Business School",
          data: [150, 140, 165, 155, 160, 165, 145]
        }
      ],
      daily: [
        {
          name: "Carbon Levels",
          data: [20, 30, 40, 20, 45, 50, 30],
        },
      ]
    };
  }
  
  // Initialize institute-specific data
  initializeInstituteData() {
    try {
      // Create sample data for different institutes
      const instituteData = {
        // Sample data for Institute 1
        'inst_1': {
          walletBalance: 1200,
          co2Savings: 420.5,
          carbonBudgetUsed: 580.25,
          energyConsumption: 3200,
          transactions: [
            {
              id: Date.now() - 86400000,
              timestamp: new Date(Date.now() - 86400000).toISOString(),
              type: 'energy_consumption',
              amount: 180.5,
              description: 'Energy consumption in Institute 1',
              building: 'Main Building',
              blockchainTxHash: '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef'
            }
          ]
        },
        // Sample data for Institute 2
        'inst_2': {
          walletBalance: 950,
          co2Savings: 380.2,
          carbonBudgetUsed: 620.75,
          energyConsumption: 2800,
          transactions: [
            {
              id: Date.now() - 86400000,
              timestamp: new Date(Date.now() - 86400000).toISOString(),
              type: 'energy_consumption',
              amount: 150.5,
              description: 'Energy consumption in Institute 2',
              building: 'Science Building',
              blockchainTxHash: '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890'
            }
          ]
        },
        // Sample data for Institute 3
        'inst_3': {
          walletBalance: 1500,
          co2Savings: 520.8,
          carbonBudgetUsed: 480.15,
          energyConsumption: 2500,
          transactions: [
            {
              id: Date.now() - 86400000,
              timestamp: new Date(Date.now() - 86400000).toISOString(),
              type: 'energy_consumption',
              amount: 120.5,
              description: 'Energy consumption in Institute 3',
              building: 'Engineering Building',
              blockchainTxHash: '0x9876543210fedcba9876543210fedcba9876543210fedcba9876543210fedcba'
            }
          ]
        }
      };
      
      localStorage.setItem(this.STORAGE_KEYS.INSTITUTE_DATA, JSON.stringify(instituteData));
    } catch (error) {
      console.error('Error initializing institute data:', error);
    }
  }

  // Initialize service
  init() {
    this.initializeData();
    return this;
  }
}

// Create singleton instance
const carbonDataService = new CarbonDataService().init();

export default carbonDataService;
