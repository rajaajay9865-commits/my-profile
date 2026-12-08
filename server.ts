import 'dotenv/config';
import express, { type NextFunction, type Request, type Response } from 'express';
import http from 'http';
import rateLimit from 'express-rate-limit';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  createContactMessage,
  createProject,
  deleteContactMessage,
  deleteProject,
  getFallbackSeedProjects,
  listContactMessages,
  listProjects,
  markContactMessageRead,
  updateProject,
} from './src/db/queries.ts';
import { requireAdmin, type AuthRequest } from './src/middleware/auth.ts';
import { generateAjayCvPdfBuffer } from './src/server/cvPdf.ts';
import {
  isSafeWebhookUrl,
  validateContactPayload,
  validateProjectPayload,
} from './src/server/validation.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.set('trust proxy', 1);
app.disable('x-powered-by');
app.use(express.json({ limit: '100kb' }));

// Strict CORS allowlist (never wildcard on authenticated routes)
const allowedOrigins = (process.env.CORS_ORIGIN || '')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

app.use((req: Request, res: Response, next: NextFunction) => {
  const origin = req.headers.origin;
  if (origin && allowedOrigins.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  }
  if (req.method === 'OPTIONS') {
    return res.sendStatus(204);
  }
  return next();
});

// Rate limiting for public contact submissions and admin writes
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 12,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many messages submitted. Please wait a few minutes and try again.' },
});

const adminMutationLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 60,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Rate limit exceeded. Please try again shortly.' },
});

// Health endpoint
app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', service: 'ajay-portfolio-api' });
});

// Public CV download routes
app.get(
  ['/api/cv/download', '/assets/Ajay_Esakki_Raja_CV.pdf'],
  async (_req: Request, res: Response) => {
    try {
      let currentProjects: Awaited<ReturnType<typeof listProjects>> | undefined;
      if (process.env.SQL_HOST || process.env.DATABASE_URL) {
        try {
          currentProjects = await listProjects();
        } catch {
          // Fallback to built-in project titles if DB is temporarily unavailable
        }
      }
      const pdfBuffer = await generateAjayCvPdfBuffer(currentProjects);
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', 'attachment; filename="Ajay_Esakki_Raja_CV.pdf"');
      res.setHeader('Content-Length', String(pdfBuffer.length));
      res.setHeader('Cache-Control', 'no-store');
      return res.status(200).send(pdfBuffer);
    } catch (error) {
      console.error('Failed to generate CV PDF:', error);
      return res.status(500).json({ error: 'Unable to generate PDF resume right now.' });
    }
  }
);

// Public Projects listing (with instant resilient fallback when DB is not configured or cold)
app.get('/api/projects', async (req: Request, res: Response) => {
  const category = typeof req.query.category === 'string' ? req.query.category.trim() : undefined;
  if (!process.env.SQL_HOST && !process.env.DATABASE_URL) {
    return res.json({ projects: getFallbackSeedProjects(category) });
  }
  try {
    const items = await listProjects(category);
    return res.json({ projects: items });
  } catch (error: unknown) {
    console.warn('Serving fallback seed projects because DB query failed:', error);
    return res.json({ projects: getFallbackSeedProjects(category) });
  }
});

// Protected Admin: verify session & list all projects
app.get('/api/projects/admin', requireAdmin, async (req: AuthRequest, res: Response) => {
  try {
    const items = await listProjects();
    res.json({
      projects: items,
      admin: {
        email: req.user?.email ?? 'API Key Session',
        mode: req.authMode ?? 'firebase',
      },
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unable to load admin projects.';
    res.status(500).json({ error: message });
  }
});

// Protected Admin: create project
app.post('/api/projects', adminMutationLimiter, requireAdmin, async (req: AuthRequest, res: Response) => {
  const validated = validateProjectPayload(req.body ?? {}, false);
  if (!validated.ok) {
    return res.status(400).json({ error: validated.error });
  }
  try {
    const data = validated.data;
    const created = await createProject({
      slug: data.slug!,
      title: data.title!,
      category: data.category!,
      description: data.description!,
      techStack: data.techStack!,
      imageUrl: data.imageUrl ?? '',
      githubUrl: data.githubUrl ?? '',
      liveUrl: data.liveUrl ?? '',
      highlights: data.highlights ?? '',
      displayOrder: data.displayOrder ?? 10,
    });
    return res.status(201).json({ project: created });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unable to create project.';
    return res.status(500).json({ error: message });
  }
});

// Protected Admin: update project
app.put('/api/projects/:id', adminMutationLimiter, requireAdmin, async (req: AuthRequest, res: Response) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'Invalid project ID.' });
  }
  const validated = validateProjectPayload(req.body ?? {}, true);
  if (!validated.ok) {
    return res.status(400).json({ error: validated.error });
  }
  try {
    const updated = await updateProject(id, validated.data);
    if (!updated) {
      return res.status(404).json({ error: 'Project not found.' });
    }
    return res.json({ project: updated });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unable to update project.';
    return res.status(500).json({ error: message });
  }
});

// Protected Admin: delete project
app.delete('/api/projects/:id', adminMutationLimiter, requireAdmin, async (req: AuthRequest, res: Response) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'Invalid project ID.' });
  }
  try {
    const deleted = await deleteProject(id);
    if (!deleted) {
      return res.status(404).json({ error: 'Project not found.' });
    }
    return res.json({ deletedId: deleted.id });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unable to delete project.';
    return res.status(500).json({ error: message });
  }
});

// Public Contact form submission
app.post('/api/contact', contactLimiter, async (req: Request, res: Response) => {
  const validated = validateContactPayload(req.body ?? {});
  if (!validated.ok) {
    return res.status(400).json({ error: validated.error });
  }
  try {
    const saved = await createContactMessage(validated.data);

    // Optional best-effort webhook notification (strictly validated external HTTPS)
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
    if (webhookUrl && isSafeWebhookUrl(webhookUrl)) {
      fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: saved.id,
          name: saved.name,
          email: saved.email,
          message: saved.message,
          createdAt: saved.createdAt,
        }),
        signal: AbortSignal.timeout(4000),
      }).catch((err) => {
        console.warn('Optional contact webhook delivery failed:', err?.message || err);
      });
    }

    return res.status(201).json({
      message: 'Message sent successfully!',
      id: saved.id,
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unable to send message right now.';
    return res.status(500).json({ error: message });
  }
});

// Protected Admin: list contact messages (paginated)
app.get('/api/contact', requireAdmin, async (req: AuthRequest, res: Response) => {
  const page = Number(req.query.page ?? 1);
  const limit = Number(req.query.limit ?? 25);
  try {
    const result = await listContactMessages(
      Number.isFinite(page) ? page : 1,
      Number.isFinite(limit) ? limit : 25
    );
    return res.json(result);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unable to fetch messages.';
    return res.status(500).json({ error: message });
  }
});

// Protected Admin: mark contact message read/unread
app.patch('/api/contact/:id', adminMutationLimiter, requireAdmin, async (req: AuthRequest, res: Response) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'Invalid message ID.' });
  }
  const isRead = Boolean(req.body?.isRead);
  try {
    const updated = await markContactMessageRead(id, isRead);
    if (!updated) {
      return res.status(404).json({ error: 'Message not found.' });
    }
    return res.json({ message: updated });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unable to update message.';
    return res.status(500).json({ error: message });
  }
});

// Protected Admin: delete contact message
app.delete('/api/contact/:id', adminMutationLimiter, requireAdmin, async (req: AuthRequest, res: Response) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'Invalid message ID.' });
  }
  try {
    const deleted = await deleteContactMessage(id);
    if (!deleted) {
      return res.status(404).json({ error: 'Message not found.' });
    }
    return res.json({ deletedId: deleted.id });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unable to delete message.';
    return res.status(500).json({ error: message });
  }
});

// API 404 handler
app.use('/api', (_req: Request, res: Response) => {
  res.status(404).json({ error: 'API endpoint not found.' });
});

async function startServer() {
  const port = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === 'production';
  const httpServer = http.createServer(app);

  if (!isProd) {
    // Serve a clean no-WebSocket /@vite/client shim in middleware mode so CSS injection
    // and module hot-context helpers work without opening blocked HMR WebSockets.
    app.get('/@vite/client', (_req: Request, res: Response) => {
      res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
      res.setHeader('Cache-Control', 'no-store');
      res.send(`
const sheetsMap = new Map();
export function updateStyle(id, content) {
  let style = sheetsMap.get(id);
  if (!style) {
    style = document.createElement('style');
    style.setAttribute('type', 'text/css');
    style.setAttribute('data-vite-dev-id', id);
    style.textContent = content;
    document.head.appendChild(style);
    sheetsMap.set(id, style);
  } else if (style.textContent !== content) {
    style.textContent = content;
  }
}
export function removeStyle(id) {
  const style = sheetsMap.get(id);
  if (style) {
    style.remove();
    sheetsMap.delete(id);
  }
}
export function createHotContext() {
  return {
    data: {},
    accept() {},
    acceptExports() {},
    dispose() {},
    prune() {},
    decline() {},
    invalidate() {},
    on() {},
    off() {},
    send() {},
  };
}
export function injectQuery(url, queryToInject) {
  if (!url || (url[0] !== '.' && url[0] !== '/')) return url;
  const pathname = url.replace(/[?#].*$/, '');
  const { search, hash } = new URL(url, 'http://vite.dev');
  return pathname + '?' + queryToInject + (search ? '&' + search.slice(1) : '') + (hash || '');
}
export class ErrorOverlay extends HTMLElement {}
`);
    });

    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        ws: false,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  httpServer.listen(port, '0.0.0.0', () => {
    console.log(`Portfolio server running at http://0.0.0.0:${port}`);
  });
}

if (!process.env.VERCEL) {
  startServer();
}

export default app;
