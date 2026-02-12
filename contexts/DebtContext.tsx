import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Debt } from '../types/debt';
import { loadDebts, saveDebts, addDebt as addDebtToStorage, updateDebt as updateDebtToStorage, deleteDebt as deleteDebtFromStorage } from '../utils/storage';

interface DebtContextType {
  debts: Debt[];
  loading: boolean;
  addDebt: (debt: Debt) => Promise<void>;
  updateDebt: (debt: Debt) => Promise<void>;
  deleteDebt: (debtId: string) => Promise<void>;
  refreshDebts: () => Promise<void>;
}

const DebtContext = createContext<DebtContextType | undefined>(undefined);

interface DebtProviderProps {
  children: ReactNode;
}

export const DebtProvider: React.FC<DebtProviderProps> = ({ children }) => {
  const [debts, setDebts] = useState<Debt[]>([]);
  const [loading, setLoading] = useState(true);

  const refreshDebts = async () => {
    setLoading(true);
    try {
      const loadedDebts = await loadDebts();
      setDebts(loadedDebts);
    } catch (error) {
      console.error('Error refreshing debts:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshDebts();
  }, []);

  const addDebt = async (debt: Debt) => {
    try {
      const updatedDebts = await addDebtToStorage(debt);
      setDebts(updatedDebts);
    } catch (error) {
      console.error('Error adding debt:', error);
      throw error;
    }
  };

  const updateDebt = async (debt: Debt) => {
    try {
      const updatedDebts = await updateDebtToStorage(debt);
      setDebts(updatedDebts);
    } catch (error) {
      console.error('Error updating debt:', error);
      throw error;
    }
  };

  const deleteDebt = async (debtId: string) => {
    try {
      const updatedDebts = await deleteDebtFromStorage(debtId);
      setDebts(updatedDebts);
    } catch (error) {
      console.error('Error deleting debt:', error);
      throw error;
    }
  };

  return (
    <DebtContext.Provider value={{ debts, loading, addDebt, updateDebt, deleteDebt, refreshDebts }}>
      {children}
    </DebtContext.Provider>
  );
};

export const useDebts = () => {
  const context = useContext(DebtContext);
  if (context === undefined) {
    throw new Error('useDebts must be used within a DebtProvider');
  }
  return context;
};
