import { useRouter } from 'expo-router';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { auth, db } from '../../firebase';

export default function AddBook() {
  const [name, setName] = useState('');
  const [author, setAuthor] = useState('');
  const [price, setPrice] = useState('');
  const router = useRouter();

  const handleAdd = async () => {
    if (!name || !author || !price) {
      return alert('All fields are required');
    }

    try {
      await addDoc(collection(db, 'books'), {
        userId: auth.currentUser.uid,
        name,
        author,
        price: parseFloat(price), // ensure price is numeric
        createdAt: serverTimestamp(),
      });
      router.push('/books/list'); // TODO: change route name later to /book/list
    } catch (error) {
      alert('Error adding book: ' + error.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>➕ Add New Book</Text>

      <TextInput
        placeholder="Book Name"
        value={name}
        onChangeText={setName}
        style={styles.input}
        placeholderTextColor="#a15c75"
      />
      <TextInput
        placeholder="Author"
        value={author}
        onChangeText={setAuthor}
        style={styles.input}
        placeholderTextColor="#a15c75"
      />
      <TextInput
        placeholder="Price"
        value={price}
        onChangeText={setPrice}
        keyboardType="numeric"
        style={styles.input}
        placeholderTextColor="#a15c75"
      />

      <TouchableOpacity style={styles.addButton} onPress={handleAdd} activeOpacity={0.8}>
        <Text style={styles.addButtonText}>Add Book</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffe6f2', // soft pink background
  },
  heading: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 24,
    color: '#a83279', // deep pink
    textAlign: 'center',
  },
  input: {
    width: '100%',
    maxWidth: 400,
    borderWidth: 1,
    borderColor: '#f48fb1',
    padding: 12,
    marginBottom: 14,
    borderRadius: 10,
    backgroundColor: '#fff0f6',
    fontSize: 16,
    color: '#6b3e5c',
  },
  addButton: {
    backgroundColor: '#d63384',
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 25,
    elevation: 3,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});
