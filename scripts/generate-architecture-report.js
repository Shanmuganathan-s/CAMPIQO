const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

const doc = new PDFDocument({
  size: 'A4',
  margins: { top: 60, bottom: 60, left: 50, right: 50 },
  info: {
    Title: 'CampTrade - Architecture Analysis Report',
    Author: 'CampTrade Architecture Analysis',
    Subject: 'Architecture Analysis Report',
  }
});

const outputPath = path.join(__dirname, '..', 'CampTrade-Architecture-Analysis-Report.pdf');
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

function addSubSubHeader(text, size = 11, color = TEAL) {
  doc.font('Helvetica-Bold').fontSize(size).fillColor(color).text(text);
  doc.moveDown(0.2);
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
  doc.moveDown(0.15);
}

function checkPage() {
  if (doc.y > 700) {
    doc.addPage();
  }
}

function addArrowDiagram(title, lines) {
  addSubSubHeader(title);
  lines.forEach(line => {
    doc.font('Courier').fontSize(7.5).fillColor(DARK).text(`    ${line}`, { indent: 10 });
    doc.moveDown(0.1);
  });
  doc.moveDown(0.3);
}

// ============================================================
// TITLE PAGE
// ============================================================
doc.rect(0, 0, 595.28, 841.89).fill('#0F172A');

doc.y = 180;
doc.font('Helvetica-Bold').fontSize(36).fillColor('#FFFFFF').text('CampTrade', { align: 'center' });
doc.moveDown(0.3);
doc.font('Helvetica-Bold').fontSize(22).fillColor('#60A5FA').text('Architecture Analysis Report', { align: 'center' });
doc.moveDown(2);
doc.strokeColor('#334155').lineWidth(1).moveTo(130, doc.y).lineTo(465, doc.y).stroke();
doc.moveDown(2);
doc.font('Helvetica').fontSize(12).fillColor('#94A3B8').text('Focus: Data Flow, Component Hierarchy, Routing,', { align: 'center' });
doc.moveDown(0.3);
doc.text('State Management, Backend Integration, and Security Architecture', { align: 'center' });
doc.moveDown(2);
doc.font('Helvetica').fontSize(11).fillColor('#64748B').text('Platform: Next.js 16 / React 19 / TypeScript / Tailwind CSS 4', { align: 'center' });
doc.moveDown(0.3);
doc.text('Team Invicta | Generated: May 2026', { align: 'center' });

doc.addPage();

// ============================================================
// TABLE OF CONTENTS
// ============================================================
addHeader('Table of Contents', 20, DARK);
addSeparator();
const tocItems = [
  ['1.', 'System Architecture Overview'],
  ['2.', 'Next.js App Router Architecture'],
  ['3.', 'Component Hierarchy & Composition'],
  ['4.', 'Data Flow Architecture'],
  ['5.', 'State Management Architecture'],
  ['6.', 'Authentication & Authorization Architecture'],
  ['7.', 'Backend Integration Architecture'],
  ['8.', 'Routing Architecture'],
  ['9.', 'AI Integration Architecture'],
  ['10.', 'Mobile Architecture (Capacitor WebView)'],
  ['11.', 'Security Architecture'],
  ['12.', 'Build & Deployment Architecture'],
  ['13.', 'Cross-Cutting Concerns'],
];
tocItems.forEach(([num, title]) => {
  doc.font('Helvetica-Bold').fontSize(10).fillColor(DARK);
  doc.text(`  ${num}  ${title}`);
  doc.moveDown(0.25);
});

doc.addPage();

// ============================================================
// 1. SYSTEM ARCHITECTURE OVERVIEW
// ============================================================
addHeader('1. System Architecture Overview');
addSeparator();

addBody('CampTrade is a campus marketplace platform architected as a hybrid JAMstack application. The frontend is a Next.js 16 single-page application (SPA) with serverless API routes, backed by a 3-tier data sourcing strategy (Django REST API -> Supabase -> In-memory mock). A Capacitor WebView wraps the web app as a native Android application. The system also integrates two AI services (Mistral for chat, Gemini for content generation).');

addArrowDiagram('High-Level System Context:', [
  '[ User Browser/Android App ]',
  '        |',
  '        v',
  '[ Vercel CDN / Next.js Edge ]',
  '        |',
  '        +---> [ Next.js App Router (SSR/CSR) ]',
  '        |           |',
  '        |           +---> [ /app/* page.tsx components ]',
  '        |           +---> [ /app/api/* route handlers ]',
  '        |           +---> [ /components/* shared UI ]',
  '        |',
  '        +---> [ External Services ]',
  '                    |',
  '                    +---> [ Django Backend (Render) ] ---> Primary product/price data',
  '                    +---> [ Supabase (PostgreSQL) ]    ---> Auth + user profiles',
  '                    +---> [ Mistral AI API ]           ---> Chatbot responses',
  '                    +---> [ Gemini AI API ]            ---> Image + description generation',
  '                    +---> [ api.qrserver.com ]         ---> UPI QR codes',
]);

checkPage();

addArrowDiagram('Deployment Topology:', [
  '[ Vercel Edge Network ]',
  '        |',
  '        +---> [ camp-trade.vercel.app ]',
  '        |       |-- Next.js Output: Static + Serverless Functions',
  '        |       |-- 11 API Lambda functions (api/*)',
  '        |       |-- Static export for Capacitor (MOBILE_BUILD=true)',
  '        |',
  '        +---> [ camptradebackend.onrender.com ]',
  '                |-- Django REST API (Python)',
  '                |-- Endpoints: /items, /price-predict, /image',
]);

addBody('The architecture follows a layered separation of concerns: Presentation layer (React components), Application logic layer (API routes + hooks), Data access layer (lib/* utilities with multi-tier fallback), and Infrastructure layer (Vercel + Supabase + Render).', 9.5, GRAY);

doc.addPage();

// ============================================================
// 2. NEXT.JS APP ROUTER ARCHITECTURE
// ============================================================
addHeader('2. Next.js App Router Architecture');
addSeparator();

addBody('The application uses Next.js 16 App Router with a hybrid rendering strategy. Most pages use Client-Side Rendering (CSR) with the "use client" directive, while the root layout provides server-rendered shell. API routes are serverless functions deployed on Vercel Edge.');

addSubHeader('2.1 Layout Hierarchy');
addArrowDiagram('Nested Layout Tree:', [
  'app/layout.tsx (Root Layout - SERVER)',
  '  |-- <html> + <body> with next-themes ThemeProvider',
  '  |-- <AuthProvider> wraps entire app (CLIENT boundary)',
  '  |     |-- <GlobalNav /> - navigation bar (conditionally hidden on splash/login/signup)',
  '  |     |-- {children} placeholder',
  '  |     |-- <Toaster /> - toast notifications',
  '  |',
  '  +-- app/(auth)/layout.tsx -- N/A (auth routes are plain)',
  '  +-- app/seller/layout.tsx (Seller Dashboard Layout - CLIENT)',
  '  |     |-- Sidebar nav (desktop) + Sheet drawer (mobile)',
  '  |     |-- {children} -> seller/* pages',
  '  |',
  '  +-- app/product/[id]/layout.tsx (Product Detail Layout - CLIENT)',
  '  |     |-- Tabbed nav: Description | AI Description | Details',
  '  |     |-- {children} -> product/[id]/page.tsx',
  '  |',
  '  +-- app/mobile/layout.tsx (Mobile Landing Layout - CLIENT)',
  '        |-- Hides GlobalNav, shows mobile-specific navigation',
]);

checkPage();

addSubHeader('2.2 Rendering Strategy');
addBody('The app uses a CSR-heavy strategy. All page components carry the "use client" directive, making the JavaScript bundle larger but enabling rich interactivity. The root layout is the only Server Component, though it immediately crosses the client boundary via AuthProvider. This means the app effectively runs as a client-rendered SPA once loaded.');
addBullet('Root layout: Server-rendered HTML shell with theme script injection');
addBullet('All page.tsx files: Client-rendered via "use client"');
addBullet('API routes: Serverless functions running on Vercel (Edge or Node.js runtime)');
addBullet('Static generation: Available via MOBILE_BUILD=true environment variable, enabling next export for Capacitor');

addSubHeader('2.3 Route Groups & Organization');
addArrowDiagram('Route Organization:', [
  'app/',
  '  page.tsx              /                    Landing page (public)',
  '  browse/page.tsx       /browse              Product listing (public)',
  '  cart/page.tsx         /cart                Shopping cart (auth)',
  '  checkout/             /checkout/*          Payment flow (auth)',
  '  seller/               /seller/*            Dashboard (auth + seller)',
  '  auth/                 /auth/*              Login/signup',
  '  product/[id]/         /product/:id         Product detail',
  '  settings/page.tsx     /settings            User settings',
  '  help/page.tsx         /help                FAQ & support',
  '  privacy/page.tsx      /privacy             Privacy policy',
  '  tos/page.tsx          /tos                 Terms of service',
  '  mobile/               /mobile/*            Mobile app landing',
  '  notifications/        /notifications       Notifications (stub)',
  '  profile/              /profile             Profile page (stub)',
  '  splash/page.tsx       /splash              Splash screen',
  '  login/page.tsx        /login               Legacy login (duplicate)',
  '  signup/page.tsx       /signup              Legacy signup (duplicate)',
  '  api/                  /api/*               11 serverless route handlers',
]);

doc.addPage();

// ============================================================
// 3. COMPONENT HIERARCHY & COMPOSITION
// ============================================================
addHeader('3. Component Hierarchy & Composition');
addSeparator();

addBody('The component tree follows a composition pattern built on shadcn/ui primitives. Components are organized into three layers: base primitives (ui/*), composite components (components/*), and page-level compositions (app/*/page.tsx).');

addSubHeader('3.1 Primitive Layer (shadcn/ui)');
addBody('12 shadcn/ui primitives serve as the design system foundation, all following the Radix UI headless component pattern with Tailwind CSS styling:');
addBullet('button.tsx, card.tsx, input.tsx, label.tsx, badge.tsx - Basic form and display');
addBullet('sheet.tsx, dialog.tsx - Modal/slide-over primitives');
addBullet('select.tsx, separator.tsx - Selection and divider');
addBullet('skeleton.tsx - Loading placeholder');
addBullet('sonner.tsx - Toast notification (Sonner wrapper)');
addBullet('textarea.tsx - Multi-line input');

addSubHeader('3.2 Composite Layer (components/)');
addBody('13 composite components are built from primitives and business logic:');

addArrowDiagram('Component Dependency Graph:', [
  '  page.tsx (Landing)',
  '    |-- <AnimatedBackground />',
  `    |-- <ProductCard />  ('repeated' for featured products)`,
  '    |     |-- <Badge />, <Button />, <Card />',
  '    |-- <Chatbot /> (Zyraa AI assistant)',
  `    |     |-- <Sheet /> + Mistral API integration`,
  '    |',
  '  browse/page.tsx',
  '    |-- <ProductCard /> (grid of cards)',
  '    |-- <PriceTag /> (discount display logic)',
  '    |',
  '  seller/layout.tsx',
  '    |-- Sidebar nav (desktop) + <Sheet> (mobile)',
  '    |',
  '  product/[id]/layout.tsx',
  '    |-- Tab navigation for descriptions',
  '    |',
  '  settings/page.tsx',
  '    |-- <SettingsProfileForm />',
  '    |',
  '  privacy/page.tsx',
  '    |-- <PrivacyPolicyContent /> (accordion + scroll tracking)',
  '    |',
  '  tos/page.tsx',
  '    |-- <TosAcceptForm />',
  '    |',
  '  help/page.tsx',
  '    |-- <HelpSupport /> (FAQ accordion + email form)',
]);

checkPage();

addSubHeader('3.3 Cross-Cutting Components');
addBody('Several components appear across multiple pages:');
addBullet('<GlobalNav />: Renders in root layout. Auth-aware: shows login/signup for guests, user menu + cart for authenticated users. Mobile-responsive with Sheet drawer. Conditionally hidden on splash, login, signup, and mobile pages via pathname check.');
addBullet('<BackButton />: Used in settings, checkout, and product pages. Implements smart navigation (history.length > 1 ? router.back() : router.push("/")) with noscript <a> fallback for SEO/accessibility.');
addBullet('<ThemeProvider />: next-themes wrapper in root layout, enables dark/light mode with system preference detection.');
addBullet('<HomepageDescriptions />: Accordion-based product/service descriptions on the landing page (AI-powered descriptions, verified sellers, safe payments, campus-wide delivery).');

doc.addPage();

// ============================================================
// 4. DATA FLOW ARCHITECTURE
// ============================================================
addHeader('4. Data Flow Architecture');
addSeparator();

addBody('Data flows through a layered architecture: React components -> API utilities (lib/api.ts) -> Next.js API routes -> External backends. The system employs a cascading fallback strategy at multiple levels.');

addSubHeader('4.1 Request Lifecycle');
addArrowDiagram('Standard Data Flow:', [
  '[React Component]',
  '  |  e.g., BrowsePage calls fetchProducts()',
  '  v',
  '[lib/api.ts - CampTradeAPI class]',
  '  |  Handles routing: /api/products or Django directly',
  '  |  Applies INR currency formatting',
  '  v',
  '[Next.js API Route /api/products]',
  '  |  Serverless Lambda on Vercel',
  '  v',
  '[3-Tier Data Fallback]',
  '  |  1. Django: GET https://camptradebackend.onrender.com/items',
  '  |     (Success) -> return data',
  '  |     (Fail)    -> fall to tier 2',
  '  |  2. Supabase: SELECT * FROM items',
  '  |     (Success) -> return data',
  '  |     (Fail)    -> fall to tier 3',
  '  |  3. Mock DB: lib/mock-db.ts in-memory store',
  '  |     -> return hardcoded product data',
  '  v',
  '[Response -> Component State]',
  '  |  SWR caches + revalidates',
  '  |  Zustand (cart) is separate, client-only',
]);

checkPage();

addSubHeader('4.2 Data Sourcing Fallback Chain');
addArrowDiagram('Detailed Fallback Logic (app/api/products/route.ts):', [
  'GET /api/products',
  '  |',
  '  +--> try Django (https://camptradebackend.onrender.com/items)',
  '  |      |-- 200: parse JSON, return products',
  '  |      |-- fail: log warning, continue',
  '  |',
  '  +--> try Supabase (supabase.from("items").select("*"))',
  '  |      |-- data found && data.length > 0: return items',
  '  |      |-- no data/error: log warning, continue',
  '  |',
  '  +--> fallback to MockDB.getAllProducts()',
  '         |-- returns in-memory products (volatile)',
  '         |-- includes sample/template products for demo',
]);

addBody('This same pattern applies to individual product fetching in /api/products/[id]/route.ts, though it relies exclusively on mock-db.ts for single-item CRUD operations.');

addSubHeader('4.3 Price Prediction Data Flow');
addArrowDiagram('Price Prediction:', [
  'browse/page.tsx',
  '  |  onClick("Get Prediction")',
  '  v',
  'CampTradeAPI.getPricePrediction(productId)',
  '  |  calls /api/price-prediction?id=...',
  '  v',
  '/api/price-prediction/route.ts',
  '  |  GET https://camptradebackend.onrender.com/price-predict?id=...',
  '  |  No fallback - returns error if Django unavailable',
  '  v',
  'Response: { predicted_price, confidence, demand_level }',
  '  |  Displayed in a popup/modal on browse page',
]);

checkPage();

addSubHeader('4.4 Checkout & Payment Data Flow');
addArrowDiagram('Order Placement Flow:', [
  'cart/page.tsx',
  '  |  Zustand cart store (localStorage)',
  '  |  "Proceed to Checkout" -> /checkout',
  '  v',
  'checkout/page.tsx',
  '  |  Reads from Zustand cart',
  '  |  Collects name/email/phone/address',
  '  |  "Place Order" -> POST /api/orders',
  '  v',
  '/api/orders/route.ts (MockDB)',
  '  |  Creates order in in-memory store',
  '  |  Clears Zustand cart',
  '  v',
  'checkout/upi-payment/page.tsx',
  '  |  Displays UPI QR (api.qrserver.com)',
  '  |  Simulates payment (2s timeout)',
  '  |  Updates API order status',
  '  v',
  'checkout/success/page.tsx',
  '  |  Shows order confirmation',
  '  |  Links: Browse Products, View Orders, Back to Home',
]);

doc.addPage();

// ============================================================
// 5. STATE MANAGEMENT ARCHITECTURE
// ============================================================
addHeader('5. State Management Architecture');
addSeparator();

addBody('The application uses a multi-paradigm state management approach with three distinct state categories, each handled by a different mechanism:');

addSubHeader('5.1 State Category Breakdown');

addArrowDiagram('State Management Layers:', [
  '[Server State]  -->  SWR (stale-while-revalidate)',
  '  |  Product listings, orders, price predictions, chat responses',
  '  |  Auto-revalidation, caching, deduplication',
  '  |  Used in: browse, seller, product pages',
  '  |',
  '[Client State]  -->  Zustand + localStorage',
  '  |  Shopping cart (persisted: campustrade-cart)',
  '  |  Not persisted: no other Zustand stores',
  `  |  Actions: addItem, removeItem, updateQuantity, clearCart`,
  '  |',
  '[Auth State]    -->  React Context (AuthProvider)',
  '  |  User object, session, loading state',
  '  |  signIn, signUp, signOut, refreshUser functions',
  '  |  Wraps entire app in root layout',
  '  |',
  '[UI State]      -->  React useState / useReducer',
  '  |  Form inputs, modal visibility, tabs, accordions',
  '  |  Local to each component (not shared)',
  '  |',
  '[Theme State]   -->  next-themes (ThemeProvider)',
  '  |  Dark/light/system preference',
  '  |  Persisted to localStorage automatically',
]);

checkPage();

addSubHeader('5.2 Zustand Cart Store (lib/use-cart.ts)');
addBody('The cart store is the most architecturally significant client state:');
addCode('  interface CartItem { id: string; name: string; price: number;');
addCode('    quantity: number; image: string; }');
addCode('  const useCart = create(persist((set, get) => ({');
addCode('    items: [],');
addCode('    addItem: (item) => { /* upsert logic */ },');
addCode('    removeItem: (id) => { /* filter out */ },');
addCode('    updateQuantity: (id, qty) => { /* map find */ },');
addCode('    clearCart: () => { set({ items: [] }) },');
addCode("  }), { name: 'campustrade-cart' }));");

addBody('Key architectural decisions in the cart store:');
addBullet('Persist middleware with localStorage key "campustrade-cart" - cart survives page refresh and browser close');
addBullet('Upsert semantics in addItem: if item exists, increment quantity; otherwise append');
addBullet('Minimum quantity floor of 1 enforced in updateQuantity');
addBullet('No server-side cart sync - cart is purely client-local');

addSubHeader('5.3 Auth Context (lib/auth-context.tsx)');
addBody('The AuthProvider wraps the entire component tree and provides:');
addBullet('user: User | null - the authenticated user object');
addBullet('loading: boolean - true during session restore');
addBullet('signIn(email, password): calls supabase.auth.signInWithPassword');
addBullet('signUp(email, password, userData): calls supabase.auth.signUp');
addBullet('signOut(): calls supabase.auth.signOut, clears user state');
addBullet('refreshUser(): re-fetches user from Supabase session');
addBody('On mount, the provider calls supabase.auth.getSession() and subscribes to auth state changes via supabase.auth.onAuthStateChange(). This is a standard Supabase auth pattern.');

doc.addPage();

// ============================================================
// 6. AUTHENTICATION & AUTHORIZATION ARCHITECTURE
// ============================================================
addHeader('6. Authentication & Authorization Architecture');
addSeparator();

addBody('Authentication uses Supabase Auth with email/password. Authorization is governed by email domain-based group assignment implemented through database triggers. The system supports three user groups: students, faculty, and staff.');

addSubHeader('6.1 Auth Flow');

addArrowDiagram('Sign-Up Flow:', [
  'User submits signup form (email + password + display_name)',
  '  |',
  '  v',
  '/auth/signup/page.tsx',
  '  |  Validates form (react-hook-form + zod)',
  '  |  Calls AuthContext.signUp(email, password, { display_name })',
  '  v',
  'lib/auth-context.tsx',
  '  |  Calls supabase.auth.signUp()',
  '  |  Supabase creates auth.users entry',
  '  v',
  'DATABASE TRIGGER: on_auth_user_created',
  "  |  INSERT INTO public.users (id, email, user_id, group_name, created_at)",
  "  |  Logic:",
  "  |    IF email domain IN ('gmail.com','outlook.com','yahoo.com') -> group = 'students'",
  "  |    IF email domain IN ('university.edu','college.edu','institute.edu') -> group = 'faculty' OR 'staff'",
  "  |  user_id: auto-generated unique ID (e.g., user_0037)",
  '  v',
  'User is logged in with group-based permissions',
]);

checkPage();

addSubHeader('6.2 Login Flow');

addArrowDiagram('Login Flow:', [
  'User submits login form (email + password)',
  '  |',
  '  v',
  '/auth/login/page.tsx',
  '  |  Client-side domain validation:',
  '  |  Extracts domain from email, checks against allowed list',
  '  |  If domain not allowed -> error message ("students, faculty, staff only")',
  "  |  If domain allowed -> calls supabase.auth.signInWithPassword()",
  '  v',
  'lib/supabase.ts',
  '  |  Creates Supabase client with hardcoded anon key + URL',
  '  v',
  'On success: AuthContext updates user state',
  '  |  User redirected to home page',
  '  |  GlobalNav updates to show authenticated UI',
]);

addSubHeader('6.3 Authorization Model');
addBullet('Group-based access: Three tiers (students, faculty, staff) determined by email domain');
addBullet('RLS Policies: Database-level row restrictions ensuring users can only view/update their own records');
addBullet('Client-side checks: GlobalNav conditionally renders seller links, cart, and user menu based on auth state');
addBullet('No middleware.ts - all route protection is client-side via AuthContext loading/user state');
addBody('The system does not implement server-side route protection (no middleware.ts or getServerSideProps). All protected routes check auth state client-side, meaning unauthenticated users could technically access protected page shells before redirect.', 9, GRAY);

doc.addPage();

// ============================================================
// 7. BACKEND INTEGRATION ARCHITECTURE
// ============================================================
addHeader('7. Backend Integration Architecture');
addSeparator();

addBody('CampTrade interfaces with four external backends and one local fallback. Each backend has specific responsibilities and failure modes:');

addSubHeader('7.1 Backend Matrix');

addArrowDiagram('Backend Responsibility Map:', [
  '+-------------------+--------------------+---------------------------+',
  '| Service           | Responsibility      | Integration Pattern       |',
  '+-------------------+--------------------+---------------------------+',
  '| Supabase          | Auth + User DB      | @supabase/supabase-js     |',
  '|                   | Product storage     | Client SDK (browser)      |',
  '|                   | RLS enforcement     | Database triggers         |',
  '+-------------------+--------------------+---------------------------+',
  '| Django (Render)   | Product catalog     | REST API (fetch)          |',
  '|                   | Price predictions   | Node.js serverless proxy  |',
  '|                   | Image serving       | Direct from API routes    |',
  '+-------------------+--------------------+---------------------------+',
  '| Mistral AI        | Chatbot responses   | @mistralai/mistral-sdk    |',
  '|                   | Executive lookup    | Named entity parsing      |',
  '+-------------------+--------------------+---------------------------+',
  '| Gemini AI         | Product images      | @google/generative-ai     |',
  '|                   | Descriptions        | Prompt engineering        |',
  '+-------------------+--------------------+---------------------------+',
  '| Mock DB (memory)  | Products fallback   | lib/mock-db.ts            |',
  '|                   | Orders CRUD         | Volatile in-memory store  |',
  '|                   | To-do CRUD          | Serverless cold start     |',
  '|                   | Seller stats        | Loses data on each invok. |',
  '+-------------------+--------------------+---------------------------+',
]);

checkPage();

addSubHeader('7.2 API Route Architecture');

addArrowDiagram('API Route Handler Pattern:', [
  '// Standard pattern used across all 11 route.ts files',
  'export async function GET(request: NextRequest) {',
  '  try {',
  '    // 1. Auth check (optional - most routes skip this)',
  '    // 2. Data fetching with fallback chain',
  '    // 3. Response formatting',
  '    return NextResponse.json({ data });',
  '  } catch (error) {',
  '    return NextResponse.json({ error }, { status: 500 });',
  '  }',
  '}',
  '',
  '// CRUD routes (products/[id], orders, todos) export:',
  '//   GET, POST, PUT, DELETE as named exports',
  '// Read-only routes (chat, price-prediction) export:',
  '//   GET or POST only',
]);

addBody('There are three tiers of API route sophistication:');
addBullet('Tier 1 - Full Backend: /api/products (3-tier fallback: Django -> Supabase -> Mock)');
addBullet('Tier 2 - Proxy: /api/chat (Mistral SDK), /api/price-prediction (Django proxy), /api/generate-image (Gemini SDK)');
addBullet('Tier 3 - Mock-Only: /api/orders, /api/todos, /api/seller/me/stats, /api/uploads/images (all use mock-db.ts or stubs)');

addSubHeader('7.3 CampTradeAPI Client Class (lib/api.ts)');
addBody('The CampTradeAPI class encapsulates all backend communication for the frontend:');
addBullet('fetchProducts(): GET /api/products -> returns Item[]');
addBullet('fetchProduct(id): GET /api/products/[id] -> returns Item');
addBullet('getPricePrediction(id): GET /api/price-prediction?id=...');
addBullet('formatPrice(amount): Converts number to INR currency string (e.g., "Rs.1,234")');
addBody('Architectural note: The API client is a plain class with static methods, not a hook or context. Components call it directly within useEffect or event handlers. This means there is no centralized caching or deduplication at the client level (SWR handles this separately in browse/page.tsx).', 9, GRAY);

doc.addPage();

// ============================================================
// 8. ROUTING ARCHITECTURE
// ============================================================
addHeader('8. Routing Architecture');
addSeparator();

addBody('The application uses Next.js App Router with file-system based routing. The route structure is organized into public, authenticated, and seller sections with duplicate legacy routes.');

addSubHeader('8.1 Route Access Control Matrix');

addArrowDiagram('Route Protection Map:', [
  'Public (no auth required):',
  '  /, /browse, /product/[id], /auth/login, /auth/signup,',
  '  /login, /signup (legacy duplicates), /splash,',
  '  /mobile, /help, /privacy, /tos',
  '',
  'Authenticated (auth required - client enforced):',
  '  /cart, /checkout, /checkout/upi-payment,',
  '  /checkout/success, /seller/*, /settings,',
  '  /notifications, /profile',
  '',
  'Legacy duplicates:',
  '  /login = /auth/login (different file, same functionality)',
  '  /signup = /auth/signup (different file, same functionality)',
  '',
  'Layout groupings:',
  '  /product/[id] -> layout.tsx (tabbed descriptions) + page.tsx (details)',
  '  /seller        -> layout.tsx (sidebar) + 5 sub-pages',
  '  /checkout      -> 3 sequential pages (-> upi-payment -> success)',
  '  /mobile        -> layout.tsx (hides GlobalNav) + page.tsx',
]);

checkPage();

addSubHeader('8.2 Navigation Architecture');

addArrowDiagram('Navigation Map:', [
  'GlobalNav (always visible except splash/login/signup/mobile):',
  '  Logo + App Name -> / (home)',
  '  Browse          -> /browse',
  '  Cart (icon + count badge) -> /cart',
  '  Menu (Sheet drawer on mobile):',
  '    [If guest]  Login, Sign Up, Help, Privacy, Terms',
  '    [If auth]   Seller Dashboard, Settings, Help, Privacy, Terms, Logout',
  '',
  'Seller Sidebar (visible within /seller/*):',
  '  Home    -> /seller/home',
  '  Products -> /seller/products',
  '  Add Product -> /seller/products/new',
  '  Orders  -> /seller/orders',
  '  To-Do   -> /seller/todos',
  '',
  'Product Detail Tabs (within /product/[id]):',
  '  Description | AI Description | Details',
  '  (Tab state managed via URL or client state in layout)',
  '',
  'Back Navigation:',
  '  <BackButton /> - history-aware, uses router.back() or router.push("/")',
  '  Checkout flow is forward-only (no back from payment)',
]);

addBody('The app has no middleware.ts for route protection. All access control is implemented client-side via conditional rendering based on AuthContext state. This means protected pages are technically accessible via direct URL entry (they will render, but without data since API calls will fail for unauthenticated users).', 9, GRAY);

doc.addPage();

// ============================================================
// 9. AI INTEGRATION ARCHITECTURE
// ============================================================
addHeader('9. AI Integration Architecture');
addSeparator();

addBody('CampTrade integrates two AI services: Mistral AI for the Zyraa chatbot and Google Gemini for product content generation. Both follow a server-side proxy pattern where the Next.js API route acts as middleware between the client and the AI provider.');

addSubHeader('9.1 Zyraa Chatbot (Mistral AI)');

addArrowDiagram('Chat Flow:', [
  '[Client] Chatbot component',
  '  |  User types message',
  '  |  Message appended to local state array',
  '  |  POST /api/chat with { message, history }',
  '  v',
  '[/api/chat/route.ts]',
  '  |  1. Mistral SDK call:',
  '  |     messages: [{ role: "system", content: systemPrompt },',
  '  |               ...history,',
  '  |               { role: "user", content: message }]',
  '  |     model: "mistral-small-latest"',
  '  |',
  '  |  2. Named Entity Recognition (NER):',
  '  |     After getting response, check if user asked about',
  '  |     team members/executives',
  '  |     Match against: Monic, Akshaya, Harini, DhivyaShree',
  '  |     If match -> append contact info to response',
  '  |',
  '  |  3. Sanitization:',
  '  |     Strip HTML tags from response (DOMParser)',
  '  |',
  '  v',
  '[Response] { reply: string }',
  '  |  Rendered as chat bubble in <Chatbot />',
  '  |  Markdown rendered (sanitized)',
]);

checkPage();

addSubHeader('9.2 Gemini AI Integration');

addArrowDiagram('Image Generation Flow:', [
  '[/api/generate-image/route.ts]',
  '  |  GET ?q=...: Generates from query',
  '  |  POST { prompt }: Custom prompt',
  '  v',
  'Google Gemini API (gemini-1.5-flash)',
  '  |  Model: gemini-1.5-flash',
  '  |  API Key: AIzaSyB2EUia6G7zimHHMrcdFwDpQwqVODxEPb0 (hardcoded)',
  '  |  Prompt: garment-focused image generation',
  '  v',
  '[Response]',
  '  |  Attempts to extract image URL from Gemini response',
  '  |  Fallback: returns /product-placeholder.svg',
  '  |  (Current behavior always falls back to placeholder - API mismatch)',
]);

addBody('The Gemini API key is hardcoded in three locations (lib/image-generator.ts, lib/product-description-generator.ts, app/api/generate-image/route.ts). The image generation endpoint has a known issue where the Gemini response parsing does not match the actual API response format, causing it to always return the placeholder fallback.', 9, GRAY);

addSubHeader('9.3 Product Description Generation');
addBody('The AI description generation follows a similar pattern: Gemini API is called with a structured prompt including product name, category, and tags. The response is parsed and returned as a rich product description. This feature is integrated into the new product form (/seller/products/new/page.tsx) with a "Generate AI Description" button.');

doc.addPage();

// ============================================================
// 10. MOBILE ARCHITECTURE
// ============================================================
addHeader('10. Mobile Architecture (Capacitor WebView)');
addSeparator();

addBody('The Android application wraps the Next.js web app in a native WebView using Capacitor. The architecture is a thin native shell that delegates all UI rendering to the web application.');

addSubHeader('10.1 Android-Capacitor Bridge Architecture');

addArrowDiagram('Android App Architecture:', [
  '[Native Android Layer]',
  '  |-- MainActivity.kt',
  '  |     |-- Extends CapacitorActivity (auto WebView setup)',
  '  |     |-- Launches WebView -> https://camp-trade.vercel.app',
  '  |',
  '  |-- AndroidManifest.xml',
  '  |     |-- INTERNET permission',
  '  |     |-- ACCESS_NETWORK_STATE permission',
  '  |     |-- No internet: offline error layout',
  '  |',
  '  |-- activity_main.xml',
  '  |     |-- Offline detection layout (retry button)',
  '  |     |-- WebView container',
  '  |',
  '  +-- Capacitor Plugins:',
  '       |-- @capacitor/network: online/offline detection',
  '       |-- @capacitor/splash-screen: splash display',
  '       |-- @capacitor/status-bar: status bar styling',
  '',
  '[Web Application Layer]',
  '  |-- Capacitor WebView loads Next.js app',
  '  |-- Static export mode (MOBILE_BUILD=true)',
  '  |-- trailingSlash: true for file:// compatibility',
  '  |-- App.tsx detects Capacitor runtime via window',
]);

checkPage();

addSubHeader('10.2 Mobile Build Architecture');

addArrowDiagram('Mobile Build Pipeline:', [
  '1. npm run mobile:build',
  '   |  Sets MOBILE_BUILD=true',
  '   |  Runs next build (static export)',
  '   |  Output: out/ directory (static HTML/JS/CSS)',
  '   v',
  '2. Copy to android/',
  '   |  Static files placed in android/.../assets/',
  '   v',
  '3. gradlew assembleDebug',
  '   |  Compiles Kotlin + WebView wrapper',
  '   |  Packages APK with embedded static web app',
  '   v',
  '4. Output: app-debug.apk',
  '   |  Can be side-loaded on Android devices',
  '   |  Or published to Google Play Store',
]);

addBody('Two Next.js configs support this: next.config.mjs (default, with conditional MOBILE_BUILD logic) and next.config.mobile.mjs (mobile-specific overrides). The default config enables output: "export" and trailingSlash: true when MOBILE_BUILD=true, making the output compatible with Capacitor file:// protocol.', 9, GRAY);

addSubHeader('10.3 Standalone Mobile HTML Fallback');
addBody('The mobile-app/index.html file is a self-contained static HTML/CSS/JS application that mimics basic product browsing. It is not a PWA but a plain HTML file with inline styles and JavaScript. It uses:');
addBullet('CSS variables for theming (matching web app colors)');
addBullet('JavaScript fetch to /api/products directly');
addBullet('Touch-event handlers for interaction feedback');
addBullet('Navigator.onLine detection for offline state');
addBody('This standalone app is likely a prototype or fallback for environments where the Next.js app cannot be deployed.', 9, GRAY);

doc.addPage();

// ============================================================
// 11. SECURITY ARCHITECTURE
// ============================================================
addHeader('11. Security Architecture');
addSeparator();

addBody('The security architecture follows a defense-in-layers approach but has several significant gaps, primarily around secret management and input validation.');

addSubHeader('11.1 Security Layer Map');

addArrowDiagram('Current Security Posture:', [
  '[Layer 1: Network]',
  '  |-- HTTPS enforced (Vercel default)',
  '  |-- No WAF or rate limiting observed',
  '  |-- CORS: Not explicitly configured (Vercel defaults)',
  '  |',
  '[Layer 2: Authentication]',
  '  |-- Supabase Auth (email/password)',
  '  |-- Domain-based group assignment (trigger)',
  '  |-- Session management via Supabase SDK',
  '  |-- No MFA/2FA (UI shows toggle but is cosmetic)',
  '  |',
  '[Layer 3: Authorization]',
  '  |-- RLS on Supabase tables (users, items)',
  '  |-- No server-side route protection (no middleware.ts)',
  '  |-- Client-side auth checks only',
  '  |-- API routes do NOT verify auth tokens',
  '  |',
  '[Layer 4: Data]',
  '  |-- No input sanitization on API routes',
  '  |-- No CSRF protection',
  '  |-- No rate limiting',
  '  |-- API keys hardcoded in source',
  '  |-- PII (phone numbers) in source code',
]);

checkPage();

addSubHeader('11.2 Vulnerability Assessment');

addArrowDiagram('Identified Security Gaps:', [
  'CRITICAL:',
  '  - Hardcoded Gemini API Key: AIzaSyB2EUia6G7zimHHMrcdFwDpQwqVODxEPb0',
  '    Locations: lib/image-generator.ts, lib/product-description-generator.ts,',
  '    app/api/generate-image/route.ts',
  '    Impact: Anyone with source can use this key for Gemini API calls',
  '',
  'HIGH:',
  '  - No CSRF protection on any form submission',
  '  - API routes do not verify authentication',
  '  - No input sanitization on product creation/editing',
  '  - Hardcoded Supabase anon key (though this is standard for Supabase)',
  '',
  'MEDIUM:',
  '  - Hardcoded phone numbers (4 executive contacts) in chat/route.ts and chatbot.tsx',
  '  - Hardcoded UPI ID in upi-payment/page.tsx',
  '  - Mock DB volatility (data loss on cold starts)',
  '  - No rate limiting on API routes',
  '  - Duplicate auth routes with inconsistent protection',
  '',
  'LOW:',
  '  - Client-side only route protection',
  '  - No HTTPS redirect enforcement (Vercel handles this)',
  '  - Commented-out code blocks in settings',
]);

addSubHeader('11.3 Security Recommendations');
addBullet('Move all API keys to environment variables with no hardcoded fallbacks');
addBullet('Remove PII from source code; load phone numbers from environment or database');
addBullet('Add middleware.ts for server-side route protection');
addBullet('Implement CSRF tokens for all state-changing requests');
addBullet('Add input sanitization and validation to all API route handlers');
addBullet('Implement rate limiting on API routes (especially /api/chat and /api/auth)');
addBullet('Add authenticated user verification in API routes via Supabase session tokens');

doc.addPage();

// ============================================================
// 12. BUILD & DEPLOYMENT ARCHITECTURE
// ============================================================
addHeader('12. Build & Deployment Architecture');
addSeparator();

addBody('The project has a dual build pipeline: standard Vercel deployment for the web app, and a static export + Gradle pipeline for the Android wrapper.');

addSubHeader('12.1 Build Pipeline');

addArrowDiagram('Build Architecture:', [
  '[Development]           [Production Web]         [Android APK]',
  'npm run dev             npm run build            npm run mobile:build',
  'next dev --turbo        next build               MOBILE_BUILD=true next build',
  'Hot Module Reload       Lambda bundling          Static export to out/',
  'Localhost:3000          .next/ output             Copy to android/',
  '                        Vercel deployment        gradlew assembleDebug',
  '                            |                         |',
  '                            v                         v',
  '                      camp-trade.vercel.app     app-debug.apk',
  '                      Edge + Serverless         Side-loadable APK',
  '',
  '[Vercel Deployment (Auto)]',
  '  Connected to Git repository (auto-sync from v0.dev)',
  '  Framework preset: Next.js',
  '  Build command: next build (default)',
  '  Output: Static files (CDN) + Lambda functions (API routes)',
]);

checkPage();

addSubHeader('12.2 Build Configuration Architecture');

addArrowDiagram('Configuration Files:', [
  'next.config.mjs (PRIMARY)',
  '  |-- Conditional logic:',
  '  |     if (process.env.MOBILE_BUILD) -> { output: "export", trailingSlash: true }',
  '  |     else -> default Next.js config (no output export)',
  '  |-- images: { unoptimized: true } (always - for static compatibility)',
  '  |-- eslint: { ignoreDuringBuilds: true }',
  '  |-- typescript: { ignoreBuildErrors: true }',
  '  v',
  'next.config.mobile.mjs (MOBILE OVERRIDE)',
  '  |-- Extends base config',
  '  |-- Mobile-specific settings for Capacitor',
  '  v',
  'tsconfig.json',
  '  |-- path alias: @/* -> src/* (but no src/ directory exists)',
  '  |-- jsx: preserve',
  '  |-- module: ESNext, target: ES2017',
  '  v',
  'package.json (SCRIPTS)',
  '  |-- dev: next dev --turbo',
  '  |-- build: next build',
  '  |-- mobile:build: PowerShell script -> next build + Gradle',
  '  |-- android:build: gradlew assembleDebug',
  '  |-- android:lint: gradlew lintDebug',
]);

addSubHeader('12.3 Dependency Architecture');

addArrowDiagram('Dependency Categories (package.json):', [
  'Core: next@16.2.6, react@19.2.6, react-dom@19.2.6, typescript@5.x',
  'UI: tailwindcss@4.1.9, framer-motion, lucide-react, recharts, next-themes',
  'Components: @radix-ui/* (dropdown, dialog, slot, etc.)',
  'Backend: @supabase/supabase-js, @supabase/ssr',
  'AI: @mistralai/mistral-sdk, @google/generative-ai',
  'Forms: react-hook-form, @hookform/resolvers, zod',
  'Data: swr, zustand',
  'Utilities: date-fns, clsx, tailwind-merge, class-variance-authority',
  'Dev: eslint, @eslint/eslintrc, postcss',
  'Android: @capacitor/core, @capacitor/network, @capacitor/splash-screen',
]);

doc.addPage();

// ============================================================
// 13. CROSS-CUTTING CONCERNS
// ============================================================
addHeader('13. Cross-Cutting Concerns');
addSeparator();

addSubHeader('13.1 Error Handling Architecture');
addArrowDiagram('Error Handling Patterns:', [
  '[UI Layer]',
  '  |-- try/catch in event handlers with toast notifications',
  '  |-- SWR error states (loading, error, data)',
  '  |-- Fallback UI (empty states, error messages)',
  '  |',
  '[API Route Layer]',
  '  |-- try/catch wrapping all handlers',
  '  |-- Returns { error: string } with 500 status',
  '  |-- Logs errors to console (no structured logging)',
  '  |',
  '[Data Layer]',
  '  |-- Fallback chains (Django -> Supabase -> Mock)',
  '  |-- Empty arrays for no-data states (not null)',
  '  |-- Graceful degradation (chatbot offers executive contacts on API failure)',
]);

addSubHeader('13.2 Theming Architecture');

addArrowDiagram('Theme System:', [
  '[CSS Custom Properties]',
  '  Defined in app/globals.css using oklch color space:',
  '  :root {',
  '    --background: oklch(1 0 0);  /* white */',
  '    --foreground: oklch(0.145 0 0);  /* near-black */',
  '    --primary: oklch(0.546 0.245 262.881);  /* blue */',
  '    ...',
  '  }',
  '  .dark {',
  '    --background: oklch(0.145 0 0);',
  '    --foreground: oklch(0.985 0 0);',
  '    ...',
  '  }',
  '  |',
  '[next-themes]',
  '  <ThemeProvider attribute="class" defaultTheme="system">',
  '  Toggles .dark class on <html> element',
  '  |',
  '[Tailwind CSS 4]',
  '  Uses @theme directive with CSS variables',
  '  Dark mode via class strategy (not media query)',
  '  |',
  '[Consumption]',
  '  Components use Tailwind classes: bg-background, text-foreground',
  '  shadcn/ui components reference CSS variables via Tailwind',
  '  Duplicate: styles/globals.css is a copy of app/globals.css',
]);

checkPage();

addSubHeader('13.3 Data Persistence Strategy');
addArrowDiagram('What Persists vs. What Does Not:', [
  '[Persists across sessions]',
  '  |-- Shopping cart (Zustand + localStorage: campustrade-cart)',
  '  |-- Settings profile (localStorage: camptrade-profile)',
  '  |-- Session cookie (Supabase auth session)',
  '  |-- Theme preference (next-themes via localStorage)',
  '  |',
  '[Lost on refresh]',
  '  |-- Chat history (Chatbot component local state)',
  '  |-- Search filters (Browse page local state)',
  '  |-- Toast notifications (ephemeral)',
  '  |',
  '[Lost on server cold start]',
  '  |-- Mock DB products, orders, todos (in-memory)',
  '  |-- Any data stored via MockDB class',
]);

addSubHeader('13.4 Performance Architecture');
addBody('Several architectural decisions impact performance:');
addBullet('CSR-heavy: All pages use "use client", meaning no server-side HTML streaming for most content. First paint depends on JS bundle download and hydration.');
addBullet('SWR caching: Product listings are cached with SWR, reducing redundant API calls. Stale-while-revalidate strategy means UI shows cached data while re-fetching.');
addBullet('Zustand persistence: Cart reads from localStorage synchronously on mount - no loading state for cart data.');
addBullet('Framer Motion: Animations may cause layout thrashing on lower-end devices (especially the particle background).');
addBullet('Static export: MOBILE_BUILD removes all server dependencies, making the app fully static for Capacitor distribution.');
addBullet('No image optimization: next.config.mjs sets images.unoptimized: true, and many images are large, unoptimized JPEGs from /public.');

checkPage();

addSubHeader('13.5 Testing & Quality Architecture');
addBody('The project has no test infrastructure:');
addBullet('No unit tests (Jest, Vitest, or similar)');
addBullet('No integration tests');
addBullet('No E2E tests (Playwright, Cypress)');
addBullet('No test scripts in package.json');
addBullet('ESLint is configured (next/core-web-vitals) but lint ignores during build');
addBullet('TypeScript errors are ignored during build (tsconfig has noUnusedLocals: false, and next.config ignores TS errors)');
addBody('This means build success does not guarantee code quality. The absence of testing means regressions are only caught through manual testing.', 9, GRAY);

// ============================================================
// FINAL PAGE
// ============================================================
doc.addPage();
doc.rect(0, 0, 595.28, 841.89).fill('#0F172A');

doc.y = 280;
doc.font('Helvetica-Bold').fontSize(32).fillColor('#FFFFFF').text('End of Report', { align: 'center' });
doc.moveDown(1);
doc.strokeColor('#334155').lineWidth(1).moveTo(150, doc.y).lineTo(445, doc.y).stroke();
doc.moveDown(2);
doc.font('Helvetica').fontSize(11).fillColor('#94A3B8').text('CampTrade - Architecture Analysis', { align: 'center' });
doc.moveDown(0.3);
doc.text('System Architecture, Data Flow, Component Hierarchy, Routing,', { align: 'center' });
doc.moveDown(0.3);
doc.text('State Management, Backend Integration, Security, Deployment', { align: 'center' });
doc.moveDown(0.5);
doc.text('13 architecture domains analyzed across 150+ source files', { align: 'center' });
doc.moveDown(0.5);
doc.text('Built with Next.js 16, React 19, TypeScript, Tailwind CSS 4, Supabase, Capacitor', { align: 'center' });

doc.end();

stream.on('finish', () => {
  console.log(`Architecture PDF report generated: ${outputPath}`);
});
