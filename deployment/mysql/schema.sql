-- Optional MySQL 8.0+ relational schema & seed script for external hosting
CREATE DATABASE IF NOT EXISTS ajay_portfolio
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE ajay_portfolio;

CREATE TABLE IF NOT EXISTS projects (
  id INT AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(120) NOT NULL UNIQUE,
  title VARCHAR(140) NOT NULL,
  category ENUM('AI & NLP', 'Full-Stack', 'IoT & Hardware') NOT NULL,
  description TEXT NOT NULL,
  tech_stack JSON NOT NULL,
  image_url VARCHAR(500) NOT NULL DEFAULT '',
  github_url VARCHAR(500) NOT NULL DEFAULT '',
  live_url VARCHAR(500) NOT NULL DEFAULT '',
  highlights VARCHAR(360) NOT NULL DEFAULT '',
  display_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS contact_messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL,
  message TEXT NOT NULL,
  is_read BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO projects (slug, title, category, description, tech_stack, image_url, github_url, live_url, highlights, display_order)
VALUES
  (
    'neurotag-studio',
    'NeuroTag Studio (Neural Studio)',
    'AI & NLP',
    'Full-stack academic NLP workbench for automatic topic tagging of student notes, featuring an interactive SVG Knowledge Graph, Flashcard & Quiz Synthesizer, and MySQL/JSON/CSV Schema Exporter.',
    JSON_ARRAY('NLP', 'SVG Knowledge Graph', 'JavaScript', 'Node.js', 'MySQL / JSON / CSV', 'GitHub Pages'),
    '/assets/project_neurotag_studio.jpg',
    'https://github.com/rajaajay9865-commits',
    'https://rajaajay9865-commits.github.io',
    'Automated note taxonomy, interactive concept graph rendering, and multi-format study schema exports.',
    1
  ),
  (
    'finvault-ai',
    'FinVault-AI',
    'AI & NLP',
    'AI-powered insurance and investment portfolio web app that parses and summarizes multi-page LIC policies and mutual fund documents into structured financial insights.',
    JSON_ARRAY('Agentic AI', 'Document Parsing', 'Prompt Engineering', 'Full-Stack Web', 'Vercel'),
    '/assets/project_finvault_ai.jpg',
    'https://github.com/rajaajay9865-commits',
    '',
    'Multi-page LIC & mutual fund PDF parsing with structured maturity, premium, and coverage summaries.',
    2
  ),
  (
    'timetable-classroom-ventilation',
    'Timetable-Aware Classroom Ventilation & AC Control',
    'IoT & Hardware',
    'Automated thermal balancing prototype built for the Schneider Electric 2026 program using ESP32, Sensirion SCD30/SCD41 CO2 sensor, PZEM-004T energy meter, PIR sensor, and remote IoT alerts.',
    JSON_ARRAY('ESP32', 'Sensirion SCD30/SCD41', 'PZEM-004T', 'PIR Sensor', 'IoT Telemetry'),
    '/assets/project_smart_classroom_iot.jpg',
    'https://github.com/rajaajay9865-commits',
    '',
    'Schneider Electric 2026 prototype balancing classroom air quality and AC power load by timetable occupancy.',
    3
  ),
  (
    'hydrosense-360',
    'HydroSense 360°',
    'IoT & Hardware',
    'AI- and IoT-enabled precision irrigation and hybrid energy optimization system built around a Schneider Modicon M221 PLC architecture for the Yuva Yodha Energy Tech Hackathon 2026.',
    JSON_ARRAY('Modicon M221 PLC', 'IoT Sensors', 'AI Optimization', 'Hybrid Solar-Grid', 'Automation'),
    '/assets/project_hydrosense_360.jpg',
    'https://github.com/rajaajay9865-commits',
    '',
    'Yuva Yodha Energy Tech Hackathon 2026 entry unifying precision water scheduling with hybrid solar power.',
    4
  ),
  (
    'english-symposium-portal',
    'English Symposium Portal',
    'Full-Stack',
    'Responsive collegiate event website designed and developed for Dhanalakshmi College of Engineering featuring schedules, event guidelines, and seamless student registration navigation.',
    JSON_ARRAY('HTML5', 'CSS3', 'JavaScript', 'Responsive UI/UX', 'GitHub'),
    '/assets/project_english_symposium.jpg',
    'https://github.com/rajaajay9865-commits',
    '',
    'Built for Dhanalakshmi College of Engineering to streamline symposium discovery across mobile and desktop.',
    5
  )
ON DUPLICATE KEY UPDATE
  title = VALUES(title),
  description = VALUES(description),
  tech_stack = VALUES(tech_stack);
