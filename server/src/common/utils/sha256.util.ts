import { createHash, timingSafeEqual } from 'crypto';

export const hashSha256 = (data: string) =>
  createHash('sha256').update(data).digest('hex');

export const compareSha256 = (data: string, hash: string) => {
  const a = Buffer.from(hashSha256(data));
  const b = Buffer.from(hash);
  return a.length === b.length && timingSafeEqual(a, b);
};
