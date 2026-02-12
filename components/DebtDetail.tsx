import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
} from 'react-native';
import { LineChart, BarChart } from 'react-native-chart-kit';
import { Debt } from '../types/debt';
import { calculatePaymentSummary, formatCurrency, formatDate } from '../utils/debtCalculation';

interface DebtDetailProps {
  debt: Debt;
}

const DebtDetail: React.FC<DebtDetailProps> = ({ debt }) => {
  const summary = calculatePaymentSummary(debt);
  const screenWidth = Dimensions.get('window').width;

  // 最大12ヶ月分のデータを表示（グラフが見やすいように）
  const displayMonths = Math.min(12, summary.monthlyPayments.length);
  const displayData = summary.monthlyPayments.slice(0, displayMonths);

  // 残高推移のデータ
  const balanceData = {
    labels: displayData.map((_, i) => `${i + 1}月`),
    datasets: [
      {
        data: [debt.principal, ...displayData.map((p) => p.balance)],
        color: (opacity = 1) => `rgba(211, 47, 47, ${opacity})`,
        strokeWidth: 2,
      },
    ],
  };

  // 利息vs元本の内訳データ
  const paymentBreakdownData = {
    labels: displayData.map((_, i) => `${i + 1}`),
    datasets: [
      {
        data: displayData.map((p) => p.interest),
        color: (opacity = 1) => `rgba(255, 107, 107, ${opacity})`,
      },
      {
        data: displayData.map((p) => p.principalPayment),
        color: (opacity = 1) => `rgba(33, 150, 243, ${opacity})`,
      },
    ],
    legend: ['利息', '元本'],
  };

  const chartConfig = {
    backgroundGradientFrom: '#fff',
    backgroundGradientTo: '#fff',
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
    style: {
      borderRadius: 16,
    },
    propsForDots: {
      r: '4',
      strokeWidth: '2',
    },
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.debtName}>{debt.name}</Text>
        <Text style={styles.debtBalance}>{formatCurrency(debt.principal)}</Text>
      </View>

      <View style={styles.infoSection}>
        <Text style={styles.sectionTitle}>基本情報</Text>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>年利</Text>
          <Text style={styles.infoValue}>{debt.annualRate}%</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>毎月の返済額</Text>
          <Text style={styles.infoValue}>{formatCurrency(debt.monthlyPayment)}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>完済予定日</Text>
          <Text style={styles.infoValue}>{formatDate(summary.completionDate)}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>完済までの期間</Text>
          <Text style={styles.infoValue}>{summary.totalMonths}ヶ月</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>総支払利息</Text>
          <Text style={[styles.infoValue, styles.interestValue]}>
            {formatCurrency(summary.totalInterest)}
          </Text>
        </View>
      </View>

      <View style={styles.chartSection}>
        <Text style={styles.sectionTitle}>残高推移（{displayMonths}ヶ月分）</Text>
        <LineChart
          data={balanceData}
          width={screenWidth - 32}
          height={220}
          chartConfig={chartConfig}
          bezier
          style={styles.chart}
          yAxisLabel="¥"
          yAxisSuffix=""
          formatYLabel={(value) => {
            const num = parseFloat(value);
            if (num >= 1000000) {
              return `${(num / 1000000).toFixed(1)}M`;
            } else if (num >= 1000) {
              return `${(num / 1000).toFixed(0)}K`;
            }
            return num.toFixed(0);
          }}
        />
      </View>

      <View style={styles.chartSection}>
        <Text style={styles.sectionTitle}>返済内訳（{displayMonths}ヶ月分）</Text>
        <View style={styles.legendContainer}>
          <View style={styles.legendItem}>
            <View style={[styles.legendColor, { backgroundColor: '#ff6b6b' }]} />
            <Text style={styles.legendText}>利息</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendColor, { backgroundColor: '#2196F3' }]} />
            <Text style={styles.legendText}>元本</Text>
          </View>
        </View>
        <BarChart
          data={paymentBreakdownData}
          width={screenWidth - 32}
          height={220}
          chartConfig={chartConfig}
          style={styles.chart}
          yAxisLabel="¥"
          yAxisSuffix=""
          formatYLabel={(value) => {
            const num = parseFloat(value);
            if (num >= 1000) {
              return `${(num / 1000).toFixed(0)}K`;
            }
            return num.toFixed(0);
          }}
          showBarTops={false}
          withInnerLines={false}
        />
      </View>

      <View style={styles.tableSection}>
        <Text style={styles.sectionTitle}>返済計画（全{summary.totalMonths}ヶ月）</Text>
        <View style={styles.tableHeader}>
          <Text style={[styles.tableHeaderText, styles.monthColumn]}>月</Text>
          <Text style={[styles.tableHeaderText, styles.balanceColumn]}>残高</Text>
          <Text style={[styles.tableHeaderText, styles.interestColumn]}>利息</Text>
          <Text style={[styles.tableHeaderText, styles.principalColumn]}>元本</Text>
        </View>
        {summary.monthlyPayments.map((payment) => (
          <View key={payment.month} style={styles.tableRow}>
            <Text style={[styles.tableCell, styles.monthColumn]}>{payment.month}</Text>
            <Text style={[styles.tableCell, styles.balanceColumn]}>
              {formatCurrency(payment.balance)}
            </Text>
            <Text style={[styles.tableCell, styles.interestColumn]}>
              {formatCurrency(payment.interest)}
            </Text>
            <Text style={[styles.tableCell, styles.principalColumn]}>
              {formatCurrency(payment.principalPayment)}
            </Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#fff',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  debtName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  debtBalance: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#d32f2f',
  },
  infoSection: {
    backgroundColor: '#fff',
    margin: 16,
    padding: 16,
    borderRadius: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  infoLabel: {
    fontSize: 14,
    color: '#666',
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  interestValue: {
    color: '#ff6b6b',
  },
  chartSection: {
    backgroundColor: '#fff',
    margin: 16,
    marginTop: 0,
    padding: 16,
    borderRadius: 12,
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
  },
  legendContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
    marginBottom: 8,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  legendColor: {
    width: 16,
    height: 16,
    borderRadius: 4,
  },
  legendText: {
    fontSize: 14,
    color: '#666',
  },
  tableSection: {
    backgroundColor: '#fff',
    margin: 16,
    marginTop: 0,
    padding: 16,
    borderRadius: 12,
    marginBottom: 32,
  },
  tableHeader: {
    flexDirection: 'row',
    borderBottomWidth: 2,
    borderBottomColor: '#333',
    paddingBottom: 8,
    marginBottom: 4,
  },
  tableHeaderText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  tableCell: {
    fontSize: 13,
    color: '#666',
  },
  monthColumn: {
    width: 40,
  },
  balanceColumn: {
    flex: 1,
    textAlign: 'right',
  },
  interestColumn: {
    flex: 1,
    textAlign: 'right',
  },
  principalColumn: {
    flex: 1,
    textAlign: 'right',
  },
});

export default DebtDetail;
