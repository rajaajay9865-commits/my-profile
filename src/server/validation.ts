export const ALLOWED_CATEGORIES = ['AI & NLP', 'Full-Stack', 'IoT & Hardware'] as const;
export type ProjectCategory = (typeof ALLOWED_CATEGORIES)[number];

export interface ValidatedProjectInput {
  slug: string;
  title: string;
  category: ProjectCategory;
  description: string;
  techStack: string[];
  imageUrl: string;
  githubUrl: string;
  liveUrl: string;
  highlights: string;
  displayOrder: number;
}

export interface ValidatedContactInput {
  name: string;
  email: string;
  message: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 72) || `project-${Date.now()}`;
}

export function sanitizeExternalUrl(raw: unknown): { ok: true; value: string } | { ok: false; error: string } {
  if (raw === undefined || raw === null || String(raw).trim() === '') {
    return { ok: true, value: '' };
  }
  const value = String(raw).trim();
  if (value.length > 500) {
    return { ok: false, error: 'URL exceeds maximum length.' };
  }
  try {
    const parsed = new URL(value);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return { ok: false, error: 'URL must start with https:// or http://.' };
    }
    return { ok: true, value: parsed.toString() };
  } catch {
    return { ok: false, error: 'Please enter a valid URL starting with https://.' };
  }
}

export function sanitizeImageUrl(raw: unknown): { ok: true; value: string } | { ok: false; error: string } {
  if (raw === undefined || raw === null || String(raw).trim() === '') {
    return { ok: true, value: '' };
  }
  const value = String(raw).trim();
  if (value.startsWith('/src/assets/images/') && !value.includes('..')) {
    return { ok: true, value };
  }
  return sanitizeExternalUrl(value);
}

export function isSafeWebhookUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host === '0.0.0.0' ||
      host === '169.254.169.254' ||
      host.endsWith('.local') ||
      host.endsWith('.internal') ||
      /^10\./.test(host) ||
      /^192\.168\./.test(host) ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host)
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

export function validateProjectPayload(
  body: Record<string, unknown>,
  isUpdate = false
): { ok: true; data: Partial<ValidatedProjectInput> } | { ok: false; error: string } {
  const result: Partial<ValidatedProjectInput> = {};

  if (!isUpdate || body.title !== undefined) {
    const title = String(body.title ?? '').trim();
    if (title.length < 2 || title.length > 120) {
      return { ok: false, error: 'Project title must be between 2 and 120 characters.' };
    }
    result.title = title;
    if (!isUpdate) {
      result.slug = `${slugify(title)}-${Date.now().toString(36).slice(-4)}`;
    }
  }

  if (!isUpdate || body.category !== undefined) {
    const category = String(body.category ?? '').trim();
    if (!ALLOWED_CATEGORIES.includes(category as ProjectCategory)) {
      return { ok: false, error: `Category must be one of: ${ALLOWED_CATEGORIES.join(', ')}.` };
    }
    result.category = category as ProjectCategory;
  }

  if (!isUpdate || body.description !== undefined) {
    const description = String(body.description ?? '').trim();
    if (description.length < 10 || description.length > 900) {
      return { ok: false, error: 'Description must be between 10 and 900 characters.' };
    }
    result.description = description;
  }

  if (!isUpdate || body.techStack !== undefined) {
    let items: string[] = [];
    if (Array.isArray(body.techStack)) {
      items = body.techStack.map((t) => String(t).trim()).filter(Boolean);
    } else if (typeof body.techStack === 'string') {
      items = body.techStack
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);
    }
    if (items.length === 0 || items.length > 12) {
      return { ok: false, error: 'Provide between 1 and 12 technologies in the tech stack.' };
    }
    result.techStack = items.map((t) => t.slice(0, 40));
  }

  if (body.imageUrl !== undefined || !isUpdate) {
    const checked = sanitizeImageUrl(body.imageUrl);
    if (!checked.ok) return { ok: false, error: `Image URL: ${checked.error}` };
    result.imageUrl = checked.value;
  }

  if (body.githubUrl !== undefined || !isUpdate) {
    const checked = sanitizeExternalUrl(body.githubUrl);
    if (!checked.ok) return { ok: false, error: `GitHub URL: ${checked.error}` };
    result.githubUrl = checked.value;
  }

  if (body.liveUrl !== undefined || !isUpdate) {
    const checked = sanitizeExternalUrl(body.liveUrl);
    if (!checked.ok) return { ok: false, error: `Live Demo URL: ${checked.error}` };
    result.liveUrl = checked.value;
  }

  if (body.highlights !== undefined || !isUpdate) {
    result.highlights = String(body.highlights ?? '').trim().slice(0, 320);
  }

  if (body.displayOrder !== undefined || !isUpdate) {
    const num = Number(body.displayOrder ?? 10);
    result.displayOrder = Number.isFinite(num) ? Math.max(0, Math.min(999, Math.round(num))) : 10;
  }

  return { ok: true, data: result };
}

export function validateContactPayload(
  body: Record<string, unknown>
): { ok: true; data: ValidatedContactInput } | { ok: false; error: string } {
  const name = String(body.name ?? '').trim();
  const email = String(body.email ?? '').trim().toLowerCase();
  const message = String(body.message ?? '').trim();

  if (name.length < 2 || name.length > 100) {
    return { ok: false, error: 'Please enter your name (2–100 characters).' };
  }
  if (!EMAIL_REGEX.test(email) || email.length > 160) {
    return { ok: false, error: 'Please enter a valid email address.' };
  }
  if (message.length < 5 || message.length > 2000) {
    return { ok: false, error: 'Message must be between 5 and 2,000 characters.' };
  }

  return { ok: true, data: { name, email, message } };
}
