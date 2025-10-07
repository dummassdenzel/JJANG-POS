import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { CartItem, MOCKUP_PRODUCTS, Product, PRODUCT_CATEGORIES } from '@/constants/mockupData';
import React, { useState } from 'react';
import { Alert, Modal, ScrollView, StyleSheet, TextInput, TouchableOpacity } from 'react-native';

export default function POSScreen() {
  const [selectedCategory, setSelectedCategory] = useState('김치류');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = MOCKUP_PRODUCTS.filter(product => 
    product.category === selectedCategory && 
    (product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
     product.nameKorean.includes(searchQuery))
  );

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
      `Payment of $${getTotal().toFixed(2)} via ${method.toUpperCase()} completed.`,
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
      'Are you sure you want to clear all items?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Clear', style: 'destructive', onPress: () => setCart([]) }
      ]
    );
  };

  return (
    <ThemedView style={styles.container}>
      {/* Header */}
      <ThemedView style={styles.header}>
        <ThemedText type="title" style={styles.headerTitle}>JJANG POS</ThemedText>
        <ThemedText type="subtitle" style={styles.headerSubtitle}>Korean Mart & Restaurant</ThemedText>
      </ThemedView>

      <ThemedView style={styles.mainContent}>
        {/* Left Side - Product Selection */}
        <ThemedView style={styles.productSection}>
          {/* Search Bar */}
          <TextInput
            style={styles.searchBar}
            placeholder="Search products..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor="#666"
          />

          {/* Category Tabs */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryTabs}>
            {PRODUCT_CATEGORIES.map(category => (
              <TouchableOpacity
                key={category}
                style={[
                  styles.categoryTab,
                  selectedCategory === category && styles.categoryTabActive
                ]}
                onPress={() => setSelectedCategory(category)}
              >
                <ThemedText style={[
                  styles.categoryTabText,
                  selectedCategory === category && styles.categoryTabTextActive
                ]}>
                  {category}
                </ThemedText>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Product Grid */}
          <ScrollView style={styles.productGrid}>
            {filteredProducts.map(product => (
              <TouchableOpacity
                key={product.id}
                style={styles.productCard}
                onPress={() => addToCart(product)}
              >
                <ThemedText style={styles.productEmoji}>{product.image}</ThemedText>
                <ThemedText style={styles.productName} numberOfLines={2}>
                  {product.nameKorean}
                </ThemedText>
                <ThemedText style={styles.productNameEnglish} numberOfLines={1}>
                  {product.name}
                </ThemedText>
                <ThemedText style={styles.productPrice}>
                  ${product.price.toFixed(2)}
                </ThemedText>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </ThemedView>

        {/* Right Side - Cart */}
        <ThemedView style={styles.cartSection}>
          <ThemedView style={styles.cartHeader}>
            <ThemedText type="subtitle" style={styles.cartTitle}>Order Summary</ThemedText>
            {cart.length > 0 && (
              <TouchableOpacity onPress={clearCart} style={styles.clearButton}>
                <ThemedText style={styles.clearButtonText}>Clear</ThemedText>
              </TouchableOpacity>
            )}
          </ThemedView>

          <ScrollView style={styles.cartItems}>
            {cart.length === 0 ? (
              <ThemedText style={styles.emptyCart}>No items in cart</ThemedText>
            ) : (
              cart.map(item => (
                <ThemedView key={item.product.id} style={styles.cartItem}>
                  <ThemedView style={styles.cartItemInfo}>
                    <ThemedText style={styles.cartItemName} numberOfLines={1}>
                      {item.product.nameKorean}
                    </ThemedText>
                    <ThemedText style={styles.cartItemPrice}>
                      ${item.product.price.toFixed(2)} each
                    </ThemedText>
                  </ThemedView>
                  <ThemedView style={styles.cartItemControls}>
                    <TouchableOpacity
                      style={styles.quantityButton}
                      onPress={() => updateQuantity(item.product.id, item.quantity - 1)}
                    >
                      <ThemedText style={styles.quantityButtonText}>-</ThemedText>
                    </TouchableOpacity>
                    <ThemedText style={styles.quantityText}>{item.quantity}</ThemedText>
                    <TouchableOpacity
                      style={styles.quantityButton}
                      onPress={() => updateQuantity(item.product.id, item.quantity + 1)}
                    >
                      <ThemedText style={styles.quantityButtonText}>+</ThemedText>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.removeButton}
                      onPress={() => removeFromCart(item.product.id)}
                    >
                      <ThemedText style={styles.removeButtonText}>×</ThemedText>
                    </TouchableOpacity>
                  </ThemedView>
                  <ThemedText style={styles.cartItemTotal}>
                    ${item.total.toFixed(2)}
                  </ThemedText>
                </ThemedView>
              ))
            )}
          </ScrollView>

          {/* Cart Total and Checkout */}
          {cart.length > 0 && (
            <ThemedView style={styles.cartFooter}>
              <ThemedView style={styles.totalRow}>
                <ThemedText type="subtitle" style={styles.totalLabel}>Total:</ThemedText>
                <ThemedText type="subtitle" style={styles.totalAmount}>
                  ${getTotal().toFixed(2)}
                </ThemedText>
              </ThemedView>
              <TouchableOpacity
                style={styles.checkoutButton}
                onPress={() => setShowPaymentModal(true)}
              >
                <ThemedText style={styles.checkoutButtonText}>Checkout</ThemedText>
              </TouchableOpacity>
            </ThemedView>
          )}
        </ThemedView>
      </ThemedView>

      {/* Payment Modal */}
      <Modal
        visible={showPaymentModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowPaymentModal(false)}
      >
        <ThemedView style={styles.modalOverlay}>
          <ThemedView style={styles.modalContent}>
            <ThemedText type="subtitle" style={styles.modalTitle}>Select Payment Method</ThemedText>
            <ThemedText style={styles.modalTotal}>Total: ${getTotal().toFixed(2)}</ThemedText>
            
            <TouchableOpacity
              style={styles.paymentButton}
              onPress={() => processPayment('cash')}
            >
              <ThemedText style={styles.paymentButtonText}>💵 Cash</ThemedText>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.paymentButton}
              onPress={() => processPayment('gcash')}
            >
              <ThemedText style={styles.paymentButtonText}>📱 GCash</ThemedText>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.paymentButton}
              onPress={() => processPayment('qr')}
            >
              <ThemedText style={styles.paymentButtonText}>📱 QR Scan</ThemedText>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => setShowPaymentModal(false)}
            >
              <ThemedText style={styles.cancelButtonText}>Cancel</ThemedText>
            </TouchableOpacity>
          </ThemedView>
        </ThemedView>
      </Modal>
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
    fontSize: 28,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    color: '#ecf0f1',
    fontSize: 16,
    marginTop: 4,
  },
  mainContent: {
    flex: 1,
    flexDirection: 'row',
  },
  productSection: {
    flex: 2,
    padding: 16,
  },
  searchBar: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  categoryTabs: {
    marginBottom: 16,
  },
  categoryTab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
    backgroundColor: 'white',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  categoryTabActive: {
    backgroundColor: '#3498db',
    borderColor: '#3498db',
  },
  categoryTabText: {
    fontSize: 14,
    color: '#666',
  },
  categoryTabTextActive: {
    color: 'white',
    fontWeight: 'bold',
  },
  productGrid: {
    flex: 1,
  },
  productCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  productEmoji: {
    fontSize: 32,
    marginBottom: 8,
  },
  productName: {
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 4,
  },
  productNameEnglish: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
    marginBottom: 8,
  },
  productPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#27ae60',
  },
  cartSection: {
    flex: 1,
    backgroundColor: 'white',
    borderLeftWidth: 1,
    borderLeftColor: '#ddd',
  },
  cartHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  cartTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  clearButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#e74c3c',
    borderRadius: 6,
  },
  clearButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  cartItems: {
    flex: 1,
    padding: 16,
  },
  emptyCart: {
    textAlign: 'center',
    color: '#666',
    fontSize: 16,
    marginTop: 50,
  },
  cartItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  cartItemInfo: {
    flex: 1,
  },
  cartItemName: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  cartItemPrice: {
    fontSize: 12,
    color: '#666',
  },
  cartItemControls: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 12,
  },
  quantityButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#3498db',
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  quantityText: {
    marginHorizontal: 12,
    fontSize: 16,
    fontWeight: 'bold',
    minWidth: 20,
    textAlign: 'center',
  },
  removeButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#e74c3c',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  removeButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  cartItemTotal: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#27ae60',
    minWidth: 60,
    textAlign: 'right',
  },
  cartFooter: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  totalAmount: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#27ae60',
  },
  checkoutButton: {
    backgroundColor: '#27ae60',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
  },
  checkoutButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 24,
    width: '80%',
    maxWidth: 300,
  },
  modalTitle: {
    textAlign: 'center',
    marginBottom: 16,
    fontSize: 20,
    fontWeight: 'bold',
  },
  modalTotal: {
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold',
    color: '#27ae60',
    marginBottom: 24,
  },
  paymentButton: {
    backgroundColor: '#3498db',
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    alignItems: 'center',
  },
  paymentButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  cancelButton: {
    backgroundColor: '#95a5a6',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
