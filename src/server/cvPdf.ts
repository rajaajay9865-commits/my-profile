import fs from 'fs';
import path from 'path';
import PDFDocument from 'pdfkit';
import { fileURLToPath } from 'url';
import type { ProjectRecord } from '../db/schema.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const FALLBACK_PROJECT_TITLES = [
  {
    title: 'NeuroTag Studio (Neural Studio)',
    category: 'AI & NLP',
    techStack: ['NLP', 'SVG Knowledge Graph', 'JavaScript', 'Node.js'],
  },
  {
    title: 'FinVault-AI',
    category: 'AI & NLP',
    techStack: ['Agentic AI', 'Document Parsing', 'Prompt Engineering', 'Vercel'],
  },
  {
    title: 'Timetable-Aware Classroom Ventilation & AC Control',
    category: 'IoT & Hardware',
    techStack: ['ESP32', 'Sensirion SCD30/SCD41', 'PZEM-004T', 'PIR Sensor'],
  },
  {
    title: 'HydroSense 360°',
    category: 'IoT & Hardware',
    techStack: ['Modicon M221 PLC', 'IoT Sensors', 'AI Optimization', 'Hybrid Energy'],
  },
  {
    title: 'English Symposium Portal',
    category: 'Full-Stack',
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI/UX'],
  },
];

export function generateAjayCvPdfBuffer(
  projects?: Pick<ProjectRecord, 'title' | 'category' | 'techStack'>[]
): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({
      size: 'A4',
      margins: { top: 42, bottom: 42, left: 48, right: 48 },
      info: {
        Title: 'S. Ajay Esakki Raja — Curriculum Vitae',
        Author: 'S. Ajay Esakki Raja',
        Subject: 'AI & ML Engineering Student | Full-Stack & IoT Developer',
      },
    });

    const chunks: Buffer[] = [];
    doc.on('data', (chunk: Buffer) => chunks.push(chunk));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', (err) => reject(err));

    const accent = '#3D4E29';
    const brass = '#8B6D23';
    const dark = '#1A2215';
    const muted = '#4F5B46';
    const rule = '#DCE3D4';

    const sectionHeader = (title: string) => {
      doc.moveDown(0.7);
      doc
        .font('Helvetica-Bold')
        .fontSize(10)
        .fillColor(accent)
        .text(title.toUpperCase(), { characterSpacing: 0.8 });
      const y = doc.y + 2;
      doc.moveTo(48, y).lineTo(547, y).strokeColor(rule).lineWidth(0.9).stroke();
      doc.moveDown(0.42);
    };

    // Header band with Ajay's exact original photo on the top-right
    const headerTopY = doc.y;
    const photoSize = 78;
    const photoX = 547 - photoSize;
    const photoPath = path.resolve(
      __dirname,
      '../../public/assets/aistudio/WhatsApp_Image_2026-12-08_at_11.56.54_AM_e4db0540.jpeg'
    );

    if (fs.existsSync(photoPath)) {
      try {
        doc.save();
        doc.roundedRect(photoX, headerTopY, photoSize, photoSize, 8).clip();
        doc.image(photoPath, photoX, headerTopY, {
          cover: [photoSize, photoSize],
          align: 'center',
          valign: 'center',
        });
        doc.restore();
        doc
          .roundedRect(photoX, headerTopY, photoSize, photoSize, 8)
          .lineWidth(1)
          .strokeColor(rule)
          .stroke();
      } catch (imgErr) {
        console.warn('Could not embed profile photo into CV PDF:', imgErr);
      }
    }

    const headerTextWidth = 408;
    doc
      .font('Helvetica-Bold')
      .fontSize(20)
      .fillColor(dark)
      .text('S. Ajay Esakki Raja', 48, headerTopY, { width: headerTextWidth });

    doc
      .font('Helvetica-Bold')
      .fontSize(10)
      .fillColor(accent)
      .text('AI & ML Engineering Student  |  Full-Stack & IoT Developer', {
        width: headerTextWidth,
      });

    doc.moveDown(0.25);
    doc
      .font('Helvetica')
      .fontSize(9)
      .fillColor(dark)
      .text(
        'B.E. CSE (AI & ML), 2nd Year — Dhanalakshmi College of Engineering (Affiliated with Anna University)',
        { width: headerTextWidth }
      );

    doc.moveDown(0.2);
    doc
      .font('Helvetica')
      .fontSize(8.8)
      .fillColor(muted)
      .text(
        'Chennai, Tamil Nadu, India   •   rajaajay9865@gmail.com   •   github.com/rajaajay9865-commits',
        { width: headerTextWidth }
      );

    // Ensure cursor clears the photo cleanly
    doc.y = Math.max(doc.y + 8, headerTopY + photoSize + 10);
    doc.x = 48;

    // Skills & Tools
    sectionHeader('Skills & Tools');
    const skillGroups = [
      ['Programming', 'Java (OOP, Swing GUI, AWT, File I/O, JDBC), C, C++, JavaScript, HTML5, CSS3, SQL'],
      ['Full-Stack & Databases', 'Node.js, Express.js, PostgreSQL, MySQL, MongoDB, Git, GitHub, Vercel, GitHub Pages'],
      ['AI, IoT & Automation', 'Agentic AI, Prompt Engineering, Google AI Studio, ESP32, SCD30/SCD41, PZEM-004T, PIR, Automation Anywhere, Celonis'],
      ['Design & Tools', 'UI/UX Basics, MySQL Workbench, VS Code, Eclipse, Canva, DaVinci Resolve'],
    ];
    for (const [label, items] of skillGroups) {
      doc
        .font('Helvetica-Bold')
        .fontSize(9.2)
        .fillColor(dark)
        .text(`${label}: `, { continued: true })
        .font('Helvetica')
        .fillColor(muted)
        .text(items, { lineGap: 2.2 });
    }

    // Roles & Experience (concise titles & organizations)
    sectionHeader('Roles & Experience');
    const roles = [
      ['Project Manager (Team C / Beta Team)', 'Profolio Internship', 'Jul 2026 – Aug 2026'],
      ['Virtual Development Intern', 'Cognifyz IT Solutions Pvt. Ltd.', 'Software Engineering'],
      ['Public Speaking & Workshop Delivery Team', 'Google Developer Groups (GDG) on Campus, DCE', 'Campus Community'],
      ['Team Leader (Team NEURAL KNIGHTS)', 'Smart India Hackathon (SIH 2026)', '2026'],
    ];
    for (const [role, org, period] of roles) {
      doc
        .font('Helvetica-Bold')
        .fontSize(9.5)
        .fillColor(dark)
        .text(`${role}`, { continued: true })
        .font('Helvetica')
        .fillColor(brass)
        .text(`   (${period})`);
      doc.font('Helvetica').fontSize(8.8).fillColor(muted).text(org);
      doc.moveDown(0.28);
    }

    // Projects (Concise Titles + Category + Tools only)
    sectionHeader('Projects');
    const projectRows = projects && projects.length > 0 ? projects : FALLBACK_PROJECT_TITLES;
    for (const proj of projectRows) {
      const tools = Array.isArray(proj.techStack) ? proj.techStack.slice(0, 5).join(' · ') : '';
      doc
        .font('Helvetica-Bold')
        .fontSize(9.5)
        .fillColor(dark)
        .text(`•  ${proj.title}`, { continued: true })
        .font('Helvetica')
        .fillColor(brass)
        .text(`  —  ${proj.category}`);
      if (tools) {
        doc
          .font('Helvetica')
          .fontSize(8.5)
          .fillColor(muted)
          .text(`   Tools: ${tools}`);
      }
      doc.moveDown(0.22);
    }

    // Certifications (including Basic SQL Completion)
    sectionHeader('Certifications');
    const certs = [
      'NPTEL 12-Week Certification: Programming in Java — NPTEL / IIT Kharagpur',
      'Essentials Automation Certification & Citizen Developer Kickstart — Automation Anywhere (ICT Academy Learnathon)',
      'Connect AI Agent via the Agent Tool — Celonis',
      'Hands-on Workshop on Trustworthy AI & Agentic AI — VIT Chennai',
      'Basic SQL Completion — SQL Certification',
    ];
    for (const cert of certs) {
      doc.font('Helvetica').fontSize(9.2).fillColor(dark).text(`•  ${cert}`, { lineGap: 2 });
    }

    doc.end();
  });
}
