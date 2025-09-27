import { useLocalSearchParams, useRouter } from 'expo-router';
import { deleteDoc, doc, getDoc, updateDoc } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { db } from '../../firebase';

export default function EditBook() {
  const { id } = useLocalSearchParams();
  const [name, setName] = useState('');
  const [author, setAuthor] = useState('');
  const [price, setPrice] = useState('');
  const router = useRouter();

  useEffect(() => {
    const loadBook = async () => {
      const ref = doc(db, 'books', id);
      const snap = await getDoc(ref);
      if (snap.exists()) {
        const data = snap.data();
        setName(data.name);
        setAuthor(data.author);
        setPrice(data.price ? String(data.price) : '');
      } else {
        alert('Book not found');
        router.back();
      }
    };
    loadBook();
  }, []);

  const handleUpdate = async () => {
    const ref = doc(db, 'books', id);
    await updateDoc(ref, {
      name,
      author,
      price: parseFloat(price),
    });
    router.push('/books/list'); // TODO: later change to /book/list
  };

  const handleDelete = async () => {
    const ref = doc(db, 'books', id);
    await deleteDoc(ref);
    router.push('/books/list'); // TODO: later change to /book/list
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>✏️ Edit Book</Text>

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

      <TouchableOpacity style={styles.updateButton} onPress={handleUpdate} activeOpacity={0.8}>
        <Text style={styles.buttonText}>Update</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.deleteButton} onPress={handleDelete} activeOpacity={0.8}>
        <Text style={styles.buttonText}>Delete</Text>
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
  updateButton: {
    backgroundColor: '#d63384',
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 25,
    marginBottom: 12,
    elevation: 3,
  },
  deleteButton: {
    backgroundColor: '#f06292',
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 25,
    elevation: 3,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});
