import { asc, desc, eq, sql } from 'drizzle-orm';
import { db } from './index.ts';
import {
  contactMessages,
  projects,
  users,
  type ContactMessageRecord,
  type NewProjectRecord,
  type ProjectRecord,
} from './schema.ts';

export const OWNER_ADMIN_EMAIL = 'rajaajay9865@gmail.com';

export function normalizeProjectImageUrl(url: string): string {
  if (!url) return '';
  if (url.startsWith('/src/assets/images/project_')) {
    return url.replace('/src/assets/images/', '/assets/projects/');
  }
  return url;
}

export const SEED_PROJECTS: Omit<NewProjectRecord, 'id' | 'createdAt' | 'updatedAt'>[] = [
  {
    slug: 'neurotag-studio',
    title: 'NeuroTag Studio (Neural Studio)',
    category: 'AI & NLP',
    description:
      'Full-stack academic NLP workbench for automatic topic tagging of student notes, featuring an interactive SVG Knowledge Graph, Flashcard & Quiz Synthesizer, and MySQL/JSON/CSV Schema Exporter.',
    techStack: ['NLP', 'SVG Knowledge Graph', 'JavaScript', 'Node.js', 'MySQL / JSON / CSV', 'GitHub Pages'],
    imageUrl: '/assets/projects/project_neurotag_studio_1796707459433.jpg',
    githubUrl: 'https://github.com/rajaajay9865-commits',
    liveUrl: 'https://rajaajay9865-commits.github.io',
    highlights: 'Automated note taxonomy, concept graph rendering, and multi-format study schema exports.',
    displayOrder: 1,
  },
  {
    slug: 'finvault-ai',
    title: 'FinVault-AI',
    category: 'AI & NLP',
    description:
      'AI-powered insurance and investment portfolio web app that parses and summarizes multi-page LIC policies and mutual fund documents into structured financial insights.',
    techStack: ['Agentic AI', 'Document Parsing', 'Prompt Engineering', 'Full-Stack Web', 'Vercel'],
    imageUrl: '/assets/projects/project_finvault_ai_1796707458416.jpg',
    githubUrl: 'https://github.com/rajaajay9865-commits',
    liveUrl: '',
    highlights: 'Multi-page LIC & mutual fund PDF parsing with structured maturity, premium, and coverage summaries.',
    displayOrder: 2,
  },
  {
    slug: 'timetable-classroom-ventilation',
    title: 'Timetable-Aware Classroom Ventilation & AC Control',
    category: 'IoT & Hardware',
    description:
      'Automated thermal balancing prototype built for the Schneider Electric 2026 program using ESP32, Sensirion SCD30/SCD41 CO2 sensor, PZEM-004T energy meter, PIR sensor, and remote IoT alerts.',
    techStack: ['ESP32', 'Sensirion SCD30/SCD41', 'PZEM-004T', 'PIR Sensor', 'IoT Telemetry'],
    imageUrl: '/assets/projects/project_smart_classroom_iot_1796707459496.jpg',
    githubUrl: 'https://github.com/rajaajay9865-commits',
    liveUrl: '',
    highlights: 'Schneider Electric 2026 prototype balancing classroom air quality and AC power load by timetable occupancy.',
    displayOrder: 3,
  },
  {
    slug: 'hydrosense-360',
    title: 'HydroSense 360°',
    category: 'IoT & Hardware',
    description:
      'AI- and IoT-enabled precision irrigation and hybrid energy optimization system built around a Schneider Modicon M221 PLC architecture for the Yuva Yodha Energy Tech Hackathon 2026.',
    techStack: ['Modicon M221 PLC', 'IoT Sensors', 'AI Optimization', 'Hybrid Solar-Grid', 'Automation'],
    imageUrl: '/assets/projects/project_hydrosense_360_1796707461474.jpg',
    githubUrl: 'https://github.com/rajaajay9865-commits',
    liveUrl: '',
    highlights: 'Yuva Yodha Energy Tech Hackathon 2026 entry unifying precision water scheduling with hybrid solar power.',
    displayOrder: 4,
  },
  {
    slug: 'english-symposium-portal',
    title: 'English Symposium Portal',
    category: 'Full-Stack',
    description:
      'Responsive collegiate event website designed and developed for Dhanalakshmi College of Engineering featuring schedules, event guidelines, and seamless student registration navigation.',
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI/UX', 'GitHub'],
    imageUrl: '/assets/projects/project_english_symposium_1796707460656.jpg',
    githubUrl: 'https://github.com/rajaajay9865-commits',
    liveUrl: '',
    highlights: 'Built for Dhanalakshmi College of Engineering to streamline symposium discovery across mobile and desktop.',
    displayOrder: 5,
  },
];

export function getFallbackSeedProjects(category?: string): ProjectRecord[] {
  const now = new Date();
  const mapped: ProjectRecord[] = SEED_PROJECTS.map((item, idx) => ({
    id: idx + 1,
    slug: item.slug,
    title: item.title,
    category: item.category,
    description: item.description,
    techStack: item.techStack,
    imageUrl: item.imageUrl ?? '',
    githubUrl: item.githubUrl ?? '',
    liveUrl: item.liveUrl ?? '',
    highlights: item.highlights ?? '',
    displayOrder: item.displayOrder ?? idx + 1,
    createdAt: now,
    updatedAt: now,
  }));
  if (category && category !== 'All') {
    return mapped.filter((p) => p.category === category);
  }
  return mapped;
}

export async function getOrCreateUser(uid: string, email: string) {
  try {
    const normalizedEmail = email.trim().toLowerCase();
    const role = normalizedEmail === OWNER_ADMIN_EMAIL ? 'admin' : 'viewer';
    const result = await db
      .insert(users)
      .values({
        uid,
        email: normalizedEmail,
        role,
      })
      .onConflictDoUpdate({
        target: users.uid,
        set: {
          email: normalizedEmail,
          role,
        },
      })
      .returning();
    return result[0];
  } catch (error) {
    console.error('Database user upsert failed:', error);
    throw new Error('Unable to synchronize user profile.', { cause: error });
  }
}

export async function ensureSeedProjects(): Promise<void> {
  try {
    const existing = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(projects);
    if ((existing[0]?.count ?? 0) > 0) {
      return;
    }
    for (const item of SEED_PROJECTS) {
      await db
        .insert(projects)
        .values(item)
        .onConflictDoNothing({ target: projects.slug });
    }
  } catch (error) {
    console.error('Database seed check failed:', error);
    throw new Error('Unable to initialize portfolio projects.', { cause: error });
  }
}

export async function listProjects(category?: string): Promise<ProjectRecord[]> {
  try {
    await ensureSeedProjects();
    const rows =
      category && category !== 'All'
        ? await db
            .select()
            .from(projects)
            .where(eq(projects.category, category))
            .orderBy(asc(projects.displayOrder), desc(projects.createdAt))
        : await db
            .select()
            .from(projects)
            .orderBy(asc(projects.displayOrder), desc(projects.createdAt));

    return rows.map((row) => ({
      ...row,
      imageUrl: normalizeProjectImageUrl(row.imageUrl),
    }));
  } catch (error) {
    console.error('Database project query failed:', error);
    throw new Error('Unable to load portfolio projects right now.', { cause: error });
  }
}

export async function createProject(
  input: Omit<NewProjectRecord, 'id' | 'createdAt' | 'updatedAt'>
): Promise<ProjectRecord> {
  try {
    const result = await db.insert(projects).values(input).returning();
    return result[0];
  } catch (error) {
    console.error('Database project insert failed:', error);
    throw new Error('Unable to create project.', { cause: error });
  }
}

export async function updateProject(
  id: number,
  input: Partial<Omit<NewProjectRecord, 'id' | 'createdAt'>>
): Promise<ProjectRecord | null> {
  try {
    const result = await db
      .update(projects)
      .set({
        ...input,
        updatedAt: new Date(),
      })
      .where(eq(projects.id, id))
      .returning();
    return result[0] ?? null;
  } catch (error) {
    console.error('Database project update failed:', error);
    throw new Error('Unable to update project.', { cause: error });
  }
}

export async function deleteProject(id: number): Promise<ProjectRecord | null> {
  try {
    const result = await db
      .delete(projects)
      .where(eq(projects.id, id))
      .returning();
    return result[0] ?? null;
  } catch (error) {
    console.error('Database project delete failed:', error);
    throw new Error('Unable to delete project.', { cause: error });
  }
}

export async function createContactMessage(input: {
  name: string;
  email: string;
  message: string;
}): Promise<ContactMessageRecord> {
  try {
    const result = await db
      .insert(contactMessages)
      .values({
        name: input.name,
        email: input.email,
        message: input.message,
      })
      .returning();
    return result[0];
  } catch (error) {
    console.error('Database contact insert failed:', error);
    throw new Error('Unable to save your message right now.', { cause: error });
  }
}

export async function listContactMessages(
  page = 1,
  limit = 25
): Promise<{ items: ContactMessageRecord[]; total: number; page: number; limit: number }> {
  try {
    const safePage = Math.max(1, page);
    const safeLimit = Math.min(100, Math.max(1, limit));
    const offset = (safePage - 1) * safeLimit;

    const [items, countRows] = await Promise.all([
      db
        .select()
        .from(contactMessages)
        .orderBy(desc(contactMessages.createdAt))
        .limit(safeLimit)
        .offset(offset),
      db
        .select({ count: sql<number>`count(*)::int` })
        .from(contactMessages),
    ]);

    return {
      items,
      total: countRows[0]?.count ?? 0,
      page: safePage,
      limit: safeLimit,
    };
  } catch (error) {
    console.error('Database contact list failed:', error);
    throw new Error('Unable to load contact messages.', { cause: error });
  }
}

export async function markContactMessageRead(
  id: number,
  isRead: boolean
): Promise<ContactMessageRecord | null> {
  try {
    const result = await db
      .update(contactMessages)
      .set({ isRead })
      .where(eq(contactMessages.id, id))
      .returning();
    return result[0] ?? null;
  } catch (error) {
    console.error('Database contact update failed:', error);
    throw new Error('Unable to update message status.', { cause: error });
  }
}

export async function deleteContactMessage(
  id: number
): Promise<ContactMessageRecord | null> {
  try {
    const result = await db
      .delete(contactMessages)
      .where(eq(contactMessages.id, id))
      .returning();
    return result[0] ?? null;
  } catch (error) {
    console.error('Database contact delete failed:', error);
    throw new Error('Unable to delete message.', { cause: error });
  }
}
