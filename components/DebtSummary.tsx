import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Debt } from '../types/debt';
import { calculatePaymentSummary, formatCurrency } from '../utils/debtCalculation';

interface DebtSummaryProps {
  debts: Debt[];
}

const DebtSummary: React.FC<DebtSummaryProps> = ({ debts }) => {
  if (debts.length === 0) {
    return null;
  }

  const totalPrincipal = debts.reduce((sum, debt) => sum + debt.principal, 0);
  const totalMonthlyPayment = debts.reduce((sum, debt) => sum + debt.monthlyPayment, 0);

  let totalInterest = 0;
  let totalMonthlyInterest = 0;

  debts.forEach((debt) => {
    const summary = calculatePaymentSummary(debt);
    totalInterest += summary.totalInterest;
    if (summary.monthlyPayments.length > 0) {
      totalMonthlyInterest += summary.monthlyPayments[0].interest;
    }
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>全体サマリー</Text>

      <View style={styles.summaryGrid}>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryLabel}>総借金残高</Text>
          <Text style={[styles.summaryValue, styles.principalValue]}>
            {formatCurrency(totalPrincipal)}
          </Text>
        </View>

        <View style={styles.summaryItem}>
          <Text style={styles.summaryLabel}>毎月の総返済額</Text>
          <Text style={styles.summaryValue}>
            {formatCurrency(totalMonthlyPayment)}
          </Text>
        </View>

        <View style={styles.summaryItem}>
          <Text style={styles.summaryLabel}>今月の利息支払額</Text>
          <Text style={[styles.summaryValue, styles.interestValue]}>
            {formatCurrency(totalMonthlyInterest)}
          </Text>
        </View>

        <View style={styles.summaryItem}>
          <Text style={styles.summaryLabel}>総支払利息（予定）</Text>
          <Text style={[styles.summaryValue, styles.interestValue]}>
            {formatCurrency(totalInterest)}
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    margin: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  summaryGrid: {
    gap: 12,
  },
  summaryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  summaryLabel: {
    fontSize: 14,
    color: '#666',
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  principalValue: {
    color: '#d32f2f',
    fontSize: 18,
  },
  interestValue: {
    color: '#ff6b6b',
  },
});

export default DebtSummary;
