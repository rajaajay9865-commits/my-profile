import crypto from 'crypto';
import type { NextFunction, Request, Response } from 'express';
import type { DecodedIdToken } from 'firebase-admin/auth';
import { adminAuth } from '../lib/firebase-admin.ts';
import { getOrCreateUser, OWNER_ADMIN_EMAIL } from '../db/queries.ts';

export interface AuthRequest extends Request {
  user?: DecodedIdToken;
  authMode?: 'firebase' | 'api-key';
}

function timingSafeMatches(provided: string, expected: string): boolean {
  const providedBuf = Buffer.from(provided, 'utf8');
  const expectedBuf = Buffer.from(expected, 'utf8');
  if (providedBuf.length !== expectedBuf.length) {
    return false;
  }
  return crypto.timingSafeEqual(providedBuf, expectedBuf);
}

export const requireAdmin = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized: Missing authentication token.' });
  }

  const token = authHeader.slice('Bearer '.length).trim();
  if (!token) {
    return res.status(401).json({ error: 'Unauthorized: Empty authentication token.' });
  }

  // Optional server-side Bearer key support for external API deployments
  const configuredApiKey = process.env.ADMIN_API_KEY?.trim();
  if (configuredApiKey && configuredApiKey.length >= 16 && timingSafeMatches(token, configuredApiKey)) {
    req.authMode = 'api-key';
    return next();
  }

  try {
    const decodedToken = await adminAuth.verifyIdToken(token);
    const email = (decodedToken.email || '').trim().toLowerCase();
    if (!email) {
      return res.status(403).json({ error: 'Forbidden: Account email is required.' });
    }

    const dbUser = await getOrCreateUser(decodedToken.uid, email);
    const isAdmin = dbUser.role === 'admin' || email === OWNER_ADMIN_EMAIL;
    if (!isAdmin) {
      return res.status(403).json({
        error: 'Forbidden: Only the portfolio owner account can access Admin controls.',
      });
    }

    req.user = decodedToken;
    req.authMode = 'firebase';
    return next();
  } catch (error) {
    console.error('Admin authentication verification failed:', error);
    return res.status(401).json({ error: 'Unauthorized: Invalid or expired session token.' });
  }
};
