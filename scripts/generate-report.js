const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

const doc = new PDFDocument({
  size: 'A4',
  margins: { top: 60, bottom: 60, left: 50, right: 50 },
  info: {
    Title: 'CampTrade - Complete Project Analysis Report',
    Author: 'CampTrade Analysis',
    Subject: 'Project Analysis Report',
  }
});

const outputPath = path.join(__dirname, '..', 'CampTrade-Project-Analysis-Report.pdf');
const stream = fs.createWriteStream(outputPath);
doc.pipe(stream);

const GRAY = '#4B5563';
const DARK = '#111827';
const BLUE = '#2563EB';
const TEAL = '#0D9488';
const LIGHT_BG = '#F3F4F6';
const BORDER = '#E5E7EB';

function addHeader(text, size = 24, color = DARK) {
  doc.font('Helvetica-Bold').fontSize(size).fillColor(color).text(text, { underline: false });
  doc.moveDown(0.5);
}

function addSubHeader(text, size = 14, color = BLUE) {
  doc.font('Helvetica-Bold').fontSize(size).fillColor(color).text(text);
  doc.moveDown(0.3);
}

function addBody(text, size = 9.5, color = GRAY) {
  doc.font('Helvetica').fontSize(size).fillColor(color).text(text, { align: 'justify' });
  doc.moveDown(0.3);
}

function addBullet(text, indent = 20) {
  doc.font('Helvetica').fontSize(9).fillColor(GRAY);
  doc.text(`  \u2022  ${text}`, { indent, continued: false });
  doc.moveDown(0.15);
}

function addSeparator() {
  doc.moveDown(0.5);
  doc.strokeColor(BORDER).lineWidth(1).moveTo(50, doc.y).lineTo(545, doc.y).stroke();
  doc.moveDown(0.5);
}

function addCode(text) {
  doc.font('Courier').fontSize(8).fillColor(DARK).text(text, { indent: 15 });
  doc.moveDown(0.2);
}

function addTable(headers, rows, colWidths) {
  const startX = 50;
  const tableTop = doc.y;
  const rowHeight = 18;
  const headerBg = BLUE;

  // Header
  doc.rect(startX, tableTop, 495, rowHeight).fill(headerBg);
  doc.font('Helvetica-Bold').fontSize(8).fillColor('#FFFFFF');
  let x = startX;
  headers.forEach((h, i) => {
    doc.text(h, x + 4, tableTop + 4, { width: colWidths[i], align: 'left' });
    x += colWidths[i];
  });

  let y = tableTop + rowHeight;
  rows.forEach((row, ri) => {
    const bg = ri % 2 === 0 ? '#FFFFFF' : LIGHT_BG;
    doc.rect(startX, y, 495, rowHeight).fill(bg);
    doc.font('Helvetica').fontSize(7.5).fillColor(GRAY);
    let cx = startX;
    row.forEach((cell, ci) => {
      doc.text(String(cell), cx + 4, y + 4, { width: colWidths[ci], align: 'left' });
      cx += colWidths[ci];
    });
    y += rowHeight;
  });

  doc.y = y + 10;
}

// Check if we need a new page
function checkPage() {
  if (doc.y > 700) {
    doc.addPage();
  }
}

// ============================================================
// TITLE PAGE
// ============================================================
doc.rect(0, 0, 595.28, 841.89).fill('#0F172A');

doc.y = 200;
doc.font('Helvetica-Bold').fontSize(40).fillColor('#FFFFFF').text('CampTrade', { align: 'center' });
doc.moveDown(0.5);
doc.font('Helvetica').fontSize(18).fillColor('#94A3B8').text('Complete Project Analysis Report', { align: 'center' });
doc.moveDown(2);
addSeparator = () => {};
doc.strokeColor('#334155').lineWidth(1).moveTo(150, doc.y).lineTo(445, doc.y).stroke();
doc.moveDown(2);
doc.font('Helvetica').fontSize(12).fillColor('#64748B').text('Generated: May 2026', { align: 'center' });
doc.moveDown(0.3);
doc.text('Platform: Next.js 16 / React 19 / TypeScript / Tailwind CSS 4', { align: 'center' });
doc.moveDown(0.3);
doc.text('Team Invicta', { align: 'center' });

doc.addPage();
addSeparator = function() {
  doc.moveDown(0.5);
  doc.strokeColor(BORDER).lineWidth(1).moveTo(50, doc.y).lineTo(545, doc.y).stroke();
  doc.moveDown(0.5);
};

// ============================================================
// TABLE OF CONTENTS
// ============================================================
addHeader('Table of Contents', 20, DARK);
addSeparator();
const tocItems = [
  ['1.', 'Project Overview'],
  ['2.', 'Technology Stack'],
  ['3.', 'Project Structure'],
  ['4.', 'Feature Breakdown'],
  ['4.1', 'Authentication & Authorization'],
  ['4.2', 'Product Management'],
  ['4.3', 'Shopping Cart & Checkout'],
  ['4.4', 'AI Chatbot - Zyraa'],
  ['4.5', 'Seller Dashboard'],
  ['4.6', 'Settings & Profile'],
  ['4.7', 'Legal Pages'],
  ['4.8', 'UI/UX Features'],
  ['5.', 'Backend Architecture'],
  ['5.1', 'Supabase Database'],
  ['5.2', 'API Routes'],
  ['5.3', 'External Backends'],
  ['6.', 'Mobile App (Android Wrapper)'],
  ['7.', 'Security Observations'],
  ['8.', 'Code Quality Notes'],
  ['9.', 'Scripts & Build'],
  ['10.', 'File Inventory'],
];
tocItems.forEach(([num, title]) => {
  const isSubItem = num.includes('.') && !num.endsWith('.');
  doc.font(isSubItem ? 'Helvetica' : 'Helvetica-Bold').fontSize(10).fillColor(DARK);
  doc.text(`  ${num}  ${title}`, { indent: 10 });
  doc.moveDown(0.25);
});

doc.addPage();

// ============================================================
// 1. PROJECT OVERVIEW
// ============================================================
addHeader('1. Project Overview');
addSeparator();

addBody('CampTrade is a full-stack campus marketplace web application built with Next.js 16 (App Router), React 19, TypeScript, and Tailwind CSS 4. It is auto-synced from v0.dev (by Vercel) and deployed on Vercel at camp-trade.vercel.app. The project also includes a native Android wrapper built with Capacitor and a standalone mobile HTML app.');
addBody('The platform serves as a marketplace where students can buy, sell, and swap items within their campus community. It features domain-based access control, AI-powered chatbot assistance, product image generation, price predictions, and a simulated UPI payment flow.');
addBody('Team / Creators: Built by Team Invicta - Monic Auditya A, Akshaya, Harini, DhivyaShree.');

const overviewData = [
  ['Property', 'Value'],
  ['Project Name', 'CampTrade (my-v0-project)'],
  ['Version', '0.1.0'],
  ['Primary Framework', 'Next.js 16.2.6'],
  ['UI Library', 'React 19.2.6'],
  ['Language', 'TypeScript 5'],
  ['Styling', 'Tailwind CSS 4.1.9'],
  ['Component Library', 'shadcn/ui (New York style)'],
  ['Backend/Database', 'Supabase (PostgreSQL) + Django fallback'],
  ['Authentication', 'Supabase Auth (email/password)'],
  ['Deployment', 'Vercel (camp-trade.vercel.app)'],
  ['State Management', 'Zustand (persisted)'],
  ['Android Wrapper', 'Capacitor (API 35)'],
];
overviewData.forEach((row, i) => {
  if (i === 0) {
    doc.font('Helvetica-Bold').fontSize(9).fillColor('#FFFFFF');
    doc.rect(50, doc.y, 150, 18).fill(BLUE);
    doc.rect(200, doc.y, 345, 18).fill(BLUE);
    doc.text(row[0], 54, doc.y - 16, { width: 146 });
    doc.text(row[1], 204, doc.y - 16, { width: 341 });
    doc.moveDown(0.3);
  } else {
    const bg = i % 2 === 0 ? LIGHT_BG : '#FFFFFF';
    doc.rect(50, doc.y, 150, 18).fill(bg);
    doc.rect(200, doc.y, 345, 18).fill(bg);
    doc.font('Helvetica-Bold').fontSize(8).fillColor(GRAY);
    doc.text(row[0], 54, doc.y - 16, { width: 146 });
    doc.font('Helvetica').fontSize(8).fillColor(GRAY);
    doc.text(row[1], 204, doc.y - 16, { width: 341 });
    doc.moveDown(0.3);
  }
});

doc.addPage();

// ============================================================
// 2. TECHNOLOGY STACK
// ============================================================
addHeader('2. Technology Stack');
addSeparator();

addTable(
  ['Layer', 'Technology', 'Version/Detail'],
  [
    ['Framework', 'Next.js', '16.2.6 (App Router)'],
    ['UI Library', 'React', '19.2.6'],
    ['Language', 'TypeScript', '5.x'],
    ['Styling', 'Tailwind CSS', '4.1.9'],
    ['UI Components', 'shadcn/ui', 'New York style'],
    ['Animation', 'Framer Motion', 'latest'],
    ['Forms', 'react-hook-form + zod', 'latest + 3.25.67'],
    ['State Management', 'Zustand', 'latest'],
    ['Data Fetching', 'SWR', 'latest'],
    ['Backend/Database', 'Supabase', '^2.58.0'],
    ['Authentication', 'Supabase Auth', 'email/password'],
    ['AI Chat', 'Mistral AI', 'mistral-small-latest'],
    ['AI Images', 'Google Gemini', 'gemini-1.5-flash'],
    ['Mobile', 'Capacitor', 'Android wrapper'],
    ['Charts', 'Recharts', '2.15.4'],
    ['Theming', 'next-themes', 'latest'],
    ['Icons', 'Lucide React', '^0.454.0'],
    ['Date Utils', 'date-fns', '4.1.0'],
  ],
  [100, 180, 215]
);

checkPage();

// ============================================================
// 3. PROJECT STRUCTURE
// ============================================================
addHeader('3. Project Structure');
addSeparator();
addBody('The project follows the Next.js 14+ App Router convention with the following top-level layout:');

const structure = [
  'app/                      # Next.js App Router pages & API routes (44+ routes)',
  '  layout.tsx              # Root layout: AuthProvider, GlobalNav, Toaster',
  '  page.tsx                # Landing page with hero, featured products, CTA',
  '  globals.css             # Tailwind CSS with oklch color tokens',
  '  api/                    # 11 API route handlers',
  '    chat/                 # Mistral AI chatbot + executive lookup',
  '    products/             # Product CRUD (Supabase + Django fallback)',
  '    orders/               # Order management',
  '    price-prediction/     # Django proxy for price predictions',
  '    generate-image/       # Gemini AI image generation',
  '    todos/                # Seller to-do list',
  '  browse/                 # Product browsing with AI features',
  '  cart/                   # Shopping cart',
  '  checkout/               # UPI payment flow',
  '  seller/                 # Seller dashboard (home, products, orders, todos)',
  '  settings/               # Full settings page',
  '  product/[id]/           # Product detail',
  '  auth/                   # Login and signup',
  'components/               # 25 React components',
  '  ui/                     # 12 shadcn/ui primitives',
  '  chatbot.tsx             # Zyraa AI chatbot',
  '  product-card.tsx        # Product card',
  '  animated-background.tsx # Particle animation',
  'lib/                      # 12 utility files',
  '  supabase.ts             # Supabase client + domain logic',
  '  auth-context.tsx         # Auth provider',
  '  api.ts                  # API client class',
  '  use-cart.ts             # Zustand cart store',
  '  mock-db.ts              # In-memory mock database',
  'hooks/                    # use-toast.ts',
  'styles/                   # Duplicate global CSS',
  'public/                   # 16 static assets (images, SVGs)',
  'android/                  # Capacitor Android wrapper (61+ files)',
  'mobile-app/               # Standalone mobile HTML app',
  'scripts/                  # Build/packaging scripts',
];
structure.forEach(line => {
  if (line.includes('#')) {
    doc.font('Helvetica-Bold').fontSize(8).fillColor(DARK).text(line, { indent: 0 });
  } else {
    doc.font('Helvetica').fontSize(8).fillColor(GRAY).text(line, { indent: 10 });
  }
  doc.moveDown(0.1);
});

doc.addPage();

// ============================================================
// 4. FEATURE BREAKDOWN
// ============================================================
addHeader('4. Feature Breakdown');
addSeparator();

// 4.1
addSubHeader('4.1 Authentication & Authorization');
addBody('The application uses Supabase Auth with email/password for user authentication. Access is controlled by email domain:');
addBullet('Students: gmail.com, outlook.com, yahoo.com');
addBullet('Faculty: university.edu, college.edu, institute.edu');
addBullet('Staff: university.edu, college.edu, institute.edu');
addBody('Users are automatically assigned a unique user_id (user_0001 to user_0500) and group (students/faculty/staff) via database triggers. Row Level Security (RLS) policies ensure users can only view/update their own data. An AuthContext React provider wraps the entire app, exposing user, signIn, signUp, signOut, and refreshUser functions.');

checkPage();

// 4.2
addSubHeader('4.2 Product Management');
addBody('Products are managed through multiple interfaces:');
addBullet('Browse page with search filtering, grid display, and expandable product details');
addBullet('Product detail page with images and full description');
addBullet('Seller product listing with edit/delete capabilities');
addBullet('New product form with drag-and-drop image upload, Zod schema validation');
addBullet('AI-powered product description generation via Gemini API');
addBullet('Programmatic SVG image generation based on product name/category');
addBullet('Price prediction proxy to Django backend');

checkPage();

// 4.3
addSubHeader('4.3 Shopping Cart & Checkout');
addBody('The cart system uses Zustand with localStorage persistence under the key campustrade-cart. Features include:');
addBullet('Add/remove items, adjust quantities');
addBullet('Persistent cart across sessions');
addBullet('Checkout page with order summary and customer info');
addBullet('UPI payment option with QR code generation (via api.qrserver.com)');
addBullet('Simulated payment processing with 2-second delay');
addBullet('Payment success page with order details and action buttons');
addBullet('Card payment option shown but marked as Coming Soon');

checkPage();

// 4.4
addSubHeader('4.4 AI Chatbot - Zyraa');
addBody('Zyraa is an AI assistant powered by Mistral AI (mistral-small-latest), built by Team Invicta:');
addBullet('Floating chat bubble with animated toggle');
addBullet('Named entity recognition for executive contact lookup');
addBullet('Quick-action buttons for Help and Contact');
addBullet('Markdown sanitization in responses');
addBullet('Executive contacts: Monic Auditya A (8825511797), Akshaya (7667447308), Harini (8122071086), DhivyaShree (8807099153)');
addBullet('Fallback error handling with executive contact suggestion');

checkPage();

// 4.5
addSubHeader('4.5 Seller Dashboard');
addBody('A comprehensive seller management interface:');
addBullet('Home page with stats: total products, reserved count, trust badge (bronze/silver/gold based on completed orders)');
addBullet('Order management with status updates (processing -> completed)');
addBullet('To-do list with CRUD operations');
addBullet('Desktop sidebar navigation + mobile Sheet drawer');
addBullet('Links to add product, view orders, manage profile');

checkPage();

// 4.6
addSubHeader('4.6 Settings & Profile');
addBody('Full settings page with profile management:');
addBullet('Profile form: avatar upload, display name, bio, major, graduation year, campus location (all persisted to localStorage)');
addBullet('University email verification with regex validation and simulated verification flow');
addBullet('Notification toggles: messages, order updates, safety alerts, promotions');
addBullet('Privacy controls: search visibility, DM permissions');
addBullet('2FA toggle, password change');
addBullet('Campus Ambassador program link, logout, account deletion');

checkPage();

// 4.7
addSubHeader('4.7 Legal Pages');
addBody('Terms of Service, Privacy Policy, and Help & Support pages:');
addBullet('TOS: bullet-point terms with checkbox acceptance form');
addBullet('Privacy: accordion sections (Data Collection, Use of Data, No Data Selling, Your Rights) with scroll-to-bottom enforced agreement');
addBullet('Help: searchable FAQ with 5 categories, email support form with auto-generated mailto link, safety resources');

checkPage();

// 4.8
addSubHeader('4.8 UI/UX Features');
addBody('The application includes several polish features:');
addBullet('Animated background with floating particles, geometric shapes, and animated gradients');
addBullet('Dark mode support via next-themes with oklch color tokens');
addBullet('Loading skeleton placeholders during data fetch');
addBullet('Smart back button with history detection and noscript fallback');
addBullet('Toast notifications via Sonner-inspired system');
addBullet('Responsive design: mobile-first with adaptive grid layouts');
addBullet('Framer Motion page transitions and micro-interactions');

doc.addPage();

// ============================================================
// 5. BACKEND ARCHITECTURE
// ============================================================
addHeader('5. Backend Architecture');
addSeparator();

// 5.1
addSubHeader('5.1 Supabase Database');
addBody('Two primary tables with Row Level Security:');

addTable(
  ['Table', 'Key Columns', 'Purpose'],
  [
    ['users', 'id (UUID FK), email, user_id (unique), group_name', 'User profiles with domain-based grouping'],
    ['items', 'id, item_id (unique), title, price, quantity, images[], tags[]', 'Product listings with full metadata'],
  ],
  [80, 220, 195]
);

addBody('Database triggers:');
addBullet('on_auth_user_created: auto-creates user record with generated user_id and group assignment');
addBullet('handle_updated_at: auto-updates timestamps on both tables');
addBullet('RLS policies ensure users can only access their own data');

checkPage();

// 5.2
addSubHeader('5.2 API Routes (Next.js Serverless)');

addTable(
  ['Endpoint', 'Methods', 'Data Source', 'Purpose'],
  [
    ['/api/products', 'GET, POST', 'Django + Supabase + Mock', 'List/create products (3-tier fallback)'],
    ['/api/products/[id]', 'GET, PUT, DELETE', 'Mock DB', 'Single product CRUD'],
    ['/api/orders', 'GET, POST', 'Mock DB', 'Order listing/creation'],
    ['/api/orders/[id]/status', 'PUT', 'Mock DB', 'Update order status'],
    ['/api/chat', 'POST', 'Mistral AI API', 'AI chatbot with executive lookup'],
    ['/api/price-prediction', 'GET', 'Django proxy', 'Price predictions'],
    ['/api/product-image', 'GET', 'SVG Generator', 'Dynamic product images'],
    ['/api/generate-image', 'GET, POST', 'Gemini API', 'AI image generation'],
    ['/api/seller/me/stats', 'GET', 'Mock DB', 'Seller dashboard stats'],
    ['/api/todos', 'GET,POST,PUT,DELETE', 'Mock DB', 'To-do list CRUD'],
    ['/api/uploads/images', 'POST', 'Stub', 'Image upload placeholder'],
  ],
  [120, 75, 120, 180]
);

checkPage();

// 5.3
addSubHeader('5.3 External Backends');
addBody('The application integrates with multiple external services:');
addBullet('Supabase: Primary database and authentication backend');
addBullet('Django Backend (camptradebackend.onrender.com): Primary product data source and price prediction engine');
addBullet('Mistral AI: Powers the Zyraa chatbot with natural language understanding');
addBullet('Google Gemini (gemini-1.5-flash): Generates product images and descriptions');
addBullet('QR Server (api.qrserver.com): Generates UPI payment QR codes');

doc.addPage();

// ============================================================
// 6. MOBILE APP
// ============================================================
addHeader('6. Mobile App (Android Wrapper)');
addSeparator();

addSubHeader('6.1 Capacitor Integration');
addBody('The Android app uses Capacitor to wrap the web application in a native WebView. Key features:');
addBullet('Package: com.camptrade.app');
addBullet('Min SDK: 23 (Android 6.0), Target SDK: 35 (Android 15)');
addBullet('WebView loads https://camp-trade.vercel.app');
addBullet('Custom offline detection with retry UI');
addBullet('Android 12+ SplashScreen API integration');
addBullet('Capacitor plugins: Network, Splash Screen, Status Bar');
addBullet('Back navigation with WebView history support');

addSubHeader('6.2 Android Configuration');
addBody('Build system: Gradle 8.11.1 with Kotlin 2.0.21. Java 17/21 compatibility. Standard Material Design theme with custom color scheme (primary blue #2563EB, accent teal #14B8A6). Permissions for INTERNET and ACCESS_NETWORK_STATE.');

addSubHeader('6.3 Standalone Mobile HTML App');
addBody('A fallback mobile app at mobile-app/index.html provides a static HTML/CSS/JS interface with:');
addBullet('Product listing and browse/sell actions');
addBullet('Network status detection');
addBullet('Touch interaction feedback');
addBullet('Links to the main web app at camp-trade.vercel.app');

doc.addPage();

// ============================================================
// 7. SECURITY OBSERVATIONS
// ============================================================
addHeader('7. Security Observations');
addSeparator();

addTable(
  ['Issue', 'Location', 'Severity', 'Detail'],
  [
    ['Hardcoded Gemini API Key', 'lib/image-generator.ts, lib/product-description-generator.ts, app/api/generate-image/route.ts', 'HIGH', 'AIzaSyB2EUia6G7zimHHMrcdFwDpQwqVODxEPb0 exposed in source'],
    ['Hardcoded Supabase Key', 'lib/supabase.ts', 'MEDIUM', 'Anon key hardcoded with fallback URL'],
    ['Hardcoded Phone Numbers', 'app/api/chat/route.ts, components/chatbot.tsx', 'MEDIUM', '4 executive phone numbers in source code'],
    ['Hardcoded UPI ID', 'app/checkout/upi-payment/page.tsx', 'MEDIUM', '88825511797@ptyes VPA hardcoded'],
    ['Mock DB Volatility', 'lib/mock-db.ts', 'LOW', 'Data lost on serverless cold starts'],
    ['No CSRF', 'All forms', 'MEDIUM', 'Missing Cross-Site Request Forgery protection'],
    ['No Input Sanitization', 'API routes', 'MEDIUM', 'Product creation lacks sanitization'],
  ],
  [130, 140, 65, 160]
);

addBody('Recommendations:');
addBullet('Move all API keys to environment variables and remove hardcoded fallbacks');
addBullet('Remove PII (phone numbers) from source code; load from env or database');
addBullet('Implement CSRF tokens for all form submissions');
addBullet('Add input validation and sanitization to all API endpoints');
addBullet('Replace mock DB with persistent storage');

checkPage();

// ============================================================
// 8. CODE QUALITY NOTES
// ============================================================
addHeader('8. Code Quality Notes');
addSeparator();

addSubHeader('Strengths');
addBullet('Good component composition using shadcn/ui accessible primitives');
addBullet('Responsive design with mobile-first approach throughout');
addBullet('TypeScript used consistently across the entire codebase');
addBullet('Proper error handling with fallbacks in data-fetching components');
addBullet('Animations enhance UX without being overwhelming');
addBullet('localStorage persistence for cart and settings');
addBullet('Accessibility: ARIA labels, semantic HTML, keyboard navigation');

addSubHeader('Areas for Improvement');
addBullet('Duplicate files: styles/globals.css duplicates app/globals.css; global-nav.tsx vs GlobalNav.tsx (case-different duplicates)');
addBullet('Incomplete features: Notifications (stub), Profile (stub), legacy login/ and signup/ pages duplicate auth/login and auth/signup');
addBullet('Several API routes rely on in-memory mock data instead of Supabase (mock-db.ts)');
addBullet('Gemini image generation always returns /product-placeholder.svg (API mismatch)');
addBullet('No real payment integration - UPI flow is entirely simulated');
addBullet('No real push notifications (listed but unimplemented)');
addBullet('Settings page has commented-out code block {false && (...)}');

doc.addPage();

// ============================================================
// 9. SCRIPTS & BUILD
// ============================================================
addHeader('9. Scripts & Build');
addSeparator();

addTable(
  ['Script', 'Command', 'Purpose'],
  [
    ['dev', 'next dev', 'Development server (hot reload)'],
    ['build', 'next build', 'Production build'],
    ['start', 'next start', 'Production server'],
    ['lint', 'eslint .', 'ESLint with next/core-web-vitals'],
    ['android:build', 'gradlew assembleDebug', 'Android APK build (PowerShell)'],
    ['android:lint', 'gradlew lintDebug', 'Android lint check'],
    ['mobile:build', 'npm run android:build', 'Mobile build alias'],
    ['mobile:run:android', 'gradlew installDebug', 'Install APK on device'],
  ],
  [130, 130, 235]
);

addBody('Build requires Node.js 18+, Android Studio, and JDK 21 for Android compilation. The next.config.mjs supports conditional static export via MOBILE_BUILD=true environment variable, which enables output: export mode with trailingSlash for Capacitor compatibility.');

checkPage();

// ============================================================
// 10. FILE INVENTORY
// ============================================================
addHeader('10. File Inventory');
addSeparator();

addBody('Complete collection of source files (excluding node_modules):');

addTable(
  ['Directory', 'Description', 'File Count'],
  [
    ['app/', 'Next.js pages + API routes', '43 files (30 .tsx, 12 .ts, 1 .css)'],
    ['components/', 'React components', '25 files (13 root + 12 ui/)'],
    ['components/ui/', 'shadcn/ui primitives', '12 files'],
    ['lib/', 'Utilities, API client, auth, mock DB', '12 files'],
    ['hooks/', 'Custom hooks', '1 file'],
    ['styles/', 'Global CSS (duplicate)', '1 file'],
    ['public/', 'Static assets', '16 files (PNG, JPG, SVG)'],
    ['android/', 'Capacitor Android wrapper', '61+ files'],
    ['mobile-app/', 'Standalone mobile HTML', '1 file'],
    ['scripts/', 'Build scripts', '1 file'],
  ],
  [140, 240, 115]
);

addBody('Root configuration files: package.json, tsconfig.json, next.config.mjs, next.config.mobile.mjs, components.json, eslint.config.mjs, postcss.config.mjs, .env.example, .gitignore');
addBody('Documentation files: README.md, MOBILE_BUILD.md, setup-supabase.md, notes.txt');
addBody('Database files: supabase-setup.sql, supabase-setup-fixed.sql, create-items-table.sql');

// ============================================================
// FINAL PAGE
// ============================================================
doc.addPage();
doc.rect(0, 0, 595.28, 841.89).fill('#0F172A');

doc.y = 300;
doc.font('Helvetica-Bold').fontSize(32).fillColor('#FFFFFF').text('End of Report', { align: 'center' });
doc.moveDown(1);
doc.strokeColor('#334155').lineWidth(1).moveTo(150, doc.y).lineTo(445, doc.y).stroke();
doc.moveDown(2);
doc.font('Helvetica').fontSize(12).fillColor('#94A3B8').text('CampTrade - Campus Marketplace Platform', { align: 'center' });
doc.moveDown(0.5);
doc.text('Complete analysis of 150+ source files across 10+ modules', { align: 'center' });
doc.moveDown(0.5);
doc.text('Built with Next.js 16, React 19, TypeScript, Tailwind CSS 4, Supabase, Capacitor', { align: 'center' });

doc.end();

stream.on('finish', () => {
  console.log(`PDF report generated: ${outputPath}`);
});
