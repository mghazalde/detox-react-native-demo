import React, { useState } from 'react';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

type Product = { id: string; name: string; price: number };

const PRODUCTS: Product[] = [
  { id: 'backpack', name: 'Backpack', price: 29.99 },
  { id: 'bikelight', name: 'Bike Light', price: 9.99 },
  { id: 'tshirt', name: 'T-Shirt', price: 15.99 },
];

type Screen = 'login' | 'catalog' | 'cart' | 'confirmation';

export default function App() {
  const [screen, setScreen] = useState<Screen>('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [cart, setCart] = useState<Product[]>([]);

  const logIn = () => {
    if (!username) {
      setError('Username is required');
    } else if (!password) {
      setError('Password is required');
    } else if (username !== 'demo@example.com' || password !== 'Secret123') {
      setError('Invalid credentials');
    } else {
      setError('');
      setScreen('catalog');
    }
  };

  const total = cart.reduce((sum, p) => sum + p.price, 0);

  return (
    <SafeAreaView style={styles.container}>
      {screen === 'login' && (
        <View style={styles.pad}>
          <Text style={styles.title} testID="loginTitle">Shop Demo</Text>
          <TextInput
            testID="usernameInput"
            style={styles.input}
            placeholder="Username"
            autoCapitalize="none"
            value={username}
            onChangeText={setUsername}
          />
          <TextInput
            testID="passwordInput"
            style={styles.input}
            placeholder="Password"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
          {error !== '' && <Text testID="errorLabel" style={styles.error}>{error}</Text>}
          <Pressable testID="loginButton" style={styles.button} onPress={logIn}>
            <Text style={styles.buttonText}>Log in</Text>
          </Pressable>
        </View>
      )}

      {screen === 'catalog' && (
        <ScrollView contentContainerStyle={styles.pad}>
          <Text style={styles.title} testID="catalogTitle">Catalog</Text>
          {PRODUCTS.map(p => (
            <View key={p.id} style={styles.row}>
              <Text>{p.name} ${p.price.toFixed(2)}</Text>
              <Pressable testID={`add_${p.id}`} style={styles.small} onPress={() => setCart([...cart, p])}>
                <Text style={styles.buttonText}>Add</Text>
              </Pressable>
            </View>
          ))}
          <Pressable testID="cartButton" style={styles.button} onPress={() => setScreen('cart')}>
            <Text style={styles.buttonText}>{`Cart (${cart.length})`}</Text>
          </Pressable>
          <Pressable
            testID="logoutButton"
            style={styles.button}
            onPress={() => { setCart([]); setUsername(''); setPassword(''); setScreen('login'); }}>
            <Text style={styles.buttonText}>Log out</Text>
          </Pressable>
        </ScrollView>
      )}

      {screen === 'cart' && (
        <ScrollView contentContainerStyle={styles.pad}>
          <Text style={styles.title} testID="cartTitle">Cart</Text>
          {cart.map((p, i) => (
            <Text key={i} testID={`cartItem_${i}`}>{p.name}</Text>
          ))}
          <Text testID="totalLabel">{`Total: $${total.toFixed(2)}`}</Text>
          <Pressable testID="checkoutButton" style={styles.button} onPress={() => { setCart([]); setScreen('confirmation'); }}>
            <Text style={styles.buttonText}>Checkout</Text>
          </Pressable>
          <Pressable testID="backButton" style={styles.button} onPress={() => setScreen('catalog')}>
            <Text style={styles.buttonText}>Back to catalog</Text>
          </Pressable>
        </ScrollView>
      )}

      {screen === 'confirmation' && (
        <View style={styles.pad}>
          <Text style={styles.title} testID="orderConfirmation">Order placed</Text>
          <Pressable testID="continueButton" style={styles.button} onPress={() => setScreen('catalog')}>
            <Text style={styles.buttonText}>Continue shopping</Text>
          </Pressable>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  pad: { padding: 24, gap: 12 },
  title: { fontSize: 28, fontWeight: '700' },
  input: { borderWidth: 1, borderColor: '#999', borderRadius: 6, padding: 10 },
  error: { color: '#c00' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  button: { backgroundColor: '#1a73e8', padding: 14, borderRadius: 6, alignItems: 'center' },
  small: { backgroundColor: '#1a73e8', paddingVertical: 8, paddingHorizontal: 16, borderRadius: 6 },
  buttonText: { color: '#fff', fontWeight: '600' },
});
