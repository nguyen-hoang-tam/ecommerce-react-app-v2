import {
  collection,
  addDoc,
  serverTimestamp,
  query,
  where,
  onSnapshot,
  doc,
  updateDoc,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';

export const createOrderAPI = async (orderData) => {
  const docRef = await addDoc(collection(db, 'orders'), {
    ...orderData,
    createdAt: serverTimestamp(),
    status: 'pending',
  });
  return docRef.id;
};

export const subscribeOrdersByUserAPI = (userId, onSuccess, onError) => {
  const q = query(
    collection(db, 'orders'),
    where('userId', '==', userId)
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const orders = snapshot.docs.map((docSnap) => ({
        id: docSnap.id,
        orderId: docSnap.id,
        ...docSnap.data(),
      }));

      orders.sort((a, b) => {
        const timeA = a.createdAt?.seconds ? a.createdAt.seconds * 1000 : new Date(a.createdAt || 0).getTime();
        const timeB = b.createdAt?.seconds ? b.createdAt.seconds * 1000 : new Date(b.createdAt || 0).getTime();
        return timeB - timeA;
      });

      onSuccess(orders);
    },
    (error) => {
      if (onError) onError(error);
    }
  );
};

export const cancelOrderAPI = async (orderId) => {
  await updateDoc(doc(db, 'orders', orderId), {
    status: 'cancelled',
  });
};