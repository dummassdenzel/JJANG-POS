import PoppinsText from '@/components/PoppinsText';
import { MOCKUP_PRODUCTS, MOCKUP_SALES } from '@/constants/mockupData';
import React from 'react';
import { Dimensions, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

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
    { hour: '9AM', sales: 455.00 },
    { hour: '10AM', sales: 782.50 },
    { hour: '11AM', sales: 1207.50 },
    { hour: '12PM', sales: 1563.00 },
    { hour: '1PM', sales: 984.50 },
    { hour: '2PM', sales: 678.00 },
    { hour: '3PM', sales: 892.00 },
    { hour: '4PM', sales: 1346.00 },
    { hour: '5PM', sales: 1789.00 },
    { hour: '6PM', sales: 2034.00 },
  ];

  const maxHourlySales = Math.max(...hourlySales.map(h => h.sales));

  return (
    <SafeAreaView className="flex-1 bg-gray-50" edges={[]}>
      {/* Header */}
      <View className="bg-yellow-500 pt-10 px-4 py-3">
        <PoppinsText weight="bold" className="text-orange-700 text-3xl text-center">JJANG Analytics</PoppinsText>
        <PoppinsText weight="regular" className="text-orange-700 text-sm text-center">Korean Mart & Restaurant</PoppinsText>
      </View>

      <ScrollView className="flex-1 p-4" showsVerticalScrollIndicator={true}>
        {/* Key Metrics */}
        <View className="mb-6">
          <PoppinsText weight="bold" className="text-lg text-gray-800 mb-4">Today's Overview</PoppinsText>
          <View className="flex-row flex-wrap justify-between">
            <View className="w-[48%] items-center bg-white rounded-lg p-4 mb-3 shadow-sm">
              <PoppinsText weight="bold" className="text-xl text-green-600 mb-1">
                ₱{totalSales.toFixed(2)}
              </PoppinsText>
              <PoppinsText weight="regular" className="text-xs text-gray-500 text-center">Total Sales</PoppinsText>
            </View>
            <View className="w-[48%] items-center bg-white rounded-lg p-4 mb-3 shadow-sm">
              <PoppinsText weight="bold" className="text-xl text-orange-700 mb-1">
                {totalTransactions}
              </PoppinsText>
              <PoppinsText weight="regular" className="text-xs text-gray-500 text-center">Transactions</PoppinsText>
            </View>
            <View className="w-[48%] items-center bg-white rounded-lg p-4 mb-3 shadow-sm">
              <PoppinsText weight="bold" className="text-xl text-green-600 mb-1">
                ₱{averageTransaction.toFixed(2)}
              </PoppinsText>
              <PoppinsText weight="regular" className="text-xs text-gray-500 text-center">Avg. Transaction</PoppinsText>
            </View>
            <View className="w-[48%] items-center bg-white rounded-lg p-4 mb-3 shadow-sm">
              <PoppinsText weight="bold" className="text-xl text-orange-700 mb-1">
                {MOCKUP_PRODUCTS.length}
              </PoppinsText>
              <PoppinsText weight="regular" className="text-xs text-gray-500 text-center">Total Products</PoppinsText>
            </View>
          </View>
        </View>

        {/* Top Selling Items */}
        <View className="mb-6">
          <PoppinsText weight="bold" className="text-lg text-gray-800 mb-4">Top Selling Items</PoppinsText>
          <View className="bg-white rounded-lg p-4 shadow-sm">
            {topSellingItems.map((item, index) => (
              <View key={item.product.id} className="flex-row justify-between items-center py-3 border-b border-gray-100 last:border-b-0">
                <View className="flex-row items-center flex-1">
                  <Text className="text-2xl mr-3">{item.product.image}</Text>
                  <View className="flex-1">
                    <PoppinsText weight="semiBold" className="text-sm mb-1" numberOfLines={1}>
                      {item.product.name}
                    </PoppinsText>
                    <PoppinsText weight="regular" className="text-xs text-gray-500" numberOfLines={1}>
                      {item.product.nameKorean}
                    </PoppinsText>
                  </View>
                </View>
                <View className="items-end">
                  <PoppinsText weight="regular" className="text-xs text-gray-500 mb-1">{item.quantity} sold</PoppinsText>
                  <PoppinsText weight="bold" className="text-sm text-green-600">
                    ₱{item.revenue.toFixed(2)}
                  </PoppinsText>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Payment Methods */}
        <View className="mb-6">
          <PoppinsText weight="bold" className="text-lg text-gray-800 mb-4">Sales by Payment Method</PoppinsText>
          <View className="bg-white rounded-lg p-4 shadow-sm">
            {Object.entries(paymentMethods).map(([method, amount]) => (
              <View key={method} className="flex-row justify-between items-center py-3 border-b border-gray-100 last:border-b-0">
                <PoppinsText weight="semiBold" className="flex-1">
                  {method === 'cash' ? '💵 Cash' : 
                   method === 'gcash' ? '📱 GCash' : '📱 QR Scan'}
                </PoppinsText>
                <PoppinsText weight="bold" className="text-green-600 mr-3">
                  ₱{amount.toFixed(2)}
                </PoppinsText>
                <PoppinsText weight="regular" className="text-sm text-gray-500 w-12 text-right">
                  {((amount / totalSales) * 100).toFixed(1)}%
                </PoppinsText>
              </View>
            ))}
          </View>
        </View>

        {/* Hourly Sales Chart */}
        <View className="mb-6">
          <PoppinsText weight="bold" className="text-lg text-gray-800 mb-4">Hourly Sales Trend</PoppinsText>
          <View className="bg-white rounded-lg p-4 shadow-sm">
            <View className="flex-row justify-between items-end h-40">
              {hourlySales.map((hour, index) => (
                <View key={hour.hour} className="items-center flex-1">
                  <View
                    className="bg-blue-500 w-4 rounded-t mb-2"
                    style={{ height: (hour.sales / maxHourlySales) * 120 }}
                  />
                  <PoppinsText weight="regular" className="text-xs text-gray-500 mb-1">{hour.hour}</PoppinsText>
                  <PoppinsText weight="regular" className="text-xs text-gray-400">₱{hour.sales.toFixed(0)}</PoppinsText>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* Category Performance */}
        <View className="mb-6">
          <PoppinsText weight="bold" className="text-lg text-gray-800 mb-4">Category Performance</PoppinsText>
          <View className="flex-row flex-wrap justify-between">
            {['Kimchi', 'Noodles', 'Beverages', 'Snacks'].map(category => {
              const categoryItems = MOCKUP_PRODUCTS.filter(p => p.category === category);
              const categorySales = MOCKUP_SALES.reduce((sum, sale) => {
                return sum + sale.items
                  .filter(item => item.product.category === category)
                  .reduce((itemSum, item) => itemSum + item.total, 0);
              }, 0);
              
              return (
                <View key={category} className="w-[48%] bg-white rounded-lg p-4 mb-3 shadow-sm items-center">
                  <PoppinsText weight="bold" className="text-sm mb-2 text-center">{category}</PoppinsText>
                  <PoppinsText weight="bold" className="text-lg text-green-600 mb-1">
                    ₱{categorySales.toFixed(2)}
                  </PoppinsText>
                  <PoppinsText weight="regular" className="text-xs text-gray-500">{categoryItems.length} products</PoppinsText>
                </View>
              );
            })}
          </View>
        </View>

        {/* Recent Transactions */}
        <View className="mb-6">
          <PoppinsText weight="bold" className="text-lg text-gray-800 mb-4">Recent Transactions</PoppinsText>
          <View className="bg-white rounded-lg p-4 shadow-sm">
            {MOCKUP_SALES.slice(0, 5).map(sale => (
              <View key={sale.id} className="flex-row justify-between items-center py-3 border-b border-gray-100 last:border-b-0">
                <View className="flex-1">
                  <PoppinsText weight="bold" className="text-sm mb-1">#{sale.id}</PoppinsText>
                  <PoppinsText weight="regular" className="text-xs text-gray-500 mb-1">
                    {sale.timestamp.toLocaleTimeString()}
                  </PoppinsText>
                  <PoppinsText weight="regular" className="text-xs text-gray-500">
                    Cashier: {sale.cashier}
                  </PoppinsText>
                </View>
                <View className="items-end">
                  <PoppinsText weight="bold" className="text-lg text-green-600 mb-1">
                    ₱{sale.total.toFixed(2)}
                  </PoppinsText>
                  <PoppinsText weight="regular" className="text-xs text-gray-500 mb-1">
                    {sale.paymentMethod === 'cash' ? 'Cash' : 
                     sale.paymentMethod === 'gcash' ? 'GCash' : 'QR Scan'}
                  </PoppinsText>
                  <PoppinsText weight="regular" className="text-xs text-gray-500">
                    {sale.items.length} items
                  </PoppinsText>
                </View>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

