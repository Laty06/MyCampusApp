import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { Text, Button, Avatar } from 'react-native-paper';
import * as ImagePicker from 'expo-image-picker';
import { auth, db } from '../services/firebase';
import { uploadAvatar } from '../services/uploadAvatar';
import { doc, getDoc } from 'firebase/firestore';

import avatarPlaceholder from '../assets/avatar-placeholder.png';

export default function ProfileScreen() {
  const user = auth.currentUser;

  const [role, setRole] = useState('');
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [changed, setChanged] = useState(false);

  // 🔹 charger rôle
  useEffect(() => {
    const loadRole = async () => {
      if (!user) return;
      const snap = await getDoc(doc(db, 'users', user.uid));
      if (snap.exists()) setRole(snap.data().role);
    };
    loadRole();
  }, []);

  // 🔹 choisir image
  const pickImage = async () => {
    console.log('📸 Bouton changer cliqué');

    const { status } =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (status !== 'granted') {
      Alert.alert(
        'Permission refusée',
        'Autorise l’accès aux photos depuis les paramètres'
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaType.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    console.log('📦 Result:', result);

    if (!result.canceled) {
      setImage(result.assets[0].uri);
      setChanged(true);
    }
  };

  // 🔹 upload
  const handleUpload = async () => {
    try {
      setLoading(true);
      await uploadAvatar(image);
      Alert.alert('Succès', 'Photo mise à jour');
      setChanged(false);
    } catch (e) {
      Alert.alert('Erreur', 'Upload échoué');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Avatar.Image
        size={140}
        source={
          image
            ? { uri: image }
            : avatarPlaceholder
        }
      />

      <Text style={styles.email}>{user?.email}</Text>
      <Text style={styles.role}>{role.toUpperCase()}</Text>

      <Button
        mode="outlined"
        onPress={pickImage}
        style={styles.btn}
      >
        Changer la photo
      </Button>

      <Button
        mode="contained"
        onPress={handleUpload}
        disabled={!changed}
        loading={loading}
        style={styles.btn}
      >
        Enregistrer
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F4F6F8',
    padding: 20,
  },
  email: {
    marginTop: 15,
    fontSize: 16,
    fontWeight: '600',
  },
  role: {
    marginBottom: 20,
    color: '#666',
  },
  btn: {
    width: '70%',
    marginTop: 10,
  },
});
