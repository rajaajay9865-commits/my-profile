// Idempotent MongoDB seed script for external deployment (run with: node deployment/mongodb/seed.js)
import 'dotenv/config';
import mongoose from 'mongoose';
import { Project } from './models.js';

const PROJECTS = [
  {
    slug: 'neurotag-studio',
    title: 'NeuroTag Studio (Neural Studio)',
    category: 'AI & NLP',
    description:
      'Full-stack academic NLP workbench for automatic topic tagging of student notes, featuring an interactive SVG Knowledge Graph, Flashcard & Quiz Synthesizer, and MySQL/JSON/CSV Schema Exporter.',
    techStack: ['NLP', 'SVG Knowledge Graph', 'JavaScript', 'Node.js', 'MySQL / JSON / CSV', 'GitHub Pages'],
    githubUrl: 'https://github.com/rajaajay9865-commits',
    liveUrl: 'https://rajaajay9865-commits.github.io',
    displayOrder: 1,
  },
  {
    slug: 'finvault-ai',
    title: 'FinVault-AI',
    category: 'AI & NLP',
    description:
      'AI-powered insurance and investment portfolio web app that parses and summarizes multi-page LIC policies and mutual fund documents into structured financial insights.',
    techStack: ['Agentic AI', 'Document Parsing', 'Prompt Engineering', 'Full-Stack Web', 'Vercel'],
    githubUrl: 'https://github.com/rajaajay9865-commits',
    liveUrl: '',
    displayOrder: 2,
  },
  {
    slug: 'timetable-classroom-ventilation',
    title: 'Timetable-Aware Classroom Ventilation & AC Control',
    category: 'IoT & Hardware',
    description:
      'Automated thermal balancing prototype built for the Schneider Electric 2026 program using ESP32, Sensirion SCD30/SCD41 CO2 sensor, PZEM-004T energy meter, PIR sensor, and remote IoT alerts.',
    techStack: ['ESP32', 'Sensirion SCD30/SCD41', 'PZEM-004T', 'PIR Sensor', 'IoT Telemetry'],
    githubUrl: 'https://github.com/rajaajay9865-commits',
    liveUrl: '',
    displayOrder: 3,
  },
  {
    slug: 'hydrosense-360',
    title: 'HydroSense 360°',
    category: 'IoT & Hardware',
    description:
      'AI- and IoT-enabled precision irrigation and hybrid energy optimization system built around a Schneider Modicon M221 PLC architecture for the Yuva Yodha Energy Tech Hackathon 2026.',
    techStack: ['Modicon M221 PLC', 'IoT Sensors', 'AI Optimization', 'Hybrid Solar-Grid', 'Automation'],
    githubUrl: 'https://github.com/rajaajay9865-commits',
    liveUrl: '',
    displayOrder: 4,
  },
  {
    slug: 'english-symposium-portal',
    title: 'English Symposium Portal',
    category: 'Full-Stack',
    description:
      'Responsive collegiate event website designed and developed for Dhanalakshmi College of Engineering featuring schedules, event guidelines, and seamless student registration navigation.',
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI/UX', 'GitHub'],
    githubUrl: 'https://github.com/rajaajay9865-commits',
    liveUrl: '',
    displayOrder: 5,
  },
];

async function run() {
  if (!process.env.MONGODB_URI) {
    throw new Error('Set MONGODB_URI before running the MongoDB seed script.');
  }
  await mongoose.connect(process.env.MONGODB_URI);
  for (const project of PROJECTS) {
    await Project.updateOne({ slug: project.slug }, { $set: project }, { upsert: true });
  }
  console.log(`Seeded ${PROJECTS.length} portfolio projects.`);
  await mongoose.disconnect();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
