import { collection, getDocs, query, where, doc, updateDoc, increment } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export const getVouchersAPI = async (userId = null) => {
  const q = query(
    collection(db, 'vouchers'),
    where('isActive', '==', true)
  );
  const snapshot = await getDocs(q);

  return snapshot.docs
    .map((d) => ({ id: d.id, ...d.data() }))
    .filter((v) => {
      const usedCount = v.usageCount || 0;
      const limit = v.usageLimit ?? Infinity;
      const alreadyUsed = userId ? (v.usedBy || []).includes(userId) : false;

      return usedCount < limit && !alreadyUsed;
    });
};

export const getVoucherByCodeAPI = async (code) => {
  const q = query(
    collection(db, 'vouchers'),
    where('code', '==', code),
    where('isActive', '==', true)
  );
  const snapshot = await getDocs(q);

  if (snapshot.empty) return null;

  return {
    id: snapshot.docs[0].id,
    ...snapshot.docs[0].data(),
  };
};

export const updateVoucherUsageAPI = async (voucherId, userId) => {
  const ref = doc(db, 'vouchers', voucherId);

  await runTransaction(db, async (transaction) => {
    const snap = await transaction.get(ref);
    if (!snap.exists()) throw new Error('Voucher không tồn tại!');

    const data = snap.data();
    const usedBy = data.usedBy || [];
    const currentCount = data.usageCount || 0;
    const limit = data.usageLimit ?? Infinity;

    if (userId && usedBy.includes(userId)) {
      throw new Error('Bạn đã sử dụng mã giảm giá này rồi!');
    }
    if (currentCount >= limit) {
      throw new Error('Mã giảm giá đã hết lượt sử dụng!');
    }

    const nextCount = currentCount + 1;
    transaction.update(ref, {
      usageCount: nextCount,
      usedBy: userId ? [...usedBy, userId] : usedBy,
      isActive: nextCount < limit,
    });
  });
};
