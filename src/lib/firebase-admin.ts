import { applicationDefault, cert, getApps, initializeApp, type App } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { getStorage } from "firebase-admin/storage";

function createFirebaseAdminApp(): App | null {
  const existing = getApps()[0];
  if (existing) return existing;

  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");
  const storageBucket = process.env.FIREBASE_STORAGE_BUCKET;
  const hasServiceAccount = Boolean(projectId && clientEmail && privateKey);
  const hasApplicationDefaultCredentials = Boolean(process.env.GOOGLE_APPLICATION_CREDENTIALS);

  if (!projectId || (!hasServiceAccount && !hasApplicationDefaultCredentials)) return null;

  return initializeApp({
    projectId,
    storageBucket,
    credential: hasServiceAccount
      ? cert({ projectId, clientEmail, privateKey })
      : applicationDefault(),
  });
}

export function getFirebaseFirestore() {
  const app = createFirebaseAdminApp();
  return app ? getFirestore(app) : null;
}

export function getFirebaseStorageBucket() {
  const app = createFirebaseAdminApp();
  if (!app || !process.env.FIREBASE_STORAGE_BUCKET) return null;
  return getStorage(app).bucket(process.env.FIREBASE_STORAGE_BUCKET);
}

export function isFirebaseAdminConfigured() {
  return Boolean(
    process.env.FIREBASE_PROJECT_ID &&
      (process.env.GOOGLE_APPLICATION_CREDENTIALS ||
        (process.env.FIREBASE_CLIENT_EMAIL && process.env.FIREBASE_PRIVATE_KEY)),
  );
}
