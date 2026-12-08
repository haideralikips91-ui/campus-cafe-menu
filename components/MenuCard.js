import { Pressable, Text, StyleSheet } from 'react-native';

export default function MenuCard({ name, price, details, onPress }) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.price}>Rs. {price}</Text>
      <Text style={styles.details}>{details || 'No details yet'}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: '#c9b49f',
    borderRadius: 10,
    padding: 14,
    marginBottom: 10,
    backgroundColor: '#ffffff',
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#352719',
  },
  price: {
    fontSize: 16,
    marginTop: 4,
    color: '#7b4b2a',
  },
  details: {
    fontSize: 14,
    marginTop: 6,
    color: '#666',
  },
});
