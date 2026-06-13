# สวนคำศัพท์ Spelling

เว็บแอปฝึกสะกดคำภาษาอังกฤษสำหรับนักเรียนชั้นประถมศึกษาปีที่ 3 ออกแบบให้เด็กเรียนจากการดูคำ ฟังเสียง เข้าใจความหมาย และฝึกจนสามารถฟังแล้วสะกดได้ด้วยตัวเอง

## ความสามารถหลัก

- คำศัพท์ 90 คำ แบ่งเป็น 9 Chapters
- หน้าสอนคำศัพท์พร้อมคำแปลไทย การแบ่งพยางค์ และประโยคตัวอย่าง
- เสียงอ่านภาษาอังกฤษด้วย Web Speech API ทั้งความเร็วปกติและแบบช้า
- เกมต่อคำ เติมตัวอักษร และฟังแล้วเขียน
- ข้อสอบจำลองราย Chapter, ทุก Chapter หรือเฉพาะคำที่ต้องฝึกเพิ่ม
- ภารกิจประจำวัน 10 คำ
- ระบบคำที่ต้องฝึกเพิ่มและแดชบอร์ดสำหรับผู้ปกครอง
- บันทึกความคืบหน้าใน `localStorage` โดยไม่ใช้ backend
- รองรับมือถือ แท็บเล็ต และคอมพิวเตอร์

## เทคโนโลยี

- Vite
- Preact
- TypeScript
- CSS

## เริ่มใช้งานในเครื่อง

ต้องติดตั้ง Node.js เวอร์ชัน 20.19 ขึ้นไป

```bash
npm install
npm run dev
```

เปิด URL ที่ Vite แสดงใน Terminal โดยปกติคือ `http://localhost:5173`

## ตรวจสอบและ Build

```bash
npm run typecheck
npm run build
npm run preview
```

ไฟล์ production จะอยู่ในโฟลเดอร์ `dist`

## นำขึ้น GitHub

โปรเจกต์มี `.gitignore` พร้อมใช้งานแล้ว

```bash
git add .
git commit -m "Build Grade 3 spelling garden app"
git branch -M main
git remote add origin https://github.com/USERNAME/REPOSITORY.git
git push -u origin main
```

## Deploy ด้วย Vercel

### ผ่านหน้าเว็บไซต์

1. Push โปรเจกต์ขึ้น GitHub
2. เข้า [Vercel](https://vercel.com) แล้วเลือก **Add New Project**
3. Import GitHub repository นี้
4. Vercel จะตรวจพบ Vite โดยอัตโนมัติ
5. ตรวจว่า Build Command เป็น `npm run build` และ Output Directory เป็น `dist`
6. กด **Deploy**

### ผ่าน Vercel CLI

```bash
npm install -g vercel
vercel
```

โปรเจกต์ไม่ต้องใช้ environment variables และมี `vercel.json` กำหนดค่า build ไว้แล้ว

## การเก็บข้อมูล

ข้อมูลการฝึกถูกเก็บใน browser ของอุปกรณ์แต่ละเครื่องด้วย `localStorage` หากล้างข้อมูลเว็บไซต์หรือเปลี่ยนอุปกรณ์ ความคืบหน้าจะไม่ถูกย้ายตามไปด้วย

## หมายเหตุเรื่องเสียง

เสียงอ่านใช้ Web Speech API และเสียงภาษาอังกฤษที่มีอยู่ใน browser/ระบบปฏิบัติการ คุณภาพเสียงจึงอาจต่างกันในแต่ละอุปกรณ์ แนะนำ Chrome, Edge หรือ Safari เวอร์ชันปัจจุบัน
