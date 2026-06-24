const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');
const componentsDir = path.join(srcDir, 'components');

const read = (f) => fs.readFileSync(path.join(srcDir, f), 'utf-8');
const readComp = (f) => fs.readFileSync(path.join(componentsDir, f), 'utf-8');

function extractImports(code) {
    const importRegex = /^import\s+.*?from\s+['"].*?['"];?/gm;
    const imports = code.match(importRegex) || [];
    return imports;
}

function removeImports(code) {
    const importRegex = /^import\s+.*?from\s+['"].*?['"];?/gm;
    return code.replace(importRegex, '').trim();
}

// 1. Build Admin.tsx
const adminLoginCode = readComp('AdminLogin.tsx');
const adminDashboardCode = readComp('AdminDashboard.tsx');

let adminImports = [...extractImports(adminLoginCode), ...extractImports(adminDashboardCode)];
adminImports = [...new Set(adminImports)];
// Filter out local type imports
adminImports = adminImports.filter(imp => !imp.includes('../types'));
adminImports.push(`import { Project, ContactMessage } from './App';`);

let adminCode = `${adminImports.join('\n')}

${removeImports(adminLoginCode).replace(/^export default function/gm, 'export function')}

${removeImports(adminDashboardCode).replace(/^export default function/gm, 'export function')}
`;

fs.writeFileSync(path.join(srcDir, 'Admin.tsx'), adminCode);

// 2. Build App.tsx
const typesCode = read('types.ts');
const dataCode = read('data.ts');
const appCode = read('App.tsx');
const components = ['Navbar.tsx', 'Hero.tsx', 'ExperienceSection.tsx', 'SkillsSection.tsx', 'ProjectsSection.tsx', 'AboutSection.tsx', 'ContactSection.tsx', 'Footer.tsx'];

let appImports = [
  ...extractImports(appCode),
  ...components.flatMap(c => extractImports(readComp(c)))
];

appImports = [...new Set(appImports)];
// Filter out local imports
appImports = appImports.filter(imp => 
  !imp.includes('./components/') && 
  !imp.includes('../types') && 
  !imp.includes('../data') &&
  !imp.includes('./types') &&
  !imp.includes('./data')
);
// Make sure supabase import is correct
appImports = appImports.map(imp => imp.replace('../lib/supabase', './lib/supabase'));

let combinedApp = `import { AdminLogin, AdminDashboard } from './Admin';
${appImports.join('\n')}

// ---- TYPES ----
${removeImports(typesCode)}

// ---- DATA ----
${removeImports(dataCode)}

// ---- COMPONENTS ----
${components.map(c => {
  let compCode = readComp(c);
  compCode = removeImports(compCode);
  compCode = compCode.replace(/^export default function/gm, 'function');
  return compCode;
}).join('\n\n')}

// ---- MAIN APP ----
${removeImports(appCode).replace(/import AdminLogin.*/g, '').replace(/import AdminDashboard.*/g, '')}
`;

fs.writeFileSync(path.join(srcDir, 'App.tsx'), combinedApp);

// 3. Delete old files
fs.rmSync(componentsDir, { recursive: true, force: true });
fs.rmSync(path.join(srcDir, 'types.ts'), { force: true });
fs.rmSync(path.join(srcDir, 'data.ts'), { force: true });
console.log('Refactoring completed!');
