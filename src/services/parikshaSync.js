import {
  collection,
  doc,
  onSnapshot,
  setDoc,
  deleteDoc,
  updateDoc,
  query,
  orderBy,
  where,
} from 'firebase/firestore';
import { db } from '../firebase';

export function subscribeTests(callback) {
  const q = query(collection(db, 'tests'), orderBy('createdAt', 'desc'));
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      callback(list);
    },
    () => callback([])
  );
}

export function subscribeThumbnails(callback) {
  return onSnapshot(
    collection(db, 'examThumbnails'),
    (snap) => {
      const map = {};
      snap.docs.forEach((d) => {
        const data = d.data();
        if (data?.url) map[d.id] = data.url;
      });
      callback(map);
    },
    () => callback({})
  );
}

export function subscribePayments(callback) {
  const q = query(collection(db, 'payments'), orderBy('createdAt', 'desc'));
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      callback(list);
    },
    () => callback([])
  );
}

export function subscribeUserResults(userId, callback) {
  if (!userId) {
    callback([]);
    return () => {};
  }
  const q = query(collection(db, 'results'), where('userId', '==', userId));
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a, b) => String(b.completedAt || '').localeCompare(String(a.completedAt || '')));
      callback(list);
    },
    () => callback([])
  );
}

export async function saveResultToCloud(userId, result) {
  if (!userId) return null;
  const id = result.id || `res-${Date.now()}`;
  const payload = {
    ...result,
    id,
    userId,
    completedAt: result.completedAt || new Date().toISOString(),
  };
  await setDoc(doc(db, 'results', id), payload);
  return payload;
}

export async function saveUserProfileToCloud(userData) {
  const uid = userData?.uid || userData?.id;
  if (!uid) return;
  await setDoc(
    doc(db, 'users', uid),
    {
      ...userData,
      uid,
      updatedAt: new Date().toISOString(),
    },
    { merge: true }
  );
}

export async function submitPaymentUTR(payment) {
  const id = payment.id || `pay-${Date.now()}`;
  const payload = {
    student: payment.student,
    plan: payment.plan,
    utr: payment.utr,
    status: 'Pending',
    createdAt: new Date().toISOString(),
  };
  await setDoc(doc(db, 'payments', id), payload);
  return { id, ...payload };
}

export async function saveTestToCloud(test) {
  await setDoc(doc(db, 'tests', test.id), test);
}

export async function deleteTestFromCloud(testId) {
  await deleteDoc(doc(db, 'tests', testId));
}

export async function updatePaymentStatusCloud(payId, status) {
  await updateDoc(doc(db, 'payments', payId), { status });
}
