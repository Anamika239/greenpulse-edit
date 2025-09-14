import axios from 'axios';

class BuildingDataService {
  constructor() {
    this.baseURL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';
  }

  // Get all buildings
  async getAllBuildings() {
    try {
      const response = await axios.get(`${this.baseURL}/buildings/buildings`);
      return response.data;
    } catch (error) {
      console.error('Error fetching buildings:', error);
      return [];
    }
  }

  // Get building by ID
  async getBuildingById(buildingId) {
    try {
      const response = await axios.get(`${this.baseURL}/buildings/buildings/${buildingId}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching building ${buildingId}:`, error);
      return null;
    }
  }

  // Get buildings by institute
  async getBuildingsByInstitute(instituteId) {
    try {
      const response = await axios.get(`${this.baseURL}/buildings/buildings/institute/${instituteId}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching buildings for institute ${instituteId}:`, error);
      return [];
    }
  }

  // Update user's building information
  async updateUserBuilding(userId, buildingId) {
    try {
      const response = await axios.put(`${this.baseURL}/buildings/users/${userId}/building`, { buildingId });
      return response.data;
    } catch (error) {
      console.error('Error updating user building:', error);
      throw error;
    }
  }

  // Get user with building information
  async getUserWithBuilding(userId) {
    try {
      const response = await axios.get(`${this.baseURL}/buildings/users/${userId}/building`);
      return response.data;
    } catch (error) {
      console.error('Error fetching user with building:', error);
      return { user: null, building: null };
    }
  }
}

export default new BuildingDataService();