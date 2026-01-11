import React, { useContext, useEffect, useState } from 'react';
import { ScrollView, View, StyleSheet } from 'react-native';
import { Button } from 'react-native-paper';
import { AuthContext } from '../context/AuthContext';
import Header from '../components/Header';
import InfoCard from '../components/InfoCard';
import { logout } from '../services/auth';
import { getStudentData } from '../services/studentApi';

export default function StudentDashboard({ navigation }) {
  const { role, loading } = useContext(AuthContext);
  const [data, setData] = useState({
    courses: [],
    grades: [],
    notifications: [],
  });

  useEffect(() => {
    if (!loading && role !== 'student') {
      navigation.replace('Login');
    }

    const loadData = async () => {
      const result = await getStudentData();
      setData(result);
    };

    loadData();
  }, [role, loading]);

  if (loading || role !== 'student') return null;

  const handleLogout = async () => {
    await logout();
    navigation.replace('Login');
  };

  return (
    <>
      <Header title="Espace Étudiant" />

      <ScrollView style={styles.container}>
        <InfoCard
          title="Mes cours"
          content={data.courses.length ? data.courses.join('\n') : 'Aucun cours'}
          icon="book"
        />

        <InfoCard
          title="Mes notes"
          content={data.grades.length ? data.grades.map(g => `${g.course} : ${g.grade}`).join('\n'): 'Aucune note' }
           icon="school"
        />

        <InfoCard
          title="Notifications"
          content={data.notifications.length ? data.notifications.join('\n') : 'Aucune notification'}
          icon="bell"
        />
       <Button
          mode="contained"
          style={{ marginTop: 10 }}
           onPress={() => navigation.navigate('ProfileScreen')}
            >
            Mon profil
           </Button>
        <View style={styles.actions}>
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
