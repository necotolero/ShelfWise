import { useRouter } from 'expo-router';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { auth, db } from '../../firebase';

export default function BookList() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const router = useRouter();

  useEffect(() => {
    const fetchBooks = async () => {
      setLoading(true);
      setErrorMsg('');
      try {
        const user = auth.currentUser;
        if (!user) {
          setErrorMsg('User not logged in.');
          setBooks([]);
          setLoading(false);
          return;
        }
        const q = query(collection(db, 'books'), where('userId', '==', user.uid));
        const snapshot = await getDocs(q);
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setBooks(data);
      } catch (error) {
        setErrorMsg('Failed to load books.');
      } finally {
        setLoading(false);
      }
    };
    fetchBooks();
  }, []);

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.item}
      activeOpacity={0.8}
      onPress={() => router.push({ pathname: '/books/edit', params: { id: item.id } })}
    >
      <Text style={styles.title}>{item.name}</Text>
      <Text style={styles.desc}>Author: {item.author}</Text>
      <Text style={styles.price}>Price: ${item.price}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.homeButton} onPress={() => router.push('/home1')}>
        <Text style={styles.homeButtonText}>◀ Back</Text>
      </TouchableOpacity>

      <Text style={styles.heading}>📚 My Books</Text>

      {loading ? (
        <ActivityIndicator size="large" color="#d63384" style={styles.loading} />
      ) : errorMsg ? (
        <Text style={styles.error}>{errorMsg}</Text>
      ) : books.length === 0 ? (
        <Text style={styles.emptyText}>No books added yet. Start building your shelf!</Text>
      ) : (
        <FlatList
          data={books}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffe6f2', // soft pink background
    padding: 20,
    paddingTop: 40,
  },
  heading: {
    fontSize: 28,
    fontWeight: '700',
    color: '#a83279', // deep pink
    marginBottom: 20,
    textAlign: 'center',
  },
  item: {
    backgroundColor: '#fff0f6', // lighter pink card
    padding: 20,
    marginBottom: 12,
    borderRadius: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#d63384',
  },
  desc: {
    fontSize: 14,
    color: '#6b3e5c',
    marginTop: 6,
  },
  price: {
    fontSize: 14,
    color: '#a83279',
    marginTop: 4,
    fontWeight: '500',
  },
  loading: {
    marginTop: 40,
  },
  error: {
    color: 'red',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 30,
  },
  emptyText: {
    fontSize: 16,
    color: '#6b3e5c',
    textAlign: 'center',
    marginTop: 30,
  },
  homeButton: {
    position: 'absolute',
    top: 20,
    left: 20,
    backgroundColor: '#f06292',
    paddingVertical: 7,
    paddingHorizontal: 14,
    borderRadius: 20,
    elevation: 2,
  },
  homeButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#fff',
  },
});
