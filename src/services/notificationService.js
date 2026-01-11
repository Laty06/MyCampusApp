import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from './firebase';

export const sendNotification = async (userId, message) => {
  await addDoc(collection(db, 'notifications'), {
    userId,
    message,
    createdAt: serverTimestamp(),
  });
};
