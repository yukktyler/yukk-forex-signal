import { webcrypto } from 'node:crypto';

const pair = await webcrypto.subtle.generateKey(
  { name: 'ECDSA', namedCurve: 'P-256' },
  true,
  ['sign', 'verify']
);
const publicKey = new Uint8Array(await webcrypto.subtle.exportKey('raw', pair.publicKey));
const privateKey = new Uint8Array(await webcrypto.subtle.exportKey('pkcs8', pair.privateKey));
const toBase64Url = bytes => Buffer.from(bytes).toString('base64url');

console.log('VAPID_PUBLIC_KEY=' + toBase64Url(publicKey));
console.log('VAPID_PRIVATE_KEY=' + toBase64Url(privateKey));
console.log('VAPID_SUBJECT=mailto:YOUR-REAL-CONTACT-EMAIL');
console.error('\nKeep VAPID_PRIVATE_KEY secret. Do not commit it or paste it into chat.');
