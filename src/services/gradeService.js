import { addDoc, collection } from 'firebase/firestore';
import { db } from './firebase';

export const addGrade = async (studentId, courseId, grade) => {
  await addDoc(collection(db, 'grades'), {
    studentId,
    courseId,
    courseName,
    grade
  });
};
