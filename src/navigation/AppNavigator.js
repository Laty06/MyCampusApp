import React, { useContext } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthContext } from '../context/AuthContext';

// Screens
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';

import AdminDashboard from '../screens/AdminDashboard';
import ProfessorDashboard from '../screens/ProfessorDashboard';
import StudentDashboard from '../screens/StudentDashboard';

import CreateCourseScreen from '../screens/CreateCourseScreen';
import AddGradeScreen from '../screens/AddGradeScreen';
import CourseStudentsScreen from '../screens/CourseStudentsScreen';
import SelectStudentScreen from '../screens/SelectStudentScreen';
import ManageUsers from '../screens/ManageUsers';
import ManageCourses from '../screens/ManageCourses';
import AddStudentToCourseScreen from '../screens/AddStudentToCourseScreen';


import ProfileScreen from '../screens/Profilescreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const { role } = useContext(AuthContext);

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      
      {/* Auth */}
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />


      {/* Dashboards */}
      <Stack.Screen name="AdminDashboard" component={AdminDashboard} />
      <Stack.Screen name="ProfessorDashboard" component={ProfessorDashboard} />
      <Stack.Screen name="StudentDashboard" component={StudentDashboard} />

      {/* Admin / Professor features */}
      <Stack.Screen name="CreateCourseScreen" component={CreateCourseScreen} />
      <Stack.Screen name="CourseStudentsScreen" component={CourseStudentsScreen}/>
      <Stack.Screen name="SelectStudentScreen" component={SelectStudentScreen} />
      <Stack.Screen name="AddStudentToCourseScreen"component={AddStudentToCourseScreen}/>
      <Stack.Screen name="AddGradeScreen" component={AddGradeScreen} />
      <Stack.Screen name="ManageUsers" component={ManageUsers} />
      <Stack.Screen name="ManageCourses" component={ManageCourses} />

      {/* Profiles */}
      <Stack.Screen name="ProfileScreen" component={ProfileScreen} />

    </Stack.Navigator>
  );
}
