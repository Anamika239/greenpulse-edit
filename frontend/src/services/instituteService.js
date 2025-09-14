import axios from 'axios';

class InstituteService {
  constructor() {
    this.baseURL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';
  }

  // Get all institutes
  async getAllInstitutes() {
    try {
      const response = await axios.get(`${this.baseURL}/buildings/institutes`);
      return response.data;
    } catch (error) {
      console.error('Error fetching institutes:', error);
      return [];
    }
  }

  // Get institute by ID
  async getInstituteById(instituteId) {
    try {
      const response = await axios.get(`${this.baseURL}/buildings/institutes/${instituteId}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching institute ${instituteId}:`, error);
      return null;
    }
  }
}

export default new InstituteService();