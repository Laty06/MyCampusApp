import React, { useContext, useEffect } from 'react';
import { ScrollView, View, StyleSheet } from 'react-native';
import { Button } from 'react-native-paper';
import { AuthContext } from '../context/AuthContext';
import Header from '../components/Header';
import InfoCard from '../components/InfoCard';
import { logout } from '../services/auth';

export default function ProfessorDashboard({ navigation }) {
  const { role, loading } = useContext(AuthContext);

  useEffect(() => {
    if (!loading && role !== 'professor') {
      navigation.replace('Login');
    }
  }, [role, loading]);

  if (loading || role !== 'professor') return null;

  const handleLogout = async () => {
    await logout();
    navigation.replace('Login');
  };

  return (
    <>
      <Header title="Espace Professeur" />

      <ScrollView style={styles.container}>
        <InfoCard title="Mes cours" content="Gérer mes cours" icon="book" />
        <InfoCard title="Étudiants" content="Voir les inscrits" icon="account-group" />
        <InfoCard title="Notes" content="Ajouter / modifier" icon="clipboard-text" />

        <View style={styles.actions}>
          <Button
            mode="contained"
            onPress={() => navigation.navigate('CreateCourseScreen')}
          >
            Créer un cours
          </Button>
          <Button
             mode="contained"
              onPress={() => navigation.navigate('ManageCourses')}
              style={{ marginTop: 10 }}
           >
              Gérer mes cours
          </Button>

          <Button
            mode="contained"
            style={{ marginTop: 10 }}
            onPress={() => navigation.navigate('ProfileScreen')}
          >
            Mon profil
          </Button>

          <Button
            mode="outlined"
            style={{ marginTop: 10 }}
            onPress={handleLogout}
          >
            Déconnexion
          </Button>
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#F4F6F8',
  },
  actions: {
    marginTop: 20,
  },
});
