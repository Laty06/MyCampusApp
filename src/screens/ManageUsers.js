import React, { useEffect, useState, useContext } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { Button, Card } from 'react-native-paper';
import { collection, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../services/firebase';
import { AuthContext } from '../context/AuthContext';

export default function ManageUsers() {
  const { role } = useContext(AuthContext);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    if (role === 'admin') fetchUsers();
  }, []);

  const fetchUsers = async () => {
    const snapshot = await getDocs(collection(db, 'users'));
    setUsers(snapshot.docs.map(d => ({ id: d.id, ...d.data() })));
  };

  const deleteUser = async (id) => {
    await deleteDoc(doc(db, 'users', id));
    fetchUsers();
  };

  if (role !== 'admin') return null;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Gestion des utilisateurs</Text>

      <FlatList
        data={users}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <Card style={styles.card}>
            <Text>{item.email}</Text>
            <Text>Rôle : {item.role}</Text>

            <Button
              mode="outlined"
              textColor="red"
              onPress={() => deleteUser(item.id)}
            >
              Supprimer
            </Button>
          </Card>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 16 },
  card: { marginBottom: 12, padding: 12 },
});
