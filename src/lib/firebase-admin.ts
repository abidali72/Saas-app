let adminAuthInstance: any = null;

function getAdminModule() {
  if (adminAuthInstance) return adminAuthInstance;

  const { initializeApp, getApps, cert } = require("firebase-admin/app");
  const { getAuth } = require("firebase-admin/auth");

  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = (process.env.FIREBASE_PRIVATE_KEY || "").replace(/\\n/g, "\n");

  if (!projectId || !clientEmail || !privateKey) {
    return null;
  }

  const adminApp =
    getApps().length === 0
      ? initializeApp({
          credential: cert({ projectId, clientEmail, privateKey }),
          projectId,
        })
      : getApps()[0];

  adminAuthInstance = getAuth(adminApp);
  return adminAuthInstance;
}

export async function verifyIdToken(idToken: string) {
  const auth = getAdminModule();
  if (auth) {
    return auth.verifyIdToken(idToken);
  }

  const payload = idToken.split(".")[1];
  const decoded = Buffer.from(payload, "base64").toString("utf-8");
  const claims = JSON.parse(decoded);

  return {
    uid: claims.uid || claims.sub,
    email: claims.email,
    name: claims.name,
    picture: claims.picture,
    email_verified: claims.email_verified,
  };
}
