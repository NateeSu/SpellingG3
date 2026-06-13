import type { Word } from "../types";

type RawWord = [string, string, string[], string, string];

const chapters: RawWord[][] = [
  [
    ["aquarium", "พิพิธภัณฑ์สัตว์น้ำ / ตู้ปลา", ["a", "qua", "ri", "um"], "We see fish at the aquarium.", "เราเห็นปลาที่พิพิธภัณฑ์สัตว์น้ำ"],
    ["entrance", "ทางเข้า", ["en", "trance"], "Meet me at the entrance.", "มาพบฉันที่ทางเข้า"],
    ["ticket", "ตั๋ว", ["tick", "et"], "I have a zoo ticket.", "ฉันมีตั๋วเข้าสวนสัตว์"],
    ["picnic", "ปิกนิก", ["pic", "nic"], "We have a picnic in the park.", "เราไปปิกนิกในสวน"],
    ["museum", "พิพิธภัณฑ์", ["mu", "se", "um"], "The museum has old things.", "พิพิธภัณฑ์มีของเก่า"],
    ["playground", "สนามเด็กเล่น", ["play", "ground"], "The children run in the playground.", "เด็ก ๆ วิ่งในสนามเด็กเล่น"],
    ["zoo", "สวนสัตว์", ["zoo"], "The tiger lives at the zoo.", "เสืออาศัยอยู่ที่สวนสัตว์"],
    ["uniform", "เครื่องแบบ", ["u", "ni", "form"], "I wear my school uniform.", "ฉันสวมเครื่องแบบนักเรียน"],
    ["office", "สำนักงาน / ห้องทำงาน", ["of", "fice"], "The teacher is in the office.", "คุณครูอยู่ในห้องทำงาน"],
    ["show", "การแสดง", ["show"], "We watch a fun show.", "เราชมการแสดงที่สนุก"]
  ],
  [
    ["bread", "ขนมปัง", ["bread"], "I eat bread for breakfast.", "ฉันกินขนมปังเป็นอาหารเช้า"],
    ["turkey", "ไก่งวง", ["tur", "key"], "The turkey is a big bird.", "ไก่งวงเป็นนกตัวใหญ่"],
    ["pepper", "พริกไทย / พริก", ["pep", "per"], "Dad puts pepper in the soup.", "พ่อใส่พริกไทยในซุป"],
    ["cucumber", "แตงกวา", ["cu", "cum", "ber"], "The cucumber is green.", "แตงกวามีสีเขียว"],
    ["olives", "มะกอก", ["ol", "ives"], "There are olives in the salad.", "มีมะกอกอยู่ในสลัด"],
    ["tomato", "มะเขือเทศ", ["to", "ma", "to"], "This tomato is red.", "มะเขือเทศลูกนี้มีสีแดง"],
    ["mayonnaise", "มายองเนส", ["may", "on", "naise"], "I add mayonnaise to my sandwich.", "ฉันใส่มายองเนสในแซนด์วิช"],
    ["egg", "ไข่", ["egg"], "She cooks an egg.", "เธอทำไข่ให้สุก"],
    ["onion", "หัวหอม", ["on", "ion"], "The onion makes me cry.", "หัวหอมทำให้ฉันน้ำตาไหล"],
    ["mustard", "มัสตาร์ด", ["mus", "tard"], "He likes yellow mustard.", "เขาชอบมัสตาร์ดสีเหลือง"]
  ],
  [
    ["happy", "มีความสุข", ["hap", "py"], "I feel happy today.", "วันนี้ฉันรู้สึกมีความสุข"],
    ["angry", "โกรธ", ["an", "gry"], "The boy looks angry.", "เด็กชายดูโกรธ"],
    ["sad", "เศร้า", ["sad"], "She feels sad.", "เธอรู้สึกเศร้า"],
    ["excited", "ตื่นเต้น", ["ex", "cit", "ed"], "We are excited for the trip.", "เราตื่นเต้นกับการเดินทาง"],
    ["worried", "กังวล", ["wor", "ried"], "Mom is worried about the rain.", "แม่กังวลเรื่องฝน"],
    ["surprised", "ประหลาดใจ", ["sur", "prised"], "I am surprised by the gift.", "ฉันประหลาดใจกับของขวัญ"],
    ["scared", "กลัว", ["scared"], "The loud sound made me scared.", "เสียงดังทำให้ฉันกลัว"],
    ["tired", "เหนื่อย", ["tired"], "He is tired after running.", "เขาเหนื่อยหลังจากวิ่ง"],
    ["actor", "นักแสดงชาย / นักแสดง", ["ac", "tor"], "The actor is in a movie.", "นักแสดงอยู่ในภาพยนตร์"],
    ["singer", "นักร้อง", ["sing", "er"], "The singer has a lovely voice.", "นักร้องมีเสียงไพเราะ"]
  ],
  [
    ["dishwasher", "เครื่องล้างจาน", ["dish", "wash", "er"], "The dishwasher cleans the plates.", "เครื่องล้างจานทำความสะอาดจาน"],
    ["broom", "ไม้กวาด", ["broom"], "I sweep with a broom.", "ฉันกวาดพื้นด้วยไม้กวาด"],
    ["lamp", "โคมไฟ", ["lamp"], "Turn on the lamp, please.", "กรุณาเปิดโคมไฟ"],
    ["kettle", "กาต้มน้ำ", ["ket", "tle"], "The water is in the kettle.", "น้ำอยู่ในกาต้มน้ำ"],
    ["microwave", "ไมโครเวฟ", ["mi", "cro", "wave"], "We heat food in the microwave.", "เราอุ่นอาหารในไมโครเวฟ"],
    ["candle", "เทียน", ["can", "dle"], "The candle gives a warm light.", "เทียนให้แสงที่อบอุ่น"],
    ["clean", "ทำความสะอาด / สะอาด", ["clean"], "Please clean your room.", "กรุณาทำความสะอาดห้องของหนู"],
    ["dishes", "จานชาม", ["dish", "es"], "The dishes are on the table.", "จานชามอยู่บนโต๊ะ"],
    ["quiet", "เงียบ", ["qui", "et"], "The library is quiet.", "ห้องสมุดเงียบ"],
    ["washing", "การซัก / การล้าง", ["wash", "ing"], "Dad is washing the car.", "พ่อกำลังล้างรถ"]
  ],
  [
    ["pyramid", "พีระมิด", ["pyr", "a", "mid"], "The pyramid is very old.", "พีระมิดเก่าแก่มาก"],
    ["papyrus", "กระดาษปาปิรัส", ["pa", "py", "rus"], "People wrote on papyrus.", "ผู้คนเขียนบนกระดาษปาปิรัส"],
    ["paint", "สี / ระบายสี", ["paint"], "I paint a blue sky.", "ฉันระบายสีท้องฟ้าเป็นสีฟ้า"],
    ["musician", "นักดนตรี", ["mu", "si", "cian"], "The musician plays a drum.", "นักดนตรีเล่นกลอง"],
    ["tomb", "สุสาน", ["tomb"], "The king's tomb is hidden.", "สุสานของกษัตริย์ถูกซ่อนไว้"],
    ["treasure", "สมบัติ", ["trea", "sure"], "They find a treasure box.", "พวกเขาพบหีบสมบัติ"],
    ["mummy", "มัมมี่", ["mum", "my"], "The mummy is in the museum.", "มัมมี่อยู่ในพิพิธภัณฑ์"],
    ["pharaoh", "ฟาโรห์", ["phar", "aoh"], "The pharaoh ruled Egypt.", "ฟาโรห์ปกครองอียิปต์"],
    ["stall", "แผงขายของ", ["stall"], "We buy fruit at the stall.", "เราซื้อผลไม้ที่แผงขายของ"],
    ["market", "ตลาด", ["mar", "ket"], "The market opens early.", "ตลาดเปิดแต่เช้า"]
  ],
  [
    ["ocean", "มหาสมุทร", ["o", "cean"], "The ocean is deep and blue.", "มหาสมุทรลึกและมีสีฟ้า"],
    ["island", "เกาะ", ["is", "land"], "They live on a small island.", "พวกเขาอาศัยบนเกาะเล็ก ๆ"],
    ["mountain", "ภูเขา", ["moun", "tain"], "The mountain is very high.", "ภูเขาสูงมาก"],
    ["lake", "ทะเลสาบ", ["lake"], "Ducks swim in the lake.", "เป็ดว่ายน้ำในทะเลสาบ"],
    ["desert", "ทะเลทราย", ["des", "ert"], "The desert is hot and dry.", "ทะเลทรายร้อนและแห้ง"],
    ["waterfall", "น้ำตก", ["water", "fall"], "The waterfall is beautiful.", "น้ำตกสวยงาม"],
    ["volcano", "ภูเขาไฟ", ["vol", "ca", "no"], "The volcano is on the island.", "ภูเขาไฟอยู่บนเกาะ"],
    ["icy", "เป็นน้ำแข็ง / เย็นจัด", ["i", "cy"], "The road is icy.", "ถนนเป็นน้ำแข็ง"],
    ["bright", "สว่าง", ["bright"], "The sun is bright.", "ดวงอาทิตย์สว่าง"],
    ["foggy", "มีหมอก", ["fog", "gy"], "It is foggy this morning.", "เช้านี้มีหมอก"]
  ],
  [
    ["boxing", "ชกมวย", ["box", "ing"], "Boxing needs strong arms.", "การชกมวยต้องใช้แขนที่แข็งแรง"],
    ["rowing", "พายเรือ", ["row", "ing"], "They are rowing on the lake.", "พวกเขากำลังพายเรือในทะเลสาบ"],
    ["discus", "จานขว้าง", ["dis", "cus"], "She throws the discus far.", "เธอขว้างจานได้ไกล"],
    ["weightlifting", "ยกน้ำหนัก", ["weight", "lift", "ing"], "Weightlifting makes him strong.", "การยกน้ำหนักทำให้เขาแข็งแรง"],
    ["high jump", "กระโดดสูง", ["high", "jump"], "He wins the high jump.", "เขาชนะการแข่งขันกระโดดสูง"],
    ["wrestling", "มวยปล้ำ", ["wres", "tling"], "Wrestling is an old sport.", "มวยปล้ำเป็นกีฬาเก่าแก่"],
    ["diving", "ดำน้ำ / กระโดดน้ำ", ["div", "ing"], "She enjoys diving in the pool.", "เธอชอบกระโดดน้ำในสระ"],
    ["javelin", "พุ่งแหลน", ["jav", "e", "lin"], "He throws the javelin.", "เขาพุ่งแหลน"],
    ["weekend", "วันหยุดสุดสัปดาห์", ["week", "end"], "We play sports on the weekend.", "เราเล่นกีฬาในวันหยุดสุดสัปดาห์"],
    ["champions", "แชมป์ / ผู้ชนะ", ["cham", "pi", "ons"], "The champions hold a trophy.", "ผู้ชนะถือถ้วยรางวัล"]
  ],
  [
    ["push", "ผลัก", ["push"], "Push the door gently.", "ผลักประตูเบา ๆ"],
    ["collect", "เก็บรวบรวม", ["col", "lect"], "We collect fallen leaves.", "เราเก็บรวบรวมใบไม้ที่ร่วง"],
    ["move", "เคลื่อนที่ / ย้าย", ["move"], "Please move the chair.", "กรุณาย้ายเก้าอี้"],
    ["hit", "ตี / ชน", ["hit"], "Hit the ball with the bat.", "ตีลูกบอลด้วยไม้"],
    ["fly", "บิน", ["fly"], "Birds can fly.", "นกบินได้"],
    ["open", "เปิด", ["o", "pen"], "Open your book.", "เปิดหนังสือของหนู"],
    ["muscle", "กล้ามเนื้อ", ["mus", "cle"], "Exercise makes a muscle strong.", "การออกกำลังกายทำให้กล้ามเนื้อแข็งแรง"],
    ["bicycle", "รถจักรยาน", ["bi", "cy", "cle"], "I ride my bicycle to the park.", "ฉันขี่จักรยานไปสวน"],
    ["spaceship", "ยานอวกาศ", ["space", "ship"], "The spaceship flies to the moon.", "ยานอวกาศบินไปดวงจันทร์"],
    ["loudly", "อย่างเสียงดัง", ["loud", "ly"], "The bell rings loudly.", "ระฆังดังเสียงดัง"]
  ],
  [
    ["kayaking", "พายเรือคายัค", ["kay", "ak", "ing"], "We go kayaking on the river.", "เราไปพายเรือคายัคในแม่น้ำ"],
    ["towel", "ผ้าเช็ดตัว", ["tow", "el"], "Dry your hands with a towel.", "เช็ดมือให้แห้งด้วยผ้าเช็ดตัว"],
    ["snorkeling", "ดำน้ำตื้น", ["snorkel", "ing"], "Snorkeling lets us see fish.", "การดำน้ำตื้นทำให้เราเห็นปลา"],
    ["biking", "ขี่จักรยาน", ["bik", "ing"], "Biking is good exercise.", "การขี่จักรยานเป็นการออกกำลังกายที่ดี"],
    ["climbing", "ปีนเขา / ปีน", ["climb", "ing"], "They are climbing the hill.", "พวกเขากำลังปีนเนินเขา"],
    ["barbecue", "บาร์บีคิว", ["bar", "be", "cue"], "We cook corn at the barbecue.", "เราย่างข้าวโพดในงานบาร์บีคิว"],
    ["camping", "ตั้งแคมป์", ["camp", "ing"], "We sleep in a tent when camping.", "เรานอนในเต็นท์เมื่อตั้งแคมป์"],
    ["suitcase", "กระเป๋าเดินทาง", ["suit", "case"], "Pack your clothes in the suitcase.", "เก็บเสื้อผ้าในกระเป๋าเดินทาง"],
    ["sandals", "รองเท้าแตะ", ["san", "dals"], "I wear sandals on the beach.", "ฉันสวมรองเท้าแตะที่ชายหาด"],
    ["sunglasses", "แว่นกันแดด", ["sun", "glasses"], "My sunglasses protect my eyes.", "แว่นกันแดดช่วยปกป้องดวงตาของฉัน"]
  ]
];

export const words: Word[] = chapters.flatMap((chapterWords, chapterIndex) =>
  chapterWords.map(([word, thaiMeaning, chunks, exampleSentence, exampleThaiMeaning], wordIndex) => ({
    id: `c${chapterIndex + 1}-w${wordIndex + 1}`,
    chapter: chapterIndex + 1,
    word,
    thaiMeaning,
    chunks,
    exampleSentence,
    exampleThaiMeaning
  }))
);

export const getChapterWords = (chapter: number) =>
  words.filter((item) => item.chapter === chapter);
