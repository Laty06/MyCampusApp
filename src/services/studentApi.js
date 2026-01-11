import { collection, query, where, getDocs } from 'firebase/firestore';
import { db, auth } from './firebase';

export const getStudentData = async () => {
  const uid = auth.currentUser.uid;

  // 🔔 Notifications
  const notifQuery = query(
    collection(db, 'notifications'),
    where('userId', '==', uid)
  );
  const notifSnap = await getDocs(notifQuery);
  const notifications = notifSnap.docs.map(d => d.data().message);

  // 📝 Notes
  const gradesQuery = query(
  collection(db, 'grades'),
  where('studentId', '==', uid)
);

const gradesSnap = await getDocs(gradesQuery);

const grades = gradesSnap.docs.map(d => ({
  course: d.data().courseName,
  grade: d.data().grade
}));
  // 📚 Cours où l’étudiant est inscrit
  const coursesSnap = await getDocs(collection(db, 'courses'));
  const courses = coursesSnap.docs
    .map(d => ({ id: d.id, ...d.data() }))
    .filter(course => course.students?.includes(uid))
    .map(course => course.name);

  return {
    courses,
    grades,
    notifications,
  };
};
