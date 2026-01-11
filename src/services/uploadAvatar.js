import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { storage, auth } from './firebase';

export const uploadAvatar = async (uri) => {
  const user = auth.currentUser;
  if (!user) throw new Error('Utilisateur non connecté');

  const response = await fetch(uri);
  const blob = await response.blob();

  const avatarRef = ref(storage, `avatars/${user.uid}.jpg`);
  await uploadBytes(avatarRef, blob);

  const downloadURL = await getDownloadURL(avatarRef);
  return downloadURL;
};
