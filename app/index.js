import { useState } from 'react';
import { View, Text, FlatList, Button, StyleSheet, SafeAreaView } from 'react-native';
import MenuCard from '../components/MenuCard';

const menuItems = [
  { id: '1', name: 'Chicken Burger', price: 250, details: 'Grilled chicken with fresh vegetables' },
  { id: '2', name: 'Zinger Sandwich', price: 220 },
  { id: '3', name: 'French Fries', price: 120, details: 'Crispy golden fries' },
  { id: '4', name: 'Club Sandwich', price: 300 },
  { id: '5', name: 'Tea', price: 60, details: 'Freshly brewed tea' },
];

export default function HomeScreen() {
  const [orderCount, setOrderCount] = useState(0);
  const [orderTotal, setOrderTotal] = useState(0);

  function handleAddItem(price) {
    setOrderCount((count) => count + 1);
    setOrderTotal((total) => total + price);
  }

  function handleClear() {
    setOrderCount(0);
    setOrderTotal(0);
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.cafeName}>Campus Corner Cafe</Text>
      <Text style={styles.menuCount}>{menuItems.length} items on the menu</Text>

      <FlatList
        data={menuItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MenuCard
            name={item.name}
            price={item.price}
            details={item.details}
            onPress={() => handleAddItem(item.price)}
          />
        )}
        ListEmptyComponent={<Text style={styles.emptyText}>No items found</Text>}
        contentContainerStyle={menuItems.length === 0 ? styles.emptyList : styles.list}
      />

      <View style={styles.orderSummary}>
        <Text style={styles.summaryText}>Items: {orderCount}</Text>
        <Text style={styles.summaryText}>Total: Rs. {orderTotal}</Text>
        <Button title="Clear Order" onPress={handleClear} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fffaf2',
    padding: 16,
  },
  cafeName: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 12,
    marginBottom: 8,
    color: '#593a25',
  },
  menuCount: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 12,
    color: '#444',
  },
  list: {
    paddingBottom: 12,
  },
  emptyList: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  emptyText: {
    textAlign: 'center',
    fontSize: 18,
    color: '#666',
  },
  orderSummary: {
    borderTopWidth: 1,
    borderTopColor: '#d8c7b5',
    paddingTop: 12,
    gap: 8,
  },
  summaryText: {
    fontSize: 17,
    fontWeight: '600',
    color: '#333',
  },
});
