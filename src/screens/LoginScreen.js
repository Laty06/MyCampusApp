import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { TextInput, Button, Text, Card } from 'react-native-paper';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../services/firebase';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../services/firebase';
import { useNavigation } from '@react-navigation/native';

export default function LoginScreen() {
  const navigation = useNavigation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
const handleLogin = async () => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const uid = userCredential.user.uid;

    const userRef = doc(db, 'users', uid);
    const userSnap = await getDoc(userRef);

    if (!userSnap.exists()) {
      alert("Profil utilisateur introuvable");
      return;
    }

    const role = userSnap.data().role;

    if (role === 'student') navigation.replace('StudentDashboard');
    else if (role === 'professor') navigation.replace('ProfessorDashboard');
    else if (role === 'admin') navigation.replace('AdminDashboard');
    else alert("Rôle inconnu");

  } catch (error) {
    alert(error.message);
  }
  };

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Text variant="headlineMedium" style={styles.title}>MyCampus EMSI</Text>

        <TextInput
          label="Email"
          value={email}
          onChangeText={setEmail}
          style={styles.input}
        />

        <TextInput
          label="Mot de passe"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          style={styles.input}
        />

        <Button mode="contained" onPress={handleLogin} style={styles.button}>
          Se connecter
        </Button>

        <Button onPress={() => navigation.navigate('Register')}>
          Créer un compte
        </Button>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    padding: 20,
    borderRadius: 12,
  },
  title: {
    textAlign: 'center',
    marginBottom: 20,
    color: '#0B8457',
  },
  input: {
    marginBottom: 15,
  },
  button: {
    marginTop: 10,
  },
});
