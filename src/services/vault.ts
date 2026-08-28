import { createCipheriv, createDecipheriv, createHash, randomBytes } from "crypto";

const MASTER_SECRET = process.env.VAULT_MASTER_KEY || process.env.NEXTAUTH_SECRET || "socialsync-default-vault-key";
const KEY = createHash("sha256").update(MASTER_SECRET).digest();
const IV_LENGTH = 12;

export function encryptPayload(payload: string): string {
  const iv = randomBytes(IV_LENGTH);
  const cipher = createCipheriv("aes-256-gcm", KEY, iv);
  const encrypted = Buffer.concat([cipher.update(payload, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return `${iv.toString("hex")}:${tag.toString("hex")}:${encrypted.toString("hex")}`;
}

export function decryptPayload(cipherText: string): string {
  const [ivHex, tagHex, encryptedHex] = cipherText.split(":");
  if (!ivHex || !tagHex || !encryptedHex) {
    throw new Error("Invalid encrypted payload format");
  }

  const iv = Buffer.from(ivHex, "hex");
  const tag = Buffer.from(tagHex, "hex");
  const encrypted = Buffer.from(encryptedHex, "hex");

  const decipher = createDecipheriv("aes-256-gcm", KEY, iv);
  decipher.setAuthTag(tag);
  const decrypted = Buffer.concat([decipher.update(encrypted), decipher.final()]);

  return decrypted.toString("utf8");
}
