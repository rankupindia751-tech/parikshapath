import {
  collection,
  doc,
  onSnapshot,
  setDoc,
  deleteDoc,
  updateDoc,
  query,
  where,
} from 'firebase/firestore';
import { db } from '../firebase';

const toTime = (val) => {
  if (!val) return 0;
  if (typeof val?.toMillis === 'function') return val.toMillis();
  const t = Date.parse(String(val));
  return Number.isNaN(t) ? 0 : t;
};

export function subscribeTests(callback) {
  return onSnapshot(
    collection(db, 'tests'),
    (snap) => {
      const list = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort(
          (a, b) =>
            toTime(b.createdAt || b.updatedAt) -
            toTime(a.createdAt || a.updatedAt)
        );
      callback(list);
    },
    (err) => {
      console.error('subscribeTests error:', err);
      callback([]);
    }
  );
}

export function subscribeThumbnails(callback) {
  return onSnapshot(
    collection(db, 'examThumbnails'),
    (snap) => {
      const map = {};
      snap.docs.forEach((d) => {
        const data = d.data() || {};
        const img = data.src || data.url || '';
        const price =
          data.price !== undefined && data.price !== null && data.price !== ''
            ? Number(data.price)
            : null;
        const strikePrice =
          data.strikePrice !== undefined &&
          data.strikePrice !== null &&
          data.strikePrice !== ''
            ? Number(data.strikePrice)
            : null;

        if (img || price !== null || strikePrice !== null) {
          map[d.id] = {
            src: img,
            price,
            strikePrice,
          };
        }
      });
      callback(map);
    },
    (err) => {
      console.error('subscribeThumbnails error:', err);
      callback({});
    }
  );
}

export function subscribePayments(callback) {
  return onSnapshot(
    collection(db, 'payments'),
    (snap) => {
      const list = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort(
          (a, b) =>
            toTime(b.createdAt || b.updatedAt) -
            toTime(a.createdAt || a.updatedAt)
        );
      callback(list);
    },
    (err) => {
      console.error('subscribePayments error:', err);
      callback([]);
    }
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
        .sort((a, b) =>
          String(b.completedAt || '').localeCompare(String(a.completedAt || ''))
        );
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
  const email = String(
    payment.userEmail || payment.email || payment.student || ''
  ).trim();
  const utr = String(payment.utr || '').trim();
  if (!email) throw new Error('Email required');
  if (!utr) throw new Error('UTR required');

  const payload = {
    id,
    student: payment.student || email,
    userEmail: email,
    plan: payment.plan || 'Annual Pass',
    utr,
    status: 'Pending',
    createdAt: new Date().toISOString(),
  };
  await setDoc(doc(db, 'payments', id), payload);
  return payload;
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
