import { useRouter } from 'expo-router';
import { signOut } from 'firebase/auth';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { auth } from '../firebase';

export default function Home() {
  const router = useRouter();

  const handleLogout = async () => {
    await signOut(auth);
    router.replace('/login');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📚 Welcome to ShelfWise!</Text>

      <View style={styles.buttonGroup}>
        <TouchableOpacity
          style={styles.mainButton}
          onPress={() => router.push('books/list')} // TODO: rename to book/list
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>View Books</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.mainButton}
          onPress={() => router.push('books/add')} // TODO: rename to book/add
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>Add Book</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.logoutButton}
        onPress={handleLogout}
        activeOpacity={0.8}
      >
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    backgroundColor: '#ffe6f2', // pink background
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 40,
    textAlign: 'center',
    color: '#a83279',
  },
  buttonGroup: {
    gap: 16,
    marginBottom: 50,
    alignItems: 'center',
  },
  mainButton: {
    backgroundColor: '#d63384',
    paddingVertical: 14,
    paddingHorizontal: 60,
    borderRadius: 30,
    elevation: 3,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  logoutButton: {
    backgroundColor: '#f06292',
    paddingVertical: 12,
    borderRadius: 25,
    alignItems: 'center',
    elevation: 2,
  },
  logoutText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
