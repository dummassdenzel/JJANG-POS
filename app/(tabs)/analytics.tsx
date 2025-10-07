import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { MOCKUP_PRODUCTS, MOCKUP_SALES } from '@/constants/mockupData';
import React from 'react';
import { Dimensions, ScrollView, StyleSheet } from 'react-native';

const { width } = Dimensions.get('window');

export default function AnalyticsScreen() {
  // Calculate analytics data from mockup sales
  const totalSales = MOCKUP_SALES.reduce((sum, sale) => sum + sale.total, 0);
  const totalTransactions = MOCKUP_SALES.length;
  const averageTransaction = totalSales / totalTransactions;

  // Get top selling items
  const itemSales: { [key: string]: { product: any; quantity: number; revenue: number } } = {};
  MOCKUP_SALES.forEach(sale => {
    sale.items.forEach(item => {
      const key = item.product.id;
      if (itemSales[key]) {
        itemSales[key].quantity += item.quantity;
        itemSales[key].revenue += item.total;
      } else {
        itemSales[key] = {
          product: item.product,
          quantity: item.quantity,
          revenue: item.total
        };
      }
    });
  });

  const topSellingItems = Object.values(itemSales)
    .sort((a, b) => b.quantity - a.quantity)
    .slice(0, 5);

  // Get sales by payment method
  const paymentMethods = MOCKUP_SALES.reduce((acc, sale) => {
    acc[sale.paymentMethod] = (acc[sale.paymentMethod] || 0) + sale.total;
    return acc;
  }, {} as { [key: string]: number });

  // Get sales by hour (mockup data)
  const hourlySales = [
    { hour: '9AM', sales: 45.50 },
    { hour: '10AM', sales: 78.25 },
    { hour: '11AM', sales: 120.75 },
    { hour: '12PM', sales: 156.30 },
    { hour: '1PM', sales: 98.45 },
    { hour: '2PM', sales: 67.80 },
    { hour: '3PM', sales: 89.20 },
    { hour: '4PM', sales: 134.60 },
    { hour: '5PM', sales: 178.90 },
    { hour: '6PM', sales: 203.40 },
  ];

  const maxHourlySales = Math.max(...hourlySales.map(h => h.sales));

  return (
    <ThemedView style={styles.container}>
      {/* Header */}
      <ThemedView style={styles.header}>
        <ThemedText type="title" style={styles.headerTitle}>Analytics Dashboard</ThemedText>
        <ThemedText type="subtitle" style={styles.headerSubtitle}>JJANG Korean Mart</ThemedText>
      </ThemedView>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Key Metrics */}
        <ThemedView style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>Today's Overview</ThemedText>
          <ThemedView style={styles.metricsGrid}>
            <ThemedView style={styles.metricCard}>
              <ThemedText style={styles.metricValue}>${totalSales.toFixed(2)}</ThemedText>
              <ThemedText style={styles.metricLabel}>Total Sales</ThemedText>
            </ThemedView>
            <ThemedView style={styles.metricCard}>
              <ThemedText style={styles.metricValue}>{totalTransactions}</ThemedText>
              <ThemedText style={styles.metricLabel}>Transactions</ThemedText>
            </ThemedView>
            <ThemedView style={styles.metricCard}>
              <ThemedText style={styles.metricValue}>${averageTransaction.toFixed(2)}</ThemedText>
              <ThemedText style={styles.metricLabel}>Avg. Transaction</ThemedText>
            </ThemedView>
            <ThemedView style={styles.metricCard}>
              <ThemedText style={styles.metricValue}>₩{Math.round(totalSales * 1300)}</ThemedText>
              <ThemedText style={styles.metricLabel}>KRW Equivalent</ThemedText>
            </ThemedView>
          </ThemedView>
        </ThemedView>

        {/* Top Selling Items */}
        <ThemedView style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>Top Selling Items</ThemedText>
          <ThemedView style={styles.itemsList}>
            {topSellingItems.map((item, index) => (
              <ThemedView key={item.product.id} style={styles.itemRow}>
                <ThemedView style={styles.itemInfo}>
                  <ThemedText style={styles.itemEmoji}>{item.product.image}</ThemedText>
                  <ThemedView style={styles.itemDetails}>
                    <ThemedText style={styles.itemName} numberOfLines={1}>
                      {item.product.nameKorean}
                    </ThemedText>
                    <ThemedText style={styles.itemNameEnglish} numberOfLines={1}>
                      {item.product.name}
                    </ThemedText>
                  </ThemedView>
                </ThemedView>
                <ThemedView style={styles.itemStats}>
                  <ThemedText style={styles.itemQuantity}>{item.quantity} sold</ThemedText>
                  <ThemedText style={styles.itemRevenue}>${item.revenue.toFixed(2)}</ThemedText>
                </ThemedView>
              </ThemedView>
            ))}
          </ThemedView>
        </ThemedView>

        {/* Payment Methods */}
        <ThemedView style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>Sales by Payment Method</ThemedText>
          <ThemedView style={styles.paymentMethods}>
            {Object.entries(paymentMethods).map(([method, amount]) => (
              <ThemedView key={method} style={styles.paymentMethod}>
                <ThemedText style={styles.paymentMethodName}>
                  {method === 'cash' ? '💵 Cash' : 
                   method === 'gcash' ? '📱 GCash' : '📱 QR Scan'}
                </ThemedText>
                <ThemedText style={styles.paymentMethodAmount}>
                  ${amount.toFixed(2)}
                </ThemedText>
                <ThemedText style={styles.paymentMethodPercent}>
                  {((amount / totalSales) * 100).toFixed(1)}%
                </ThemedText>
              </ThemedView>
            ))}
          </ThemedView>
        </ThemedView>

        {/* Hourly Sales Chart */}
        <ThemedView style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>Hourly Sales Trend</ThemedText>
          <ThemedView style={styles.chartContainer}>
            {hourlySales.map((hour, index) => (
              <ThemedView key={hour.hour} style={styles.chartBar}>
                <ThemedView
                  style={[
                    styles.chartBarFill,
                    { height: (hour.sales / maxHourlySales) * 100 }
                  ]}
                />
                <ThemedText style={styles.chartLabel}>{hour.hour}</ThemedText>
                <ThemedText style={styles.chartValue}>${hour.sales.toFixed(0)}</ThemedText>
              </ThemedView>
            ))}
          </ThemedView>
        </ThemedView>

        {/* Category Performance */}
        <ThemedView style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>Category Performance</ThemedText>
          <ThemedView style={styles.categoryStats}>
            {['김치류', '라면/면류', '음료', '과자/스낵'].map(category => {
              const categoryItems = MOCKUP_PRODUCTS.filter(p => p.category === category);
              const categorySales = MOCKUP_SALES.reduce((sum, sale) => {
                return sum + sale.items
                  .filter(item => item.product.category === category)
                  .reduce((itemSum, item) => itemSum + item.total, 0);
              }, 0);
              
              return (
                <ThemedView key={category} style={styles.categoryCard}>
                  <ThemedText style={styles.categoryName}>{category}</ThemedText>
                  <ThemedText style={styles.categorySales}>${categorySales.toFixed(2)}</ThemedText>
                  <ThemedText style={styles.categoryItems}>{categoryItems.length} items</ThemedText>
                </ThemedView>
              );
            })}
          </ThemedView>
        </ThemedView>

        {/* Recent Transactions */}
        <ThemedView style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>Recent Transactions</ThemedText>
          <ThemedView style={styles.transactionsList}>
            {MOCKUP_SALES.slice(0, 5).map(sale => (
              <ThemedView key={sale.id} style={styles.transactionRow}>
                <ThemedView style={styles.transactionInfo}>
                  <ThemedText style={styles.transactionId}>#{sale.id}</ThemedText>
                  <ThemedText style={styles.transactionTime}>
                    {sale.timestamp.toLocaleTimeString()}
                  </ThemedText>
                  <ThemedText style={styles.transactionCashier}>
                    Cashier: {sale.cashier}
                  </ThemedText>
                </ThemedView>
                <ThemedView style={styles.transactionDetails}>
                  <ThemedText style={styles.transactionAmount}>
                    ${sale.total.toFixed(2)}
                  </ThemedText>
                  <ThemedText style={styles.transactionMethod}>
                    {sale.paymentMethod.toUpperCase()}
                  </ThemedText>
                  <ThemedText style={styles.transactionItems}>
                    {sale.items.length} items
                  </ThemedText>
                </ThemedView>
              </ThemedView>
            ))}
          </ThemedView>
        </ThemedView>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 20,
    paddingTop: 60,
    backgroundColor: '#2c3e50',
    alignItems: 'center',
  },
  headerTitle: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    color: '#ecf0f1',
    fontSize: 14,
    marginTop: 4,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#2c3e50',
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  metricCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    width: '48%',
    marginBottom: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  metricValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#27ae60',
    marginBottom: 4,
  },
  metricLabel: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  itemsList: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  itemInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  itemEmoji: {
    fontSize: 24,
    marginRight: 12,
  },
  itemDetails: {
    flex: 1,
  },
  itemName: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  itemNameEnglish: {
    fontSize: 12,
    color: '#666',
  },
  itemStats: {
    alignItems: 'flex-end',
  },
  itemQuantity: {
    fontSize: 12,
    color: '#666',
    marginBottom: 2,
  },
  itemRevenue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#27ae60',
  },
  paymentMethods: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  paymentMethod: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  paymentMethodName: {
    fontSize: 16,
    fontWeight: 'bold',
    flex: 1,
  },
  paymentMethodAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#27ae60',
    marginRight: 12,
  },
  paymentMethodPercent: {
    fontSize: 14,
    color: '#666',
    minWidth: 40,
    textAlign: 'right',
  },
  chartContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    height: 200,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  chartBar: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'flex-end',
  },
  chartBarFill: {
    backgroundColor: '#3498db',
    width: 20,
    borderRadius: 10,
    marginBottom: 8,
  },
  chartLabel: {
    fontSize: 10,
    color: '#666',
    marginBottom: 2,
  },
  chartValue: {
    fontSize: 8,
    color: '#666',
  },
  categoryStats: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  categoryCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    width: '48%',
    marginBottom: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  categoryName: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  categorySales: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#27ae60',
    marginBottom: 4,
  },
  categoryItems: {
    fontSize: 12,
    color: '#666',
  },
  transactionsList: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  transactionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  transactionInfo: {
    flex: 1,
  },
  transactionId: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  transactionTime: {
    fontSize: 12,
    color: '#666',
    marginBottom: 2,
  },
  transactionCashier: {
    fontSize: 12,
    color: '#666',
  },
  transactionDetails: {
    alignItems: 'flex-end',
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#27ae60',
    marginBottom: 2,
  },
  transactionMethod: {
    fontSize: 12,
    color: '#666',
    marginBottom: 2,
  },
  transactionItems: {
    fontSize: 12,
    color: '#666',
  },
});
