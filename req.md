# Project Requirements Prompt for Codex

Create an educational web app project for Grade 3 students to practice English vocabulary spelling. The app must help children prepare for spelling dictation tests, where a teacher reads a word aloud and the student must write the correct spelling.

## Main Goal

Build a child-friendly self-practice web app that helps students move from:

1. Seeing the word
2. Hearing the pronunciation
3. Understanding the Thai meaning
4. Practicing the spelling
5. Listening to the word and typing the correct spelling without hints

The final learning goal is that a child can hear a word such as `aquarium` and correctly type or write `aquarium` without seeing the word.

## Important Language Requirement

The project requirements in this document are written in English, but the **app interface must be in Thai**.

All UI text, buttons, labels, feedback messages, page titles, instructions, and dashboard text must be written in simple, clear Thai that young children and parents can easily understand.

## Target Platform

Build this as a lightweight web app that can run in a browser and be deployed easily.

The project must be ready to:

- Run locally
- Push to GitHub
- Deploy to Vercel

## Recommended Tech Stack

Use the lightest and easiest framework to install and deploy.

Preferred stack:

- Vite
- Preact + TypeScript

Acceptable alternative:

- Vite
- React + TypeScript

Do not use a backend.
Do not use a database.
Use `localStorage` for progress tracking.

The app should support these basic commands:

```bash
npm install
npm run dev
npm run build
```

## Deployment Requirements

The project must include:

- A clean project structure
- A `README.md`
- Instructions for running locally
- Instructions for building the app
- Instructions for deploying to Vercel
- A structure suitable for pushing to GitHub

## Visual Design Theme

Use a colorful garden-themed style inspired by the cheerful color mood of Plants vs Zombies, but do **not** copy any copyrighted characters, logos, images, sounds, or assets.

Create an original theme using:

- Plants
- Leaves
- Grass
- Soil
- Wooden signs
- Stars
- Coins
- Cute friendly zombie-like mascots, but original and not directly resembling Plants vs Zombies characters

The theme should feel:

- Fun
- Bright
- Friendly
- Safe for children
- Playful but not distracting

Suggested color direction:

- Fresh green
- Dark green
- Yellow
- Orange
- Brown soil
- Light blue sky
- Warm cream backgrounds

Use lightweight CSS animations, such as:

- Bouncing stars
- Floating leaves
- Button press effects
- Card hover effects

Avoid heavy animation libraries unless absolutely necessary.

## Responsive Design

The app must work well on:

- Mobile phones
- Tablets
- Desktop browsers

Mobile and tablet are the most important.

UI requirements:

- Large buttons
- Large readable text
- Touch-friendly spacing
- Clear layout
- Simple navigation
- No tiny controls
- Works in both portrait and landscape where possible

## Accessibility and Usability

The app should be usable by young children.

Requirements:

- Thai interface must be easy to read
- Buttons should include helpful icons or emoji where appropriate
- Use friendly feedback instead of harsh error messages
- Avoid making the child feel bad when they make a spelling mistake
- Support keyboard input
- Support touch interaction
- Use high contrast for important text
- Avoid cluttered screens

Example Thai encouragement messages:

- `เก่งมาก!`
- `ใกล้แล้ว ลองอีกครั้งนะ`
- `หนูจำคำนี้ได้ดีขึ้นแล้ว`
- `พร้อมสอบแล้ว!`
- `ยังไม่ถูก ลองฟังอีกครั้งนะ`

Avoid harsh wording like:

- `ผิด`
- `ทำผิดแล้ว`
- `แย่มาก`

Use softer wording such as:

- `ยังไม่ถูก`
- `ลองอีกครั้งนะ`
- `เกือบถูกแล้ว`

## Vocabulary Data Requirements

Create a separate vocabulary data file, for example:

```text
src/data/words.ts
```

Each word item should include:

- Chapter number
- English word
- Thai translation
- Word chunks or syllable chunks
- Simple English example sentence
- Thai meaning of the example sentence

Define TypeScript types for vocabulary items.

Suggested type fields:

- `id`
- `chapter`
- `word`
- `thaiMeaning`
- `chunks`
- `exampleSentence`
- `exampleThaiMeaning`

## Vocabulary List

Use all 90 words below.

### Chapter 1

1. `aquarium` = พิพิธภัณฑ์สัตว์น้ำ / ตู้ปลา
2. `entrance` = ทางเข้า
3. `ticket` = ตั๋ว
4. `picnic` = ปิกนิก
5. `museum` = พิพิธภัณฑ์
6. `playground` = สนามเด็กเล่น
7. `zoo` = สวนสัตว์
8. `uniform` = เครื่องแบบ
9. `office` = สำนักงาน / ห้องทำงาน
10. `show` = การแสดง

### Chapter 2

1. `bread` = ขนมปัง
2. `turkey` = ไก่งวง
3. `pepper` = พริกไทย / พริก
4. `cucumber` = แตงกวา
5. `olives` = มะกอก
6. `tomato` = มะเขือเทศ
7. `mayonnaise` = มายองเนส
8. `egg` = ไข่
9. `onion` = หัวหอม
10. `mustard` = มัสตาร์ด

### Chapter 3

1. `happy` = มีความสุข
2. `angry` = โกรธ
3. `sad` = เศร้า
4. `excited` = ตื่นเต้น
5. `worried` = กังวล
6. `surprised` = ประหลาดใจ
7. `scared` = กลัว
8. `tired` = เหนื่อย
9. `actor` = นักแสดงชาย / นักแสดง
10. `singer` = นักร้อง

### Chapter 4

1. `dishwasher` = เครื่องล้างจาน
2. `broom` = ไม้กวาด
3. `lamp` = โคมไฟ
4. `kettle` = กาต้มน้ำ
5. `microwave` = ไมโครเวฟ
6. `candle` = เทียน
7. `clean` = ทำความสะอาด / สะอาด
8. `dishes` = จานชาม
9. `quiet` = เงียบ
10. `washing` = การซัก / การล้าง

### Chapter 5

1. `pyramid` = พีระมิด
2. `papyrus` = กระดาษปาปิรัส
3. `paint` = สี / ระบายสี
4. `musician` = นักดนตรี
5. `tomb` = สุสาน
6. `treasure` = สมบัติ
7. `mummy` = มัมมี่
8. `pharaoh` = ฟาโรห์
9. `stall` = แผงขายของ
10. `market` = ตลาด

### Chapter 6

1. `ocean` = มหาสมุทร
2. `island` = เกาะ
3. `mountain` = ภูเขา
4. `lake` = ทะเลสาบ
5. `desert` = ทะเลทราย
6. `waterfall` = น้ำตก
7. `volcano` = ภูเขาไฟ
8. `icy` = เป็นน้ำแข็ง / เย็นจัด
9. `bright` = สว่าง
10. `foggy` = มีหมอก

### Chapter 7

1. `boxing` = ชกมวย
2. `rowing` = พายเรือ
3. `discus` = จานขว้าง
4. `weightlifting` = ยกน้ำหนัก
5. `high jump` = กระโดดสูง
6. `wrestling` = มวยปล้ำ
7. `diving` = ดำน้ำ / กระโดดน้ำ
8. `javelin` = พุ่งแหลน
9. `weekend` = วันหยุดสุดสัปดาห์
10. `champions` = แชมป์ / ผู้ชนะ

### Chapter 8

1. `push` = ผลัก
2. `collect` = เก็บรวบรวม
3. `move` = เคลื่อนที่ / ย้าย
4. `hit` = ตี / ชน
5. `fly` = บิน
6. `open` = เปิด
7. `muscle` = กล้ามเนื้อ
8. `bicycle` = รถจักรยาน
9. `spaceship` = ยานอวกาศ
10. `loudly` = อย่างเสียงดัง

### Chapter 9

1. `kayaking` = พายเรือคายัค
2. `towel` = ผ้าเช็ดตัว
3. `snorkeling` = ดำน้ำตื้น
4. `biking` = ขี่จักรยาน
5. `climbing` = ปีนเขา / ปีน
6. `barbecue` = บาร์บีคิว
7. `camping` = ตั้งแคมป์
8. `suitcase` = กระเป๋าเดินทาง
9. `sandals` = รองเท้าแตะ
10. `sunglasses` = แว่นกันแดด

## Required Pages

Create the following pages or views.

### 1. Home Page

Thai page title suggestion:

`สวนคำศัพท์ Spelling`

The Home Page should include:

- App title
- Short friendly Thai description
- Start practice button
- Daily mission button
- Mock test button
- Parent dashboard button

Suggested Thai button labels:

- `เริ่มฝึก`
- `ภารกิจวันนี้`
- `สอบจำลอง`
- `สรุปผลการฝึก`

### 2. Chapter Page

Thai page title:

`เลือก Chapter`

Requirements:

- Show Chapter 1 to Chapter 9
- Each chapter contains 10 words
- Show progress for each chapter, such as `6/10 คำ`
- Show stars or badges for completed chapters
- Allow the child to enter a chapter and practice its words

### 3. Learn Page

Thai page title:

`เรียนคำใหม่`

For each word, show:

- Large English word
- Thai translation
- Word chunks, for example `a / qua / ri / um`
- Audio button
- Slow audio button
- Simple English example sentence
- Thai translation of the example sentence
- Button to continue

Suggested Thai buttons:

- `ฟังเสียง`
- `ฟังช้า ๆ`
- `จำแล้ว ไปต่อ`

### 4. Practice Page

Thai page title:

`ฝึกสะกดคำ`

This page should include multiple practice modes:

- Build the Word
- Missing Letters
- Listen and Spell

Use Thai names for the modes:

- `ต่อคำให้ถูก`
- `เติมตัวที่หาย`
- `ฟังแล้วเขียน`

### 5. Test Page

Thai page title:

`สอบจำลอง`

Requirements:

- Simulate a real dictation test
- The app reads one word at a time
- The child types the spelling
- No image hints
- No word hints in the first attempt
- Randomize word order
- Show final score
- Show correct and incorrect words
- Provide a button to practice missed words

Suggested Thai labels:

- `เริ่มสอบ`
- `ฟังอีกครั้ง`
- `ส่งคำตอบ`
- `คะแนนของหนู`
- `ฝึกคำที่ยังไม่ถูกอีกครั้ง`

### 6. Tricky Words Page

Thai page title:

`คำที่ต้องฝึกเพิ่ม`

Requirements:

- Show words that the child often misspells
- Show mistake count
- Allow practicing only these words
- If a word is spelled correctly 3 times in a row, reduce its difficulty status

### 7. Parent Dashboard Page

Thai page title:

`สรุปผลการฝึก`

Show:

- Total words: 90
- Number of practiced words
- Number of mastered words
- Words most often misspelled
- Chapters ready for test
- Latest mock test score
- Practice streak if available

## Required Practice Modes

### Mode 1: Learn New Words

Thai name:

`เรียนคำใหม่`

Purpose:

Introduce the word before the child is asked to spell it.

Each word should include:

- English word
- Thai meaning
- Audio pronunciation
- Slow pronunciation
- Word chunks
- Example sentence
- Thai explanation

The child should not be tested immediately without first seeing and hearing the word.

### Mode 2: Build the Word

Thai name:

`ต่อคำให้ถูก`

Requirements:

- The app plays the word audio
- Show shuffled letters
- The child taps or drags letters to build the word
- Provide a clear answer area
- Include a reset button
- Include a replay audio button
- If correct, show a positive animation
- If not correct, show a gentle hint

Example:

Audio says: `ticket`

Letters shown:

`t / k / i / c / e / t`

Correct answer:

`ticket`

### Mode 3: Missing Letters

Thai name:

`เติมตัวที่หาย`

Requirements:

- Show a word with missing letters
- The child fills in the missing letters
- For short words, hide 1 letter
- For longer words, hide 2 to 4 letters
- Use this mode to help children remember letter positions

Example:

`m_se_m`

Correct answer:

`museum`

### Mode 4: Listen and Spell

Thai name:

`ฟังแล้วเขียน`

This is the most important practice mode because it matches the real test situation.

Requirements:

- Show only the audio button at first
- The app reads the English word
- The child types the spelling
- No image hints
- No letter hints in the first attempt
- Allow replaying the audio
- After submission, show whether the answer is correct
- If the answer is not correct, compare the child’s answer with the correct spelling
- Highlight incorrect letter positions
- Save missed words to `localStorage` as tricky words

Example result display:

```text
คำตอบของหนู: museam
คำที่ถูกต้อง: museum
```

### Mode 5: Mock Spelling Test

Thai name:

`สอบจำลอง`

Requirements:

Allow test selection:

- Test one chapter
- Test all chapters
- Test only tricky words

During the test:

- Read one word at a time
- The child types the answer
- No hints
- Random word order
- Allow audio replay
- Show score at the end
- Show correct words and words that need more practice
- Allow immediate practice of missed words

Example final result:

```text
คะแนนของหนู: 8/10
คำที่ต้องฝึกเพิ่ม: waterfall, volcano
```

## Audio Requirements

Use browser speech synthesis through the Web Speech API.

Requirements:

- Use English voice, preferably `en-US`
- Provide normal speed audio
- Provide slow speed audio
- Add a replay button
- If the browser does not support speech synthesis, show this Thai message:

```text
อุปกรณ์นี้ไม่รองรับเสียงอ่านอัตโนมัติ
```

Audio controls should be easy to use on mobile.

Suggested Thai labels:

- `ฟังเสียง`
- `ฟังอีกครั้ง`
- `ฟังช้า ๆ`

## Progress System

Use `localStorage` to save learning progress.

Each word should have a progress state:

- `new` = not started
- `learning` = currently learning
- `almost` = almost memorized
- `mastered` = memorized
- `testReady` = ready for test

Rules:

- If the child answers correctly once in Listen and Spell mode, mark the word as `learning`
- If the child answers correctly 2 times in a row, mark the word as `almost`
- If the child answers correctly 3 times in Listen and Spell mode, mark the word as `mastered`
- If the child answers correctly in Mock Test mode, mark the word as `testReady`
- If the child answers incorrectly, increase the mistake count and add the word to tricky words

Track for each word:

- Number of correct answers
- Number of consecutive correct answers
- Number of mistakes
- Last practiced date
- Current status

## Tricky Words System

Thai name:

`คำที่ต้องฝึกเพิ่ม`

Requirements:

- Automatically collect words that the child misspells
- Sort by mistake count
- Let the child practice only tricky words
- When a tricky word is spelled correctly 3 times in a row, lower its difficulty
- Do not permanently remove the word immediately; review it again later

## Daily Mission

Thai name:

`ภารกิจวันนี้`

Requirements:

Every day, create a short practice set of about 10 words.

The mission should include:

- A few new words
- Words the child previously missed
- Words not practiced for a while

Show progress such as:

```text
วันนี้ฝึกแล้ว 6/10 คำ
```

Keep the daily mission short so a child can finish in about 5 to 10 minutes.

## Chapter Progress

For each chapter:

- Show 10 words
- Show how many words are mastered
- Show how many words are test ready
- Show stars or badges when a chapter is completed

Example:

```text
Chapter 1
จำได้แล้ว 7/10 คำ
พร้อมสอบ 5/10 คำ
```

## Parent Dashboard

Thai name:

`สรุปผลการฝึก`

Requirements:

Show a parent-friendly summary:

- Total vocabulary words: 90
- Practiced words
- Mastered words
- Test-ready words
- Most difficult words
- Chapters that need more practice
- Latest test score
- Daily practice status

Suggested Thai display examples:

```text
คำศัพท์ทั้งหมด: 90 คำ
ฝึกแล้ว: 42 คำ
จำได้แล้ว: 25 คำ
พร้อมสอบ: 18 คำ
คำที่ต้องฝึกเพิ่ม: aquarium, mayonnaise, pharaoh
```

## Word Chunking

Use word chunks to help children memorize spelling patterns.

Examples:

- `aquarium` → `a / qua / ri / um`
- `cucumber` → `cu / cum / ber`
- `mayonnaise` → `may / on / naise`
- `weightlifting` → `weight / lift / ing`
- `snorkeling` → `snorkel / ing`
- `sunglasses` → `sun / glasses`
- `waterfall` → `water / fall`
- `spaceship` → `space / ship`
- `playground` → `play / ground`
- `weekend` → `week / end`

## Feedback and Error Comparison

When the child types an incorrect spelling, show a comparison between the typed answer and the correct answer.

Requirements:

- Show the child’s answer
- Show the correct answer
- Highlight incorrect letters or positions
- Use friendly wording

Example:

```text
คำตอบของหนู: barbicue
คำที่ถูกต้อง: barbecue
เกือบถูกแล้ว ลองจำตัว e ตรงกลางคำนะ
```

## Reward System

Use light gamification.

Possible rewards:

- Stars
- Leaves
- Coins
- Badges
- Cute garden animations

Example badge names:

- `Chapter 1 Master`
- `No Mistake Star`
- `3 Days Practice Streak`
- `Tricky Word Hero`

The reward system should motivate the child without distracting from spelling practice.

## Suggested App Structure

Use a clean component structure.

Possible folders:

```text
src/
  components/
  data/
  hooks/
  pages/
  utils/
  styles/
```

Suggested components:

- `HomePage`
- `ChapterPage`
- `LearnPage`
- `PracticePage`
- `TestPage`
- `TrickyWordsPage`
- `ParentDashboardPage`
- `WordCard`
- `AudioButton`
- `ProgressBadge`
- `LetterTile`
- `ResultComparison`

Suggested utilities:

- `shuffleLetters`
- `speakWord`
- `compareSpelling`
- `saveProgress`
- `loadProgress`
- `updateWordProgress`

## Data and State Requirements

Use TypeScript types for:

- `Word`
- `Chapter`
- `WordProgress`
- `TestResult`
- `PracticeMode`

All vocabulary data should be separate from UI logic.

All progress data should be saved in `localStorage`.

The app should still work if there is no saved progress.

## MVP Requirements

The first working version must include at least:

1. Home Page
2. Chapter selection
3. Full vocabulary data for all 90 words
4. Learn New Words mode
5. Audio pronunciation
6. Thai meanings
7. Build the Word game
8. Missing Letters game
9. Listen and Spell mode
10. Mock Test mode
11. Tricky Words system
12. Parent Dashboard
13. Responsive layout for mobile and tablet
14. Local progress storage
15. README with setup and deployment instructions

## Quality Requirements

The final project must:

- Build without errors
- Have no TypeScript errors
- Use clean components
- Use readable file names
- Keep vocabulary data separate from UI
- Avoid unnecessary heavy libraries
- Avoid copyrighted assets
- Be ready for GitHub
- Be ready for Vercel deployment
- Work on mobile and tablet screens
- Use Thai interface text throughout the app

## Copyright and Asset Rules

Do not use:

- Plants vs Zombies images
- Plants vs Zombies characters
- Plants vs Zombies logos
- Plants vs Zombies sound effects
- Any copyrighted game assets

Instead, create an original garden-style educational theme.

Use CSS shapes, emojis, simple SVGs, or original illustrations if needed.

## Final Deliverable

Deliver a complete web app project with:

- Thai user interface
- All 90 vocabulary words
- Correct Thai translations
- English audio pronunciation
- Spelling practice games
- Mock spelling test
- Tricky words tracking
- Parent dashboard
- Responsive mobile and tablet design
- Local progress saving
- GitHub-ready project structure
- Vercel deployment instructions

The app should help a Grade 3 child practice independently and become able to hear an English word and spell it correctly.
