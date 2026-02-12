import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Debt } from '../types/debt';
import { calculatePaymentSummary, formatCurrency, formatDate } from '../utils/debtCalculation';

interface DebtListProps {
  debts: Debt[];
  onSelectDebt: (debt: Debt) => void;
  onDeleteDebt: (debtId: string) => void;
}

const DebtList: React.FC<DebtListProps> = ({ debts, onSelectDebt, onDeleteDebt }) => {
  const handleDelete = (debt: Debt) => {
    Alert.alert(
      '削除確認',
      `「${debt.name}」を削除してもよろしいですか？`,
      [
        { text: 'キャンセル', style: 'cancel' },
        {
          text: '削除',
          style: 'destructive',
          onPress: () => onDeleteDebt(debt.id),
        },
      ]
    );
  };

  const renderDebtItem = ({ item }: { item: Debt }) => {
    const summary = calculatePaymentSummary(item);

    return (
      <TouchableOpacity
        style={styles.debtCard}
        onPress={() => onSelectDebt(item)}
        onLongPress={() => handleDelete(item)}
      >
        <View style={styles.debtHeader}>
          <Text style={styles.debtName}>{item.name}</Text>
          <Text style={styles.debtBalance}>{formatCurrency(item.principal)}</Text>
        </View>

        <View style={styles.debtDetails}>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>年利</Text>
            <Text style={styles.detailValue}>{item.annualRate}%</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>毎月の返済額</Text>
            <Text style={styles.detailValue}>{formatCurrency(item.monthlyPayment)}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>完済予定</Text>
            <Text style={styles.detailValue}>{formatDate(summary.completionDate)}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>残り期間</Text>
            <Text style={styles.detailValue}>{summary.totalMonths}ヶ月</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>総支払利息</Text>
            <Text style={[styles.detailValue, styles.interestValue]}>
              {formatCurrency(summary.totalInterest)}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  if (debts.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>借金データがありません</Text>
        <Text style={styles.emptySubText}>下のボタンから追加してください</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={debts}
      renderItem={renderDebtItem}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.listContainer}
    />
  );
};

const styles = StyleSheet.create({
  listContainer: {
    padding: 16,
  },
  debtCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  debtHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    paddingBottom: 8,
  },
  debtName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  debtBalance: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#d32f2f',
  },
  debtDetails: {
    gap: 8,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: 14,
    color: '#666',
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  interestValue: {
    color: '#ff6b6b',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#666',
    marginBottom: 8,
  },
  emptySubText: {
    fontSize: 14,
    color: '#999',
  },
});

export default DebtList;
