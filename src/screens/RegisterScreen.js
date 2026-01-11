import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import {
  TextInput,
  Button,
  Text,
  Card,
  RadioButton,
} from 'react-native-paper';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth, db } from '../services/firebase';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { useNavigation } from '@react-navigation/native';

export default function RegisterScreen() {
  const navigation = useNavigation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('student');

  const handleRegister = async () => {
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      const uid = userCredential.user.uid;

      await setDoc(doc(db, 'users', uid), {
        email,
        role,
        createdAt: serverTimestamp(),
      });

      alert('Inscription réussie');
      navigation.replace('Login');
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Text style={styles.title}>Inscription EMSI</Text>

        <TextInput
          label="Email"
          mode="outlined"
          value={email}
          onChangeText={setEmail}
          style={styles.input}
        />

        <TextInput
          label="Mot de passe"
          mode="outlined"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          style={styles.input}
        />

        <Text style={styles.roleTitle}>Rôle</Text>

        <RadioButton.Group onValueChange={setRole} value={role}>
          <RadioButton.Item label="Étudiant" value="student" />
          <RadioButton.Item label="Professeur" value="professor" />
          <RadioButton.Item label="Administrateur" value="admin" />
        </RadioButton.Group>

        <Button
          mode="contained"
          onPress={handleRegister}
          style={styles.button}
        >
          S'inscrire
        </Button>

        {/* 🔙 Retour Login */}
        <Button
          mode="text"
          onPress={() => navigation.replace('Login')}
          style={styles.loginButton}
        >
          Déjà un compte ? Se connecter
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
    backgroundColor: '#F4F6F8',
  },
  card: {
    padding: 20,
    borderRadius: 14,
    elevation: 4,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#0B8457',
  },
  input: {
    marginBottom: 15,
  },
  roleTitle: {
    marginTop: 10,
    marginBottom: 5,
    fontWeight: 'bold',
  },
  button: {
    marginTop: 15,
    paddingVertical: 5,
  },
  loginButton: {
    marginTop: 10,
  },
});
