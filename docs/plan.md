# แผนการดำเนินงาน (Project Plan) — Teawphayao

> ไฟล์นี้ใช้สำหรับติดตามเช็กลิสต์ สถานะงาน ลำดับความสำคัญ (`P0`/`P1`/`P2`) และประเด็นรอตัดสินใจของโปรเจกต์
> **กฎเหล็ก**: Agent และผู้พัฒนาทุกคนต้องอ่านไฟล์นี้ก่อนเริ่มงานทุกครั้ง | อัปเดตสถานะโดย `@docs/roles/00-pm.md`

## สถานะปัจจุบัน (Current Phase)

- **เฟสปัจจุบัน**: Phase 1 — Planning, Research Spec & Figma Handoff
- **ระดับโฟกัส**: เตรียมความพร้อมก่อนเริ่มพัฒนา **P0 (Must-Have — 6 ภารกิจวิจัย)**
- **สถานะ**: โครงสร้างโปรเจกต์, Role ทั้ง 4, Agent Skills, Mobile Config, `docs/research-brief.md` และ `docs/sitemap.md` พร้อมแล้ว — **รอสเปกจากทีม Figma (`docs/design-system.md`) และข้อมูลตั้งต้น 11 สถานที่ให้ครบฟิลด์** ก่อนเริ่มเขียน UI จริงใน Phase 2

---

## หลักการพัฒนากลาง (Development Principles)

- **Workflow กับทีมออกแบบ (Figma-Driven):** งานออกแบบ UX/UI, Visual Identity, Character, Graphic Map และ Digital Stamp จัดทำโดยทีม **Figma Designer** ทั้งหมด แล้วส่งต่อให้ทีม Dev ผ่าน `docs/design-system.md` และภาพแคป/ลิงก์ Figma *(AI ไม่ทำหน้าที่ออกแบบ UX/UI เอง)*
- **Responsive Strategy:**
  - **ฝั่ง User (`/` ถึง `/survey`):** พัฒนาแบบ **Mobile-First** (เริ่มจาก `375px–390px` -> `md:`/`lg:`, Touch Target >= `44x44px`, `min-h-dvh`, Safe Area, ไม่มี `overflow-x`)
  - **ฝั่ง Admin (`/admin/*`):** พัฒนาแบบ **Desktop-First** (เน้นจัดการข้อมูลสะดวกบนจอคอม และเปิดดูบนมือถือได้โดยไม่พัง)
- **North Star:** กลุ่มตัวอย่าง **30 คน** ต้องทำ **6 ภารกิจวิจัย** ได้ลื่นไหลบนมือถือ เพื่อให้คะแนน **SUS** และความพึงพอใจอยู่ในเกณฑ์ดี

---

## เช็กลิสต์หลักตามเฟส (Roadmap Checklist)

### Phase 0: วางโครงสร้างโปรเจกต์ (Bootstrap & Governance) — เสร็จสมบูรณ์
- [x] สร้างโปรเจกต์ Next.js (App Router, TypeScript, Tailwind CSS, ESLint, `src/`) ชื่อแพ็กเกจ `teawphayao`
- [x] ติดตั้ง `lucide-react`
- [x] สร้าง `AGENTS.md`, `.agents/`, `docs/`, `docs/roles/` และโฟลเดอร์ย่อยใน `src/`
- [x] ติดตั้งไฟล์บทบาทครบทั้ง 4 Role (`00-pm.md`, `01-frontend.md`, `02-backend.md`, `03-qa.md`) และติดตั้งสกิล (`ponytail`, `superpowers`, `react-best-practices`, `web-design-guidelines`, `playwright-skill`) พร้อมกำหนด Responsive Strategy & Skill Routing ใน `AGENTS.md`
- [x] ตั้งค่าพื้นฐาน Mobile (`viewport` ใน `src/app/layout.tsx` และ `src/app/manifest.ts`)
- [x] ทดสอบ `npm run lint` และ `npm run build` ผ่านเรียบร้อย

### Phase 1: สรุปขอบเขต, ข้อมูลตั้งต้น และรับส่งงานจากทีม Figma (Spec & Handoff)
- [x] สรุปวัตถุประสงค์ ขอบเขต 6 ภารกิจวิจัย และเกณฑ์ประเมินจากเล่มวิจัยใน `docs/research-brief.md`
- [x] กำหนดโครงสร้างหน้าเว็บและลำดับความสำคัญ `P0`/`P1`/`P2` ใน `docs/sitemap.md`
- [x] ตรวจความสอดคล้องของไฟล์ใน `docs/roles/` ทั้ง 4 ตัวให้ตรงกับ `AGENTS.md`
- [ ] **Figma Handoff (`P0`):** รับลิงก์/ภาพแคปหน้าจอจากทีม Figma และบันทึกค่าสี ฟอนต์ ระยะห่าง และ Core Components ลงใน `docs/design-system.md`
- [ ] **Content & Data Contract (`P0`):** เตรียมสเปกข้อมูลตั้งต้นสำหรับ 11 สถานที่ + โครง 9 อำเภอ (พิกัด, วิธีเดินทาง, เวลาเปิด-ปิด, รูปภาพ, ชื่อลาย Stamp, ทริปแนะนำ) เพื่อสร้าง TypeScript Types (`src/types/`) และ Mock Data (`src/data/`)
- [ ] สรุปประเด็น Open Decisions ที่จำเป็นต่อ P0/P1 (ขอบเขต 9 อำเภอ vs อ.เมืองในเล่ม, แนวทางทำ Graphic Map, รูปแบบแบบประเมินความพึงพอใจ)

### Phase 2: พัฒนา Frontend Prototype — P0 Core (Mock Data ก่อนเชื่อม DB)
> *ผู้รับผิดชอบหลัก: `@docs/roles/01-frontend.md` | ตรวจรับโดย: `@docs/roles/03-qa.md`*
- [ ] **Foundation (`P0`):** ตั้งค่า Design Tokens (`globals.css`, ฟอนต์ภาษาไทย), TypeScript Types (`src/types/`), Mock Data (`src/data/`), และ Mobile Navigation (Bottom Nav / Drawer) + Desktop Header
- [ ] **หน้าแรก (`/`) (`P0`):** Hero + Character + คำขวัญ/อัตลักษณ์ + ทางเข้าด่วน 4 ฟีเจอร์หลัก + ไฮไลต์ที่เที่ยว/ทริปแนะนำ
- [ ] **สำรวจ & ค้นหา/กรอง (`/explore`, `/explore/recommended`) (`P0` — ภารกิจที่ 1):** ค้นหาด้วยคำค้น, กรองตามหมวดหมู่/อำเภอ, ที่เที่ยวแนะนำ และทริปแนะนำ (กดคัดลอกเพิ่มลงทริปของฉันได้)
- [ ] **แผนที่ 9 อำเภอ (`/map`, `/map/[district]`) (`P0` — ภารกิจที่ 2):** Graphic/Interactive Map จังหวัดพะเยา (ใช้ Bottom Sheet บนมือถือแทน Sidebar) + หน้าอำเภอทั้ง 9 อำเภอ (ลงละเอียด อ.เมืองพะเยา + จุดไฮไลต์อีก 8 อำเภอ)
- [ ] **รายละเอียดสถานที่ (`/places/[slug]`) (`P0` — ภารกิจที่ 3 & 4):** คำอธิบาย, รูปภาพ, เวลาเปิด-ปิด, ข้อมูลการเดินทาง และลิงก์เปิดนำทาง Google Maps
- [ ] **วางแผนทริป (`/trips/new`, `/trips`, `/trips/[id]`) (`P0` — ภารกิจที่ 5):** Trip Builder 3 ขั้น (ขั้น 1 เลือกความสนใจ/วัน/อำเภอ -> ขั้น 2 เลือก/จัดลำดับด้วยปุ่มขึ้น-ลงและเพิ่ม-ลบที่กดง่ายด้วยนิ้วโป้ง + Rule-based auto-suggest -> ขั้น 3 สรุป/บันทึก/นำทาง) + หน้าทริปของฉันและการแก้ไขทริป
- [ ] **สะสมแสตมป์ & บัญชีผู้ใช้ (`/stamps`, `/login`, `/register`, `/profile`) (`P0` — ภารกิจที่ 6):** เช็กอินด้วยพิกัด GPS จริง (พร้อมแจ้งเตือนเมื่อไม่ได้เปิดผ่าน HTTPS หรือปฏิเสธสิทธิ์) + **ปุ่ม Demo Check-in Mode** + สมุดแสตมป์/Badge + หน้าเข้าสู่ระบบ/สมัครสมาชิก/โปรไฟล์
- [ ] **Admin Panel P0 — Desktop-First (`/admin`, `/admin/places`, `/admin/stamps`) (`P0`):** Dashboard สรุปสถิติรวม, จัดการสถานที่ท่องเที่ยว (CRUD), จัดการลาย Stamp/พิกัด/รัศมี GPS

### Phase 3: พัฒนา Backend, Auth & Database Integration — P0
> *ผู้รับผิดชอบหลัก: `@docs/roles/02-backend.md` | เริ่มทำเมื่อโครงสร้างข้อมูลและ UI P0 นิ่งแล้ว*
- [ ] สรุปการเลือก Database, ORM และระบบ Authentication (บันทึกการตัดสินใจลงในไฟล์นี้ก่อนติดตั้งแพ็กเกจ)
- [ ] ออกแบบ Database Schema หลัก (`Users`, `Districts`, `Places`, `Trips`, `Stamps`) ที่เผื่อขยาย P1/P2 ได้โดยไม่ผูกมัด
- [ ] สร้าง Seed Data ตั้งต้น (9 อำเภอ, 11+ สถานที่, ลาย Stamp, ทริปแนะนำ และบัญชีทดสอบ `USER` / `ADMIN`)
- [ ] พัฒนา API Routes / Server Actions (Auth แยกสิทธิ์ `USER`/`ADMIN`, Places, Trips, Stamp Check-in GPS & Demo Mode, Admin CRUD) พร้อม Input Validation
- [ ] เชื่อม Frontend จาก Mock Data (`src/data/`) เข้ากับ API/Database จริง

### Phase 4: P1 Polish, Mobile QA & Research Readiness (ก่อนทดสอบกลุ่มตัวอย่าง 30 คน)
> *ผู้รับผิดชอบหลัก: `@docs/roles/01-frontend.md`, `@docs/roles/02-backend.md` และตรวจรับโดย `@docs/roles/03-qa.md`*
- **ฟีเจอร์ P1 (Should-Have):**
  - [ ] **หน้าระบบ (`P1`):** 404 (`not-found.tsx`), Auth Guard / Redirect Prompt, และ Offline Banner / Fallback State
  - [ ] **เกี่ยวกับโครงการ & แบบประเมิน (`/about`, `/survey`) (`P1`):** เกี่ยวกับโครงการ, แหล่งที่มาข้อมูล/ผู้จัดทำ, ติดต่อ/แจ้งข้อมูลผิด, นโยบายความเป็นส่วนตัว และหน้าแบบประเมินความพึงพอใจสำหรับกลุ่มตัวอย่าง 30 คน
  - [ ] **เสริมรายละเอียดสถานที่ & แชร์ทริป (`P1`):** เพิ่มช่วงเวลาเหมาะสม/ข้อควรระวังใน `/places/[slug]` และหน้าทริปที่แชร์ `/trips/share/[code]`
  - [ ] **รายงานสถิติเชิงลึก (`/admin/reports`) (`P1`):** สถิติสถานที่ยอดนิยม, ยอดสะสมแสตมป์ และ Export ข้อมูลประกอบงานวิจัย
- **QA & Pre-Field Research Verification:**
  - [ ] ทดสอบ `npm run lint`, `npm run build` และตรวจ Mobile QA ด้วย `playwright-skill` ที่ขนาดจอ `375px` และ `390px` ครบทั้ง 6 ภารกิจวิจัย (ไม่มี `overflow-x`, ปุ่มไม่ทับกัน, Touch Target >= `44x44px`)
  - [ ] ทดสอบเปิดจริงบนมือถือ **iOS** และ **Android** ผ่าน **HTTPS** (Preview URL) โดยเฉพาะการขอพิกัด GPS และ Demo Check-in Mode
  - [ ] ปิดบั๊ก Critical / Major ทั้งหมด และเช็กความพร้อมด้าน SUS ก่อนเริ่มเก็บข้อมูลจริง

---

## Backlog — P2 (Nice-to-Have / ทำเพิ่มเมื่อ P0–P1 เสร็จและเวลาเหลือ)

- [ ] **AI จัดทริปด้วย LLM API จริง** *(อัปเกรดจาก Rule-based ใน P0)*
- [ ] **คำนวณงบประมาณทริป (Budget Estimator)** *(รอเคาะตำแหน่ง: ขั้นที่ 3 หรือแท็บใน My Trip)*
- [ ] **ปฏิทินเทศกาล (`/festivals`, `/festivals/[slug]`)** *(เน้น List View บนมือถือ + มุมมองปฏิทินรายเดือน)*
- [ ] **ระบบรีวิวและคะแนน** *(ใน `/places/[slug]`, แท็บ "รีวิวของฉัน" ใน `/profile`, และ `/admin/reviews`)*
- [ ] **ที่พักและร้านอาหารใกล้เคียง** *(ใน `/places/[slug]`)*
- [ ] **แลกรางวัลคูปอง OTOP** *(หน้าจำลองรับโค้ด/QR และจัดการคูปองใน `/admin/stamps`)*

---

## หมายเหตุและการตัดสินใจล่าสุด (Decision Log & Open Decisions)

- **Decision (Locked):** ยังไม่ติดตั้ง Database / ORM / Auth จนกว่าจะเข้าสู่ Phase 3 และสเปกข้อมูล P0 นิ่งแล้ว ช่วง Phase 2 ให้ใช้ Mock Data ใน `src/data/` เพื่อให้พัฒนาและทดสอบ UX/Mobile-First ได้เร็ว
- **Decision (Locked):** ใช้ Next.js bundled docs (`node_modules/next/dist/docs/`) แทน `next-best-practices` ตามแนวทางของ Next.js 16.3+ (โปรเจกต์ใช้ Next.js `16.5.1`)
- **Open Decision #1 (ขอบเขตพื้นที่ในเล่ม):** ยึดโครงแผนที่ 9 อำเภอ + ลงข้อมูลละเอียด อ.เมืองพะเยา + จุดไฮไลต์อีก 8 อำเภอ (อย่าลืมซิงก์ข้อความบทที่ 1 ของเล่มวิจัยให้ตรงกัน)
- **Open Decision #2 (รูปแบบ Graphic Map):** รอสรุปกับทีม Figma ว่าจะส่งออกเป็น Interactive SVG แยก 9 อำเภอ หรือภาพ Graphic Map + Hotspot พิกัด
- **Open Decision #3 (แบบประเมินความพึงพอใจ P1):** รอเลือกระหว่างทำฟอร์มเก็บลง DB เอง (`/survey`) หรือฝัง/ลิงก์ไป Google Forms
- **Open Decision #4 (คำนวณงบประมาณ P2):** รอเลือกว่าจะวางไว้ในขั้นที่ 3 ของ Trip Builder หรือเป็นแท็บย่อยใน My Trip
