import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  StyleSheet,
  View,
  TouchableOpacity,
  Text,
  SafeAreaView,
  Modal,
} from 'react-native';
import { DebtProvider, useDebts } from './contexts/DebtContext';
import DebtList from './components/DebtList';
import DebtForm from './components/DebtForm';
import DebtSummary from './components/DebtSummary';
import DebtDetail from './components/DebtDetail';
import { Debt } from './types/debt';

function MainScreen() {
  const { debts, loading, addDebt, updateDebt, deleteDebt } = useDebts();
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [isDetailVisible, setIsDetailVisible] = useState(false);
  const [selectedDebt, setSelectedDebt] = useState<Debt | undefined>(undefined);

  const handleAddDebt = () => {
    setSelectedDebt(undefined);
    setIsFormVisible(true);
  };

  const handleSelectDebt = (debt: Debt) => {
    setSelectedDebt(debt);
    setIsDetailVisible(true);
  };

  const handleEditDebt = () => {
    setIsDetailVisible(false);
    setIsFormVisible(true);
  };

  const handleCloseDetail = () => {
    setIsDetailVisible(false);
    setSelectedDebt(undefined);
  };

  const handleSaveDebt = async (debt: Debt) => {
    try {
      if (selectedDebt) {
        await updateDebt(debt);
      } else {
        await addDebt(debt);
      }
      setIsFormVisible(false);
      setSelectedDebt(undefined);
    } catch (error) {
      console.error('Error saving debt:', error);
    }
  };

  const handleDeleteDebt = async (debtId: string) => {
    try {
      await deleteDebt(debtId);
    } catch (error) {
      console.error('Error deleting debt:', error);
    }
  };

  const handleCancel = () => {
    setIsFormVisible(false);
    setSelectedDebt(undefined);
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <Text>読み込み中...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>借金管理</Text>
      </View>

      <DebtSummary debts={debts} />

      <View style={styles.content}>
        <DebtList
          debts={debts}
          onSelectDebt={handleSelectDebt}
          onDeleteDebt={handleDeleteDebt}
        />
      </View>

      <TouchableOpacity style={styles.addButton} onPress={handleAddDebt}>
        <Text style={styles.addButtonText}>+ 借金を追加</Text>
      </TouchableOpacity>

      <Modal
        visible={isDetailVisible}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={handleCloseDetail}>
              <Text style={styles.modalHeaderButton}>閉じる</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={handleEditDebt}>
              <Text style={styles.modalHeaderButton}>編集</Text>
            </TouchableOpacity>
          </View>
          {selectedDebt && <DebtDetail debt={selectedDebt} />}
        </SafeAreaView>
      </Modal>

      <Modal
        visible={isFormVisible}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <SafeAreaView style={styles.modalContainer}>
          <DebtForm
            debt={selectedDebt}
            onSave={handleSaveDebt}
            onCancel={handleCancel}
          />
        </SafeAreaView>
      </Modal>

      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <DebtProvider>
      <MainScreen />
    </DebtProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#fff',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  content: {
    flex: 1,
  },
  addButton: {
    backgroundColor: '#2196F3',
    margin: 16,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  modalHeaderButton: {
    fontSize: 16,
    color: '#2196F3',
    fontWeight: '600',
  },
});
