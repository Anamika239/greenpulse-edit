import React, { createContext, useContext, useState, useEffect } from 'react';
import instituteService from '../services/instituteService';

const InstituteContext = createContext();

export const useInstitute = () => {
  const context = useContext(InstituteContext);
  if (!context) {
    throw new Error('useInstitute must be used within an InstituteProvider');
  }
  return context;
};

export const InstituteProvider = ({ children }) => {
  const [currentInstitute, setCurrentInstitute] = useState(null);
  const [institutes, setInstitutes] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load institutes data from MongoDB
  useEffect(() => {
    const loadInstitutes = async () => {
      try {
        setLoading(true);
        // Fetch institutes from API (grouped from building_data collection)
        const institutesData = await instituteService.getAllInstitutes();
        
        // Data is already formatted by the backend API
        setInstitutes(institutesData);
        
        // Load current institute from localStorage
        const savedInstitute = localStorage.getItem('greenpulse_current_institute');
        if (savedInstitute) {
          const institute = institutesData.find(inst => inst.id === savedInstitute);
          if (institute) {
            setCurrentInstitute(institute);
          }
        }
      } catch (error) {
        console.error('Error loading institutes:', error);
        // Set empty array if API fails
        setInstitutes([]);
      } finally {
        setLoading(false);
      }
    };

    loadInstitutes();
  }, []);

  // Set current institute
  const selectInstitute = (instituteId) => {
    const institute = institutes.find(inst => inst.id === instituteId);
    if (institute) {
      setCurrentInstitute(institute);
      localStorage.setItem('greenpulse_current_institute', instituteId);
    }
  };

  // Get institute by campus ID
  const getInstituteByCampusId = (campusId) => {
    return institutes.find(inst => inst.campusId === campusId);
  };

  // Get institute statistics
  const getInstituteStats = () => {
    if (!currentInstitute) return null;

    return {
      totalInstitutes: institutes.length,
      currentInstitute: currentInstitute.name,
      campusId: currentInstitute.campusId,
      totalBuildings: currentInstitute.totalBuildings,
      totalStudents: currentInstitute.totalStudents,
      energyCapacity: currentInstitute.energyCapacity,
      carbonBudget: currentInstitute.carbonBudget
    };
  };

  // Update institute data
  const updateInstitute = (instituteId, updates) => {
    setInstitutes(prevInstitutes => 
      prevInstitutes.map(inst => 
        inst.id === instituteId ? { ...inst, ...updates } : inst
      )
    );

    // Update current institute if it's the one being updated
    if (currentInstitute && currentInstitute.id === instituteId) {
      setCurrentInstitute(prev => ({ ...prev, ...updates }));
    }
  };

  // Add new institute (admin function)
  const addInstitute = (instituteData) => {
    const newInstitute = {
      id: `inst_${Date.now()}`,
      ...instituteData,
      established: new Date().getFullYear().toString()
    };
    
    setInstitutes(prevInstitutes => [...prevInstitutes, newInstitute]);
    return newInstitute;
  };

  // Remove institute (admin function)
  const removeInstitute = (instituteId) => {
    setInstitutes(prevInstitutes => 
      prevInstitutes.filter(inst => inst.id !== instituteId)
    );

    // Clear current institute if it's being removed
    if (currentInstitute && currentInstitute.id === instituteId) {
      setCurrentInstitute(null);
      localStorage.removeItem('greenpulse_current_institute');
    }
  };

  const value = {
    currentInstitute,
    institutes,
    loading,
    selectInstitute,
    getInstituteByCampusId,
    getInstituteStats,
    updateInstitute,
    addInstitute,
    removeInstitute
  };

  return (
    <InstituteContext.Provider value={value}>
      {children}
    </InstituteContext.Provider>
  );
};
