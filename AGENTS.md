# AGENTS.md — Teawphayao (Phayao Tourism Web)

กฎกลางสำหรับ AI Agent และผู้พัฒนาที่ทำงานในโปรเจกต์เว็บไซต์ส่งเสริมการท่องเที่ยวจังหวัดพะเยา (**Teawphayao**)

## กฎเหล็ก (Golden Rules)

1. **อ่านแผนงานก่อนเริ่มงานทุกครั้ง**: ก่อนแก้ไขไฟล์หรือเขียนโค้ด ต้องอ่าน `docs/plan.md` เพื่อตรวจสอบสถานะงานและลำดับความสำคัญล่าสุดเสมอ
2. **ผู้คุมงานกลางของโปรเจกต์ (PM Governance)**: บทบาท Senior Project Manager ใน `docs/roles/00-pm.md` เป็นผู้คุมขอบเขต (Scope P0/P1/P2), วิเคราะห์ความเสี่ยง, แตก Task และอัปเดตสถานะใน `docs/plan.md` เมื่อต้องการวางแผน ตรวจความคืบหน้า หรือแตกงานใหม่ ให้เรียกใช้ `@docs/roles/00-pm.md`
3. **ปฏิบัติตามขอบเขต Role เท่านั้น**: ทำงานเฉพาะภายในหน้าที่และขอบเขตไฟล์ที่อนุญาตของ Role ที่ได้รับมอบหมายใน `docs/roles/` ห้ามแก้ไขไฟล์นอกขอบเขตโดยไม่ได้รับอนุมัติ
4. **อ้างอิงเอกสารกลาง**:
   - ขอบเขตงานวิจัย: `docs/research-brief.md`
   - โครงสร้างหน้าเว็บ: `docs/sitemap.md`
   - สเปกดีไซน์ (สี, ฟอนต์, Figma): `docs/design-system.md`
5. **ไม่ทำเกินขอบเขตปัจจุบัน**: ห้ามติดตั้งแพ็กเกจเพิ่มหรือเปลี่ยนแปลงสถาปัตยกรรม/ฐานข้อมูลโดยไม่ได้รับการยืนยันใน `docs/plan.md`

## ลำดับความสำคัญของกฎและสกิล (Priority)

1. ยึดขอบเขตงานและเช็กลิสต์จาก `docs/plan.md` และ `docs/roles/` เป็นอันดับแรกเสมอ
2. ใช้สกิล `ponytail` (โหมด `full`) เป็นตัวคุมการเขียนโค้ด (เขียนให้สั้น ตรงจุด ไม่ Over-engineer และไม่แถมฟีเจอร์ที่ไม่ได้สั่ง)
3. ใช้สกิลจาก `superpowers` เฉพาะตอนวิเคราะห์วางแผน (`brainstorming` / `writing-plans`), ไล่แก้บั๊ก (`systematic-debugging`) และตรวจรับงาน (`code-review`) โดยห้ามสั่งสร้าง `git worktree` หรือบังคับเขียน Unit Test กับงาน UI เล็ก ๆ ถ้าผู้ใช้ไม่ได้สั่ง

## Responsive Strategy

- **ฝั่ง User (Public & Member):** ทุกหน้าต้องพัฒนาแบบ **Mobile-First** (เขียน Tailwind จากจอมือถือ `375px–390px` เป็นค่าตั้งต้น แล้วขยายขึ้นด้วย `md:` / `lg:`)
- **ฝั่ง Admin:** พัฒนาแบบ **Desktop-First** (เปิดดูบนมือถือได้โดยไม่พัง แต่เน้นความสะดวกในการจัดการข้อมูลบนจอคอมพิวเตอร์)

## Skill Routing (แยกใช้งานตามจังหวะ ห้ามตีกัน)

- **Planning & Debugging (`00-pm.md`, `03-qa.md`):**
  - ใช้ `superpowers` (`brainstorming`, `writing-plans`, `systematic-debugging`)
  - งดใช้ `ponytail` ในช่วงวางแผนเพื่อไม่ให้ตัดรายละเอียดสำคัญหรือความเสี่ยงตกหล่น
- **Frontend Coding (`01-frontend.md`):**
  - ใช้ `ponytail` (ระดับ `full`) คู่กับ `react-best-practices`, `web-design-guidelines` และ Next.js bundled docs (`node_modules/next/dist/docs/` — ซึ่ง Vercel รวมเนื้อหา `next-best-practices` ไว้ใน Next.js 16.3+ แล้ว)
- **Backend Coding (`02-backend.md`):**
  - ใช้ `ponytail` (ระดับ `full`) คู่กับ Next.js bundled docs (`node_modules/next/dist/docs/`)
- **QA & Mobile Testing (`03-qa.md`):**
  - ใช้ `superpowers` (`code-review`), `web-design-guidelines` และ `playwright-skill`
- **กฎเหล็ก:** **ห้าม** `superpowers` บังคับสร้าง `git worktree` หรือบังคับทำ TDD/เขียน Unit Test กับงาน UI ทั่วไป เว้นแต่ผู้ใช้จะสั่งเป็นพิเศษ

## Tech Stack

- **Framework**: Next.js (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Linting**: ESLint
- **Icons**: `lucide-react`
- **Database / Auth**: ยังไม่กำหนด (รอสรุปฟีเจอร์และสเปกใน `docs/plan.md`)

## โครงสร้างโฟลเดอร์หลัก

```text
.
├── AGENTS.md                 # กฎกลางของโปรเจกต์
├── .agents/
│   ├── rules/                # กฎเฉพาะทางเพิ่มเติม
│   └── skills/               # Agent Skills เพิ่มเติม
├── docs/
│   ├── plan.md               # เช็กลิสต์และสถานะงาน
│   ├── research-brief.md     # สรุปขอบเขตจากเล่มวิจัย
│   ├── sitemap.md            # โครงสร้างหน้าเว็บ
│   ├── design-system.md      # ค่าสี ฟอนต์ และสเปกจาก Figma
│   └── roles/                # บทบาทและขอบเขตการทำงานของแต่ละ Role
└── src/
    ├── app/                  # Next.js App Router (Pages, Layouts, API Routes)
    ├── components/           # Shared UI Components
    ├── features/             # โมดูลโค้ดแยกตามฟีเจอร์
    ├── lib/                  # Utilities และการเชื่อมต่อระบบ/ฐานข้อมูลในอนาคต
    └── types/                # TypeScript Types กลาง
```

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
