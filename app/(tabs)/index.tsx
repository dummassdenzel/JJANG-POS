import PoppinsText from '@/components/PoppinsText';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { CartItem, MOCKUP_PRODUCTS, MOCKUP_SALES, Product, PRODUCT_CATEGORIES } from '@/constants/mockupData';
import React, { useState } from 'react';
import { Alert, Image, Modal, ScrollView, StatusBar, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Category images mapping
const CATEGORY_IMAGES = {
  'All': null,
  'Recent': null,
  'Meals': require('@/assets/images/food-categories/meals.png'),
  'Sides': require('@/assets/images/food-categories/sides.png'),
  'Noodles': require('@/assets/images/food-categories/noodles.png'),
  'Beverages': require('@/assets/images/food-categories/drinks.png'),
  'Snacks': require('@/assets/images/food-categories/snacks.png'),
  'Condiments': require('@/assets/images/food-categories/condiments.png'),
  'Frozen Foods': require('@/assets/images/food-categories/frozen.png'),
  'Household': require('@/assets/images/food-categories/household.png'),
};

// Build categories with special groups
const ALL_CATEGORIES = ['All', 'Recent', ...PRODUCT_CATEGORIES];

// Compute recently bought product ids from recent sales (most recent first, unique)
const RECENT_PRODUCT_IDS: string[] = Array.from(
  new Set(
    [...MOCKUP_SALES]
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
      .flatMap((sale) => sale.items.map((it) => it.product.id))
  )
).slice(0, 24);

export default function POSScreen() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showCartModal, setShowCartModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = MOCKUP_PRODUCTS.filter(product => {
    const matchesSearch = (
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.nameKorean.includes(searchQuery)
    );
    if (!matchesSearch) return false;
    if (selectedCategory === 'All') return true;
    if (selectedCategory === 'Recent') return RECENT_PRODUCT_IDS.includes(product.id);
    return product.category === selectedCategory;
  });

  const addToCart = (product: Product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.product.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1, total: (item.quantity + 1) * product.price }
            : item
        );
      } else {
        return [...prevCart, { product, quantity: 1, total: product.price }];
      }
    });
  };

  const updateQuantity = (productId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      setCart(prevCart => prevCart.filter(item => item.product.id !== productId));
    } else {
      setCart(prevCart =>
        prevCart.map(item =>
          item.product.id === productId
            ? { ...item, quantity: newQuantity, total: newQuantity * item.product.price }
            : item
        )
      );
    }
  };

  const removeFromCart = (productId: string) => {
    setCart(prevCart => prevCart.filter(item => item.product.id !== productId));
  };

  const getTotal = () => {
    return cart.reduce((sum, item) => sum + item.total, 0);
  };

  const processPayment = (method: 'cash' | 'gcash' | 'qr') => {
    Alert.alert(
      'Payment Successful!',
      `₱${getTotal().toFixed(2)} has been paid via ${method === 'cash' ? 'Cash' : method === 'gcash' ? 'GCash' : 'QR Scan'}.`,
      [
        {
          text: 'OK',
          onPress: () => {
            setCart([]);
            setShowPaymentModal(false);
          }
        }
      ]
    );
  };

  const clearCart = () => {
    Alert.alert(
      'Clear Cart',
      'Are you sure you want to remove all items?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Clear', style: 'destructive', onPress: () => setCart([]) }
      ]
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50" edges={[]}>
      <StatusBar barStyle="dark-content" backgroundColor="#eab308" />
      {/* Header */}
      <View className="bg-yellow-500 pt-10 px-4 py-3">
        <PoppinsText weight="bold" className="text-orange-700 text-3xl text-center">JJANG Sales</PoppinsText>
        <PoppinsText weight="regular" className="text-orange-700 text-sm text-center">Korean Mart & Restaurant</PoppinsText>
      </View>

      {/* Mobile Cart Summary - Fixed at top when items in cart */}
      {cart.length > 0 && (
        <View className="bg-white border-b border-gray-200 px-4 py-3">
          <View className="flex-row justify-between items-center">
            <View className="flex-row items-center">
              <IconSymbol name="cart" size={20} color="#6B7280" />
              <PoppinsText weight="semiBold" className="text-gray-800 ml-2">
                {cart.length} item{cart.length !== 1 ? 's' : ''}
              </PoppinsText>
            </View>
            <View className="flex-row items-center">
            <PoppinsText weight="bold" className="text-gray-500 text-xs mr-2">
                Total: 
              </PoppinsText>
              <PoppinsText weight="bold" className="text-orange-700 text-xl mr-3">
                ₱{getTotal().toFixed(2)}
              </PoppinsText>
              <TouchableOpacity
                onPress={() => setShowPaymentModal(true)}
                className="bg-yellow-500 px-4 py-2 rounded-lg"
              >
                <PoppinsText weight="bold" className="text-orange-700 text-sm">Checkout</PoppinsText>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}

          {/* Search Bar */}
      <View className="p-4 bg-white border-b border-gray-200">
        <View className="flex-row items-center bg-gray-100 rounded-full px-3 py-1">
          <IconSymbol name="magnifyingglass" size={20} color="#6B7280" />
          <TextInput
            className="flex-1 ml-2 text-gray-700"
            placeholder="Search products..."
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      {/* Categories - Large Square Cards with Full Cover Images */}
      <View className="bg-white border-b border-gray-200">
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 8 }}
        >
            {ALL_CATEGORIES.map(category => (
              <TouchableOpacity
                key={category}
                onPress={() => setSelectedCategory(category)}
              className={`w-28 h-28 rounded-2xl mr-3 overflow-hidden ${
                selectedCategory === category
                  ? 'shadow-lg'
                  : 'shadow-sm'
              }`}
              style={{
                borderWidth: selectedCategory === category ? 3 : 1,
                borderColor: selectedCategory === category 
                  ? '#c2410c' 
                  : '#E5E7EB'
              }}
            >
              {['All', 'Recent'].includes(category) ? (
                // Special categories: yellow background with bold Poppins label and icon
                <View className="w-full h-full bg-yellow-500 items-center justify-center">
                  <IconSymbol
                    name={category === 'All' ? 'square.grid.2x2.fill' : 'clock.fill'}
                    size={24}
                    color="#c2410c"
                    style={{ marginBottom: 4 }}
                  />
                  <PoppinsText weight="bold" className="text-orange-700 text-center px-2" numberOfLines={2}>
                    {category}
                  </PoppinsText>
                </View>
              ) : (
                <>
                  {CATEGORY_IMAGES[category as keyof typeof CATEGORY_IMAGES] ? (
                    <Image
                      source={CATEGORY_IMAGES[category as keyof typeof CATEGORY_IMAGES]}
                      className="w-full h-full"
                      resizeMode="cover"
                    />
                  ) : (
                    <View className="w-full h-full bg-gray-200 items-center justify-center">
                      <PoppinsText weight="regular" className="text-gray-400 text-xs">{category}</PoppinsText>
                    </View>
                  )}
                  {/* Overlay for text */}
                  <View className="absolute bottom-0 left-0 right-0 bg-black/50 p-1">
                    <PoppinsText 
                      weight="bold" 
                      className="text-white text-xs text-center"
                      numberOfLines={2}
                    >
                      {category}
                    </PoppinsText>
                  </View>
                </>
              )}
              
              </TouchableOpacity>
            ))}
          </ScrollView>
      </View>

      {/* Products Grid - Mobile Optimized */}
      <ScrollView className="flex-1 p-4">
        <View className="flex-row flex-wrap justify-between pb-8">
            {filteredProducts.map(product => (
              <TouchableOpacity
                key={product.id}
                onPress={() => addToCart(product)}
              className="w-[48%] bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-3"
              style={{
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 1 },
                shadowOpacity: 0.1,
                shadowRadius: 2,
                elevation: 2,
              }}
            >
              <View className="w-16 h-16 bg-gray-100 rounded-lg items-center justify-center mb-3 mx-auto">
                <PoppinsText weight="regular" className="text-2xl">{product.image}</PoppinsText>
              </View>
              <PoppinsText weight="semiBold" className="text-gray-800 text-sm mb-1 text-center" numberOfLines={2}>
                {product.name}
              </PoppinsText>
              <PoppinsText weight="regular" className="text-gray-500 text-xs mb-3 text-center" numberOfLines={1}>
                  {product.nameKorean}
              </PoppinsText>
              <PoppinsText weight="bold" className="text-orange-700 text-lg text-center">
                ₱{product.price.toFixed(2)}
              </PoppinsText>
              </TouchableOpacity>
            ))}
        </View>
          </ScrollView>

      {/* Floating Cart Button - Only show when cart has items */}
          {cart.length > 0 && (
        <View className="absolute bottom-4 right-4">
              <TouchableOpacity
            onPress={() => setShowCartModal(true)}
            className="bg-yellow-500 w-14 h-14 rounded-full items-center justify-center shadow-lg"
          >
            <IconSymbol name="cart" size={24} color="white" />
            {cart.length > 0 && (
              <View className="absolute -top-2 -right-2 bg-red-500 w-6 h-6 rounded-full items-center justify-center">
                <PoppinsText weight="bold" className="text-white text-xs">{cart.length}</PoppinsText>
              </View>
            )}
              </TouchableOpacity>
        </View>
          )}

      {/* Payment Modal */}
      <Modal
        visible={showPaymentModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowPaymentModal(false)}
      >
        <View className="flex-1 bg-black/50 justify-center items-center">
          <View className="bg-white rounded-lg p-6 w-80">
            <PoppinsText weight="bold" className="text-xl text-center mb-4">Select Payment Method</PoppinsText>
            <PoppinsText weight="bold" className="text-lg text-center text-orange-700 mb-6">
              Total ₱{getTotal().toFixed(2)}
            </PoppinsText>
            
            <TouchableOpacity
              className="bg-green-600 rounded-lg py-4 mb-3 items-center"
              onPress={() => processPayment('cash')}
            >
              <View className="flex-row items-center">
                <IconSymbol name="banknote.fill" size={20} color="#FFFFFF" />
                <PoppinsText weight="bold" className="ml-2 text-white text-lg">Cash</PoppinsText>
              </View>
            </TouchableOpacity>
            
            <TouchableOpacity
              className="bg-blue-600 rounded-lg py-4 mb-3 items-center"
              onPress={() => processPayment('gcash')}
            >
              <View className="flex-row items-center">
                <IconSymbol name="wallet.pass.fill" size={20} color="#FFFFFF" />
                <PoppinsText weight="bold" className="ml-2 text-white text-lg">GCash</PoppinsText>
              </View>
            </TouchableOpacity>

        
            <TouchableOpacity
              className="bg-gray-400 rounded-lg py-4 items-center"
              onPress={() => setShowPaymentModal(false)}
            >
              <PoppinsText weight="bold" className="text-white text-lg">Cancel</PoppinsText>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Cart Modal - Mobile Friendly */}
      <Modal
        visible={showCartModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowCartModal(false)}
      >
        <View className="flex-1 bg-black/50">
          <View className="flex-1 bg-white mt-20 rounded-t-3xl">
            {/* Cart Header */}
            <View className="p-4 border-b border-gray-200 flex-row justify-between items-center">
              <PoppinsText weight="bold" className="text-lg text-gray-800">Order Summary</PoppinsText>
              <View className="flex-row items-center">
                {cart.length > 0 && (
                  <TouchableOpacity onPress={clearCart} className="bg-red-500 px-3 py-1 rounded mr-3">
                    <PoppinsText weight="bold" className="text-white text-sm">Clear</PoppinsText>
                  </TouchableOpacity>
                )}
                <TouchableOpacity
                  onPress={() => setShowCartModal(false)}
                  className="w-8 h-8 bg-gray-200 rounded-full items-center justify-center"
                >
                  <PoppinsText weight="bold" className="text-gray-600">×</PoppinsText>
                </TouchableOpacity>
              </View>
            </View>

            {/* Cart Items */}
            <ScrollView className="flex-1 p-4">
              {cart.length === 0 ? (
                <View className="flex-1 justify-center items-center py-20">
                  <IconSymbol name="cart" size={48} color="#9CA3AF" />
                  <PoppinsText weight="regular" className="text-gray-500 mt-4">No items in cart</PoppinsText>
                </View>
              ) : (
                cart.map(item => (
                  <View key={item.product.id} className="bg-gray-50 rounded-lg p-4 mb-3">
                    <View className="flex-row items-center justify-between">
                      <View className="flex-1">
                        <PoppinsText weight="semiBold" className="text-gray-800" numberOfLines={1}>
                          {item.product.name}
                        </PoppinsText>
                        <PoppinsText weight="regular" className="text-gray-500 text-sm">
                          ₱{item.product.price.toFixed(2)} × {item.quantity}
                        </PoppinsText>
                      </View>
                      <View className="flex-row items-center">
                        <TouchableOpacity
                          onPress={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="w-8 h-8 bg-gray-200 rounded-full items-center justify-center"
                        >
                          <PoppinsText weight="bold" className="text-gray-600">-</PoppinsText>
                        </TouchableOpacity>
                        <PoppinsText weight="semiBold" className="mx-3">{item.quantity}</PoppinsText>
                        <TouchableOpacity
                          onPress={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="w-8 h-8 bg-blue-600 rounded-full items-center justify-center"
                        >
                          <PoppinsText weight="bold" className="text-white">+</PoppinsText>
                        </TouchableOpacity>
                        <TouchableOpacity
                          onPress={() => removeFromCart(item.product.id)}
                          className="w-8 h-8 bg-red-500 rounded-full items-center justify-center ml-2"
                        >
                          <PoppinsText weight="bold" className="text-white">×</PoppinsText>
                        </TouchableOpacity>
                      </View>
                    </View>
                    <PoppinsText weight="bold" className="text-blue-600 text-right mt-2">
                      ₱{item.total.toFixed(2)}
                    </PoppinsText>
                  </View>
                ))
              )}
            </ScrollView>

            {/* Cart Total and Checkout */}
            {cart.length > 0 && (
              <View className="p-4 border-t border-gray-200 bg-white">
                <View className="flex-row justify-between items-center mb-4">
                  <PoppinsText weight="bold" className="text-lg text-gray-800">Total</PoppinsText>
                  <PoppinsText weight="bold" className="text-2xl text-blue-600">
                    ₱{getTotal().toFixed(2)}
                  </PoppinsText>
                </View>
                <TouchableOpacity
                  onPress={() => {
                    setShowCartModal(false);
                    setShowPaymentModal(true);
                  }}
                  className="bg-blue-600 rounded-lg py-4 items-center"
                >
                  <PoppinsText weight="bold" className="text-white text-lg">Proceed to Checkout</PoppinsText>
            </TouchableOpacity>
              </View>
            )}
          </View>
        </View>
      </Modal>
      </SafeAreaView>
    );
  }

