import PDFDocument from 'pdfkit';
import type { Response } from 'express';

export function streamAjayCvPdf(res: Response) {
  const doc = new PDFDocument({
    size: 'A4',
    margins: { top: 44, bottom: 44, left: 48, right: 48 },
    info: {
      Title: 'S. Ajay Esakki Raja — Resume / CV',
      Author: 'S. Ajay Esakki Raja',
      Subject: 'AI & ML Engineering Student | Full-Stack & IoT Developer',
    },
  });

  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', 'attachment; filename="Ajay_Esakki_Raja_CV.pdf"');
  doc.pipe(res);

  const accent = '#0284C7';
  const dark = '#111827';
  const muted = '#4B5563';
  const rule = '#E5E7EB';

  const sectionHeader = (title: string) => {
    doc.moveDown(0.75);
    doc
      .font('Helvetica-Bold')
      .fontSize(10.5)
      .fillColor(accent)
      .text(title.toUpperCase(), { characterSpacing: 0.8 });
    const y = doc.y + 2;
    doc.moveTo(48, y).lineTo(547, y).strokeColor(rule).lineWidth(0.8).stroke();
    doc.moveDown(0.4);
  };

  // Header
  doc.font('Helvetica-Bold').fontSize(20).fillColor(dark).text('S. Ajay Esakki Raja');
  doc
    .font('Helvetica')
    .fontSize(10.5)
    .fillColor(accent)
    .text('AI & ML Engineering Student  |  Full-Stack & IoT Developer');
  doc.moveDown(0.25);
  doc
    .font('Helvetica')
    .fontSize(9)
    .fillColor(muted)
    .text(
      'Chennai, Tamil Nadu, India   •   rajaajay9865@gmail.com   •   github.com/rajaajay9865-commits'
    );

  // Summary
  sectionHeader('Profile Summary');
  doc
    .font('Helvetica')
    .fontSize(9.5)
    .fillColor(dark)
    .text(
      'Second-year B.E. Computer Science and Engineering (AI & ML) student at Dhanalakshmi College of Engineering, Chennai (Affiliated with Anna University). Hands-on builder spanning full-stack web architectures, NLP and document-parsing AI applications, ESP32/PLC IoT prototypes, and cross-functional technical project management.',
      { lineGap: 2.5 }
    );

  // Education
  sectionHeader('Education');
  doc
    .font('Helvetica-Bold')
    .fontSize(10)
    .fillColor(dark)
    .text('B.E. Computer Science and Engineering (AI & ML) — 2nd Year');
  doc
    .font('Helvetica')
    .fontSize(9)
    .fillColor(muted)
    .text('Dhanalakshmi College of Engineering, Chennai (Affiliated with Anna University)');

  // Technical Skills
  sectionHeader('Technical Skills');
  const skillGroups = [
    ['Programming', 'Java (OOP, Swing GUI, AWT, File I/O, JDBC), C, C++, JavaScript, HTML5, CSS3, SQL'],
    ['Full-Stack & Databases', 'Node.js, Express.js, PostgreSQL, MySQL, MongoDB, Git, GitHub, Vercel, GitHub Pages'],
    ['AI, IoT & Automation', 'Agentic AI, Prompt Engineering, Google AI Studio, ESP32, IoT Sensors (SCD30/SCD41, PZEM-004T, PIR), Automation Anywhere, Celonis'],
    ['Design & Tools', 'UI/UX Basics, MySQL Workbench, VS Code, Eclipse, Canva, DaVinci Resolve'],
  ];
  for (const [label, items] of skillGroups) {
    doc
      .font('Helvetica-Bold')
      .fontSize(9)
      .fillColor(dark)
      .text(`${label}: `, { continued: true })
      .font('Helvetica')
      .fillColor(muted)
      .text(items, { lineGap: 2 });
  }

  // Experience & Leadership
  sectionHeader('Experience & Leadership');
  const experience = [
    [
      'Project Manager (Team C / Beta Team) — Profolio Internship',
      'Jul 2026 – Aug 2026',
      'Led developers and technical consultants, managed weekly reporting cycles, and tracked project deliverables.',
    ],
    [
      'Virtual Development Intern — Cognifyz IT Solutions Pvt. Ltd.',
      'Software Engineering',
      'Developed and delivered software engineering project tasks for technical certification.',
    ],
    [
      'Public Speaking & Workshop Delivery Team — Google Developer Groups (GDG) on Campus',
      'Dhanalakshmi College of Engineering',
      'Coordinated and delivered student developer workshops and technical speaking sessions.',
    ],
    [
      'Team Leader (Team NEURAL KNIGHTS) — Smart India Hackathon (SIH 2026)',
      'Leadership',
      'Led architecture and execution of an AI-based border surveillance solution.',
    ],
  ];
  for (const [role, meta, desc] of experience) {
    doc.font('Helvetica-Bold').fontSize(9.5).fillColor(dark).text(role);
    doc.font('Helvetica-Oblique').fontSize(8.5).fillColor(accent).text(meta);
    doc.font('Helvetica').fontSize(9).fillColor(muted).text(desc, { lineGap: 1.5 });
    doc.moveDown(0.3);
  }

  // Selected Projects
  sectionHeader('Selected Projects');
  const projectsList = [
    [
      'NeuroTag Studio (Neural Studio) — AI & NLP',
      'Full-stack academic NLP workbench for automatic topic tagging of student notes with interactive SVG Knowledge Graph, Flashcard & Quiz Synthesizer, and MySQL/JSON/CSV Schema Exporter.',
    ],
    [
      'FinVault-AI — AI & NLP',
      'AI-powered insurance and investment portfolio web app that parses and summarizes multi-page LIC policies and mutual fund documents (deployed on GitHub & Vercel).',
    ],
    [
      'Timetable-Aware Classroom Ventilation & AC Control — IoT & Hardware',
      'Schneider Electric 2026 prototype balancing classroom thermal comfort and AC energy using ESP32, Sensirion SCD30/SCD41 CO2 sensor, PZEM-004T energy meter, PIR sensor, and remote IoT alerts.',
    ],
    [
      'HydroSense 360° — IoT & Hardware',
      'AI- and IoT-enabled precision irrigation and hybrid energy optimization system built around a Schneider Modicon M221 PLC architecture for the Yuva Yodha Energy Tech Hackathon 2026.',
    ],
    [
      'English Symposium Portal — Full-Stack',
      'Responsive collegiate event website designed and developed for Dhanalakshmi College of Engineering.',
    ],
  ];
  for (const [name, summary] of projectsList) {
    doc.font('Helvetica-Bold').fontSize(9.2).fillColor(dark).text(name);
    doc.font('Helvetica').fontSize(8.8).fillColor(muted).text(summary, { lineGap: 1.5 });
    doc.moveDown(0.25);
  }

  // Certifications
  sectionHeader('Certifications & Workshops');
  const certs = [
    'NPTEL 12-Week Certification: Programming in Java',
    'Automation Anywhere: Essentials Automation Certification & Citizen Developer Kickstart (ICT Academy Learnathon)',
    'Celonis: Connect AI Agent via the Agent Tool',
    'VIT Chennai: Hands-on Workshop on Trustworthy AI & Agentic AI',
  ];
  for (const cert of certs) {
    doc.font('Helvetica').fontSize(9).fillColor(dark).text(`•  ${cert}`, { lineGap: 1.5 });
  }

  doc.end();
}
