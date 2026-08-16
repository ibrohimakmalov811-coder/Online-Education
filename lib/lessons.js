// lib/lessons.js
// Har bir skill uchun kamida 2 ta dars generatsiya qiladi: Kirish + qo'shimcha dars(lar)
// Agar kelajakda skill'ga maxsus (qo'lda yozilgan) darslar qo'shmoqchi bo'lsangiz,
// customLessons obyektiga skill.id bo'yicha yozib qo'ysangiz bo'ladi — generator
// avval o'sha yerni tekshiradi, topilmasa avtomatik generatsiya qiladi.

const codeSamples = {
  tech: {
    lang: "javascript",
    code: `// Oddiy misol: massivni filterlash
const items = [1, 2, 3, 4, 5, 6];

const evenItems = items.filter((n) => n % 2 === 0);

console.log(evenItems); // [2, 4, 6]`,
  },
  languages: {
    lang: "text",
    code: `// Kundalik muloqotda ishlatiladigan qolip
Salom! Mening ismim ... 
Siz qandaysiz?
Bugun ob-havo juda yaxshi.`,
  },
  science: {
    lang: "text",
    code: `Formula misoli:
E = m * c^2

Bu yerda:
E — energiya
m — massa
c — yorug'lik tezligi`,
  },
  soft: {
    lang: "text",
    code: `Kunlik reja tuzish qolipi:
1. Eng muhim vazifani aniqlang
2. Vaqt belgilang (masalan, 25 daqiqa)
3. Bajaring, keyin 5 daqiqa dam oling
4. Takrorlang`,
  },
};

function buildIntroLesson(skill) {
  const sample = codeSamples[skill.category] || codeSamples.tech;

  return {
    id: `${skill.id}-intro`,
    title: `Kirish: ${skill.name}`,
    duration: "8 daqiqa",
    sections: [
      {
        heading: `${skill.name} nima?`,
        paragraphs: [
          `${skill.name} — ${skill.desc}. Ushbu dars sizga shu sohaning asosiy tushunchalarini va nima uchun uni o'rganish muhimligini tushuntiradi.`,
          `Ko'pchilik boshlang'ich bosqichda nazariyaga juda ko'p vaqt sarflaydi, lekin amaliyot bilan uyg'unlashtirilgan o'rganish ancha samarali natija beradi. Shu sababli har bir mavzuda kichik amaliy misollar beriladi.`,
        ],
      },
      {
        heading: "Nima uchun muhim?",
        paragraphs: [
          `${skill.name} bo'yicha bilim zamonaviy sohalarda talab qilinadigan asosiy ko'nikmalardan biri hisoblanadi. Uni chuqur tushunish sizga murakkabroq mavzularni osonroq o'zlashtirish imkonini beradi.`,
        ],
      },
      {
        heading: "Asosiy tushunchalar",
        list: [
          `${skill.name} sohasining bazaviy atamalari`,
          "Amaliyotda qanday qo'llanilishi",
          "Keng tarqalgan xatolar va ulardan qochish yo'llari",
          "Keyingi darsda nimalar kutmoqda",
        ],
      },
      {
        heading: "Amaliy misol",
        code: sample.code,
        lang: sample.lang,
      },
    ],
  };
}

function buildDeepDiveLesson(skill) {
  const sample = codeSamples[skill.category] || codeSamples.tech;

  return {
    id: `${skill.id}-deep-dive`,
    title: `${skill.name}: chuqurroq o'rganish`,
    duration: "15 daqiqa",
    sections: [
      {
        heading: "Kirish darsini eslaymiz",
        paragraphs: [
          `Oldingi darsda biz ${skill.name} sohasining asosiy tushunchalari bilan tanishdik. Endi shu bilimni amaliyotda qanday qo'llash mumkinligini ko'rib chiqamiz.`,
        ],
      },
      {
        heading: "Bosqichma-bosqich yondashuv",
        list: [
          "Muammoni aniq ta'riflash",
          "Kerakli vositalar va resurslarni tanlash",
          "Kichik qadamlar bilan amalga oshirish",
          "Natijani tekshirish va xatolarni tuzatish",
          "O'rganilganlarni mustahkamlash uchun takrorlash",
        ],
      },
      {
        heading: "Kengaytirilgan misol",
        paragraphs: [
          `Quyidagi misol ${skill.name} bo'yicha bilimlarni amaliy tarzda qanday qo'llash mumkinligini ko'rsatadi. Kodni o'zingiz sinab ko'ring va natijani solishtiring.`,
        ],
        code: sample.code,
        lang: sample.lang,
      },
      {
        heading: "Mashq uchun savollar",
        list: [
          `${skill.name} bo'yicha o'zingiz bitta amaliy misol tuzing`,
          "Yuqoridagi kodni o'zgartirib, natija qanday farq qilishini kuzating",
          "Bugungi darsdan olgan 3 ta muhim fikringizni yozib qo'ying",
        ],
      },
    ],
  };
}

export function generateLessons(skill) {
  return [buildIntroLesson(skill), buildDeepDiveLesson(skill)];
}