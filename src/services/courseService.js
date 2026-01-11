import { addDoc, collection, updateDoc, doc, arrayUnion } from 'firebase/firestore';
import { db } from './firebase';

export const createCourse = async (name, professorId) => {
  const courseRef = await addDoc(collection(db, 'courses'), {
    name,
    professorId,
    students: [],
  });

  return courseRef.id;
};

export const addStudentToCourse = async (courseId, studentUid) => {
  await updateDoc(doc(db, 'courses', courseId), {
    students: arrayUnion(studentUid),
  });
};
