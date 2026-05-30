const Database = require('better-sqlite3');
const db = new Database('./data/jade.db');

// Update all resumes to English
db.prepare("UPDATE resumes SET language = 'en'").run();
db.prepare("UPDATE resumes SET title = 'Untitled Resume' WHERE title = '未命名简历'").run();

// Map section types to English titles
const sectionMap = {
  'personal_info': 'Personal Info',
  'summary': 'Summary',
  'work_experience': 'Work Experience',
  'education': 'Education',
  'skills': 'Skills',
  'qr_codes': 'QR Codes',
  'projects': 'Projects',
  'certifications': 'Certifications',
  'languages': 'Languages',
  'github': 'GitHub',
  'custom': 'Custom',
};

for (const [type, title] of Object.entries(sectionMap)) {
  const result = db.prepare('UPDATE resume_sections SET title = ? WHERE type = ?').run(title, type);
  console.log(`Updated ${result.changes} section(s) of type: ${type} -> "${title}"`);
}

db.close();
console.log('Done! All section titles updated to English.');
