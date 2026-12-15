import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocFromServer,
  getDocs,
  getFirestore,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import {
  type CategoryId,
  type CategoryPlan,
  type ChecklistMap,
  type CoupleProfile,
  FIELD_LIMITS,
} from '../types/wedding';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}
testConnection();

function clip(value: string | undefined, max: number): string {
  return (value ?? '').trim().slice(0, max);
}

export async function signInWithGoogle(): Promise<User> {
  const result = await signInWithPopup(auth, googleProvider);
  return result.user;
}

export async function signOutCouple(): Promise<void> {
  await signOut(auth);
}

export async function fetchCoupleProfile(uid: string): Promise<CoupleProfile | null> {
  const path = `couples/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'couples', uid));
    if (!snap.exists()) return null;
    return snap.data() as CoupleProfile;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function createCoupleProfile(
  uid: string,
  input: Omit<CoupleProfile, 'ownerId' | 'createdAt' | 'updatedAt'>
): Promise<CoupleProfile> {
  const path = `couples/${uid}`;
  const payload = {
    ownerId: uid,
    partner1FirstName: clip(input.partner1FirstName, FIELD_LIMITS.NAME_MAX),
    partner1LastName: clip(input.partner1LastName, FIELD_LIMITS.NAME_MAX),
    partner2FirstName: clip(input.partner2FirstName, FIELD_LIMITS.NAME_MAX),
    partner2LastName: clip(input.partner2LastName, FIELD_LIMITS.NAME_MAX),
    timeline: input.timeline,
    ...(input.targetDateLabel
      ? { targetDateLabel: clip(input.targetDateLabel, FIELD_LIMITS.LABEL_MAX) }
      : {}),
    province: clip(input.province, FIELD_LIMITS.LABEL_MAX),
    district: clip(input.district, FIELD_LIMITS.LABEL_MAX),
    onboardingCompleted: Boolean(input.onboardingCompleted),
    checklist: {
      venue: Boolean(input.checklist.venue),
      rings: Boolean(input.checklist.rings),
      attire: Boolean(input.checklist.attire),
      prewedding: Boolean(input.checklist.prewedding),
      favors: Boolean(input.checklist.favors),
      photoVideo: Boolean(input.checklist.photoVideo),
      cards: Boolean(input.checklist.cards),
      extras: Boolean(input.checklist.extras),
    },
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'couples', uid), payload);
    return {
      ...payload,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateCoupleDetails(
  uid: string,
  updates: {
    partner1FirstName: string;
    partner1LastName: string;
    partner2FirstName: string;
    partner2LastName: string;
    timeline: CoupleProfile['timeline'];
    targetDateLabel?: string;
    province: string;
    district: string;
  }
): Promise<void> {
  const path = `couples/${uid}`;
  try {
    await updateDoc(doc(db, 'couples', uid), {
      partner1FirstName: clip(updates.partner1FirstName, FIELD_LIMITS.NAME_MAX),
      partner1LastName: clip(updates.partner1LastName, FIELD_LIMITS.NAME_MAX),
      partner2FirstName: clip(updates.partner2FirstName, FIELD_LIMITS.NAME_MAX),
      partner2LastName: clip(updates.partner2LastName, FIELD_LIMITS.NAME_MAX),
      timeline: updates.timeline,
      targetDateLabel: clip(updates.targetDateLabel, FIELD_LIMITS.LABEL_MAX),
      province: clip(updates.province, FIELD_LIMITS.LABEL_MAX),
      district: clip(updates.district, FIELD_LIMITS.LABEL_MAX),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function updateCoupleChecklist(
  uid: string,
  checklist: ChecklistMap
): Promise<void> {
  const path = `couples/${uid}`;
  try {
    await updateDoc(doc(db, 'couples', uid), {
      checklist: {
        venue: Boolean(checklist.venue),
        rings: Boolean(checklist.rings),
        attire: Boolean(checklist.attire),
        prewedding: Boolean(checklist.prewedding),
        favors: Boolean(checklist.favors),
        photoVideo: Boolean(checklist.photoVideo),
        cards: Boolean(checklist.cards),
        extras: Boolean(checklist.extras),
      },
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function fetchCategoryPlans(
  uid: string
): Promise<Partial<Record<CategoryId, CategoryPlan>>> {
  const path = `couples/${uid}/plans`;
  try {
    const q = query(
      collection(db, 'couples', uid, 'plans'),
      where('ownerId', '==', uid),
      limit(12)
    );
    const snap = await getDocs(q);
    const map: Partial<Record<CategoryId, CategoryPlan>> = {};
    snap.forEach((docSnap) => {
      const data = docSnap.data() as CategoryPlan;
      map[data.categoryId] = data;
    });
    return map;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveCategoryPlan(
  uid: string,
  categoryId: CategoryId,
  planInput: Partial<Omit<CategoryPlan, 'ownerId' | 'categoryId' | 'updatedAt'>>,
  existsInDb: boolean
): Promise<CategoryPlan> {
  const path = `couples/${uid}/plans/${categoryId}`;
  const cleanPayload: Record<string, unknown> = {
    ownerId: uid,
    categoryId,
    completed: Boolean(planInput.completed),
    updatedAt: serverTimestamp(),
  };

  if (planInput.selectedVendorId !== undefined) {
    cleanPayload.selectedVendorId = clip(planInput.selectedVendorId, FIELD_LIMITS.VENDOR_ID_MAX);
  }
  if (planInput.selectedVendorName !== undefined) {
    cleanPayload.selectedVendorName = clip(planInput.selectedVendorName, FIELD_LIMITS.VENDOR_NAME_MAX);
  }
  if (planInput.vendorPhone !== undefined) {
    cleanPayload.vendorPhone = clip(planInput.vendorPhone, FIELD_LIMITS.PHONE_MAX);
  }
  if (planInput.estimatedBudget !== undefined && Number.isFinite(planInput.estimatedBudget)) {
    cleanPayload.estimatedBudget = Math.max(0, Math.min(100000000, Number(planInput.estimatedBudget)));
  }
  if (planInput.notes !== undefined) {
    cleanPayload.notes = clip(planInput.notes, FIELD_LIMITS.NOTES_MAX);
  }
  if (planInput.province !== undefined) {
    cleanPayload.province = clip(planInput.province, FIELD_LIMITS.LABEL_MAX);
  }
  if (planInput.district !== undefined) {
    cleanPayload.district = clip(planInput.district, FIELD_LIMITS.LABEL_MAX);
  }
  if (planInput.ringStyle !== undefined) {
    cleanPayload.ringStyle = clip(planInput.ringStyle, FIELD_LIMITS.LABEL_MAX);
  }
  if (planInput.favorMaxPrice !== undefined && Number.isFinite(planInput.favorMaxPrice)) {
    cleanPayload.favorMaxPrice = Math.max(0, Math.min(100000, Number(planInput.favorMaxPrice)));
  }
  if (planInput.favorQuantity !== undefined && Number.isFinite(planInput.favorQuantity)) {
    cleanPayload.favorQuantity = Math.max(0, Math.min(100000, Number(planInput.favorQuantity)));
  }
  if (planInput.selectedLocations !== undefined) {
    cleanPayload.selectedLocations = planInput.selectedLocations
      .slice(0, FIELD_LIMITS.ARRAY_MAX)
      .map((s) => clip(s, FIELD_LIMITS.LABEL_MAX));
  }
  if (planInput.selectedExtras !== undefined) {
    cleanPayload.selectedExtras = planInput.selectedExtras
      .slice(0, FIELD_LIMITS.ARRAY_MAX)
      .map((s) => clip(s, FIELD_LIMITS.LABEL_MAX));
  }
  if (planInput.cardTemplate !== undefined) {
    cleanPayload.cardTemplate = clip(planInput.cardTemplate, FIELD_LIMITS.LABEL_MAX);
  }
  if (planInput.cardTitle !== undefined) {
    cleanPayload.cardTitle = clip(planInput.cardTitle, FIELD_LIMITS.CARD_TITLE_MAX);
  }
  if (planInput.cardDateText !== undefined) {
    cleanPayload.cardDateText = clip(planInput.cardDateText, FIELD_LIMITS.CARD_DATE_MAX);
  }
  if (planInput.cardVenueText !== undefined) {
    cleanPayload.cardVenueText = clip(planInput.cardVenueText, FIELD_LIMITS.CARD_VENUE_MAX);
  }
  if (planInput.cardMessage !== undefined) {
    cleanPayload.cardMessage = clip(planInput.cardMessage, FIELD_LIMITS.CARD_MESSAGE_MAX);
  }
  if (planInput.cardSentToShop !== undefined) {
    cleanPayload.cardSentToShop = Boolean(planInput.cardSentToShop);
  }

  try {
    const ref = doc(db, 'couples', uid, 'plans', categoryId);
    if (existsInDb) {
      const updateFields = { ...cleanPayload };
      delete updateFields.ownerId;
      delete updateFields.categoryId;
      await updateDoc(ref, updateFields);
    } else {
      await setDoc(ref, cleanPayload);
    }
    return {
      ...planInput,
      ownerId: uid,
      categoryId,
      completed: Boolean(planInput.completed),
      updatedAt: new Date(),
    };
  } catch (error) {
    handleFirestoreError(
      error,
      existsInDb ? OperationType.UPDATE : OperationType.CREATE,
      path
    );
  }
}
