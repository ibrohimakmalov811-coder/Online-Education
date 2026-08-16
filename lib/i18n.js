"use client";

import { createContext, useContext, useState, useCallback } from "react";

const translations = {
  en: {
    "nav.home": "Home", "nav.learn": "Learn", "nav.goals": "Goals", "nav.productivity": "Productivity", "nav.guide": "Guide", "nav.dashboard": "Dashboard",
    "home.badge": "Your Personal Learning Universe", "home.title1": "Learn Smarter.", "home.title2": "Build Your Future.",
    "home.subtitle": "Turn your learning goals into roadmaps, your roadmaps into tasks, and your tasks into real progress.",
    "home.cta1": "Start Your Journey", "home.cta2": "Explore Learning",
    "home.stat1": "Skills", "home.stat2": "Lessons", "home.stat3": "Languages", "home.stat4": "Possibilities",
    "home.features_title": "Everything You Need to Learn", "home.features_subtitle": "A complete ecosystem designed for ambitious young learners.",
    "home.feat1_title": "Visual Roadmaps", "home.feat1_desc": "Transform any goal into a clear, visual step-by-step roadmap with milestones and progress tracking.",
    "home.feat2_title": "Smart Tasks", "home.feat2_desc": "Learning-focused task management that connects your daily todos to your bigger goals.",
    "home.feat3_title": "Progress Tracking", "home.feat3_desc": "See your growth with beautiful statistics, streaks, and insights that keep you motivated.",
    "learn.title": "Discover Skills", "learn.subtitle": "Explore learning paths and track your progress across different domains.",
    "learn.filter_all": "All", "learn.filter_tech": "Tech", "learn.filter_lang": "Languages", "learn.filter_science": "Science", "learn.filter_soft": "Soft Skills",
    "goals.title": "Goals & Roadmaps", "goals.subtitle": "Set ambitious goals and watch your roadmaps come alive as you progress.", "goals.new_goal": "Create New Goal",
    "prod.title": "Productivity", "prod.subtitle": "Your learning tasks, organized and connected to your goals.",
    "prod.total": "Total Tasks", "prod.completed": "Completed", "prod.rate": "Completion Rate",
    "prod.filter_all": "All", "prod.filter_todo": "To Do", "prod.filter_progress": "In Progress", "prod.filter_done": "Done", "prod.new_task": "New Task",
    "guide.title": "Learning Guide", "guide.subtitle": "Interactive advice to help you learn smarter, not harder.", "guide.search": "Search advice...",
    "guide.filter_all": "All", "guide.filter_start": "Getting Started", "guide.filter_tech": "Techniques", "guide.filter_focus": "Focus", "guide.filter_breaks": "Breaks", "guide.filter_problems": "Common Problems",
    "dash.subtitle": "Here's your learning overview today.", "dash.lessons": "Lessons Completed", "dash.tasks": "Tasks Done", "dash.time": "Study Time", "dash.streak": "Day Streak",
    "dash.current_goal": "Current Goal", "dash.progress": "Progress", "dash.advice": "Today's Advice", "dash.more_advice": "More advice →",
    "dash.checkin": "Learning Check-in", "dash.checkin_focus": "How focused were you today?", "dash.checkin_diff": "What was difficult today?", "dash.checkin_submit": "Submit Check-in",
    "dash.recent": "Recent Activity",
    "modal.goal_title": "Create New Goal", "modal.goal_name": "Goal Name", "modal.goal_desc": "Description", "modal.goal_deadline": "Deadline", "modal.create": "Create Goal",
    "modal.task_title": "New Task", "modal.task_title_label": "Title", "modal.task_desc": "Description", "modal.task_priority": "Priority", "modal.task_deadline": "Deadline", "modal.task_related": "Related Goal", "modal.add_task": "Add Task",
    "footer.text": "Built for ambitious young learners.",
    "greeting.morning": "Good morning", "greeting.afternoon": "Good afternoon", "greeting.evening": "Good evening",
  },
  uz: {
    "nav.home": "Bosh sahifa", "nav.learn": "O'rganish", "nav.goals": "Maqsadlar", "nav.productivity": "Mahsuldorlik", "nav.guide": "Qo'llanma", "nav.dashboard": "Boshqaruv paneli",
    "home.badge": "Sizning shaxsiy o'rganish olamingiz", "home.title1": "Aqlli o'rganing.", "home.title2": "Kelajagingizni qurin.",
    "home.subtitle": "O'rganish maqsadlaringizni yo'l xaritalariga, yo'l xaritalaringizni vazifalarga, vazifalaringizni haqiqiy rivojlanishga aylantiring.",
    "home.cta1": "Sayohatingizni boshlang", "home.cta2": "O'rganishni kashf eting",
    "home.stat1": "Ko'nikmalar", "home.stat2": "Darslar", "home.stat3": "Tillar", "home.stat4": "Imkoniyatlar",
    "home.features_title": "O'rganish uchun kerak bo'lgan hamma narsa", "home.features_subtitle": "Ambitsiyali yosh o'rganuvchilar uchun mo'ljallangan to'liq ekotizim.",
    "home.feat1_title": "Vizual yo'l xaritalari", "home.feat1_desc": "Har qanday maqsadni aniq, vizual bosqichma-bosqich yo'l xaritasiga aylantiring.",
    "home.feat2_title": "Aqlli vazifalar", "home.feat2_desc": "Kundalik vazifalaringizni katta maqsadlaringizga bog'laydigan o'rganishga qaratilgan boshqaruv.",
    "home.feat3_title": "Rivojlanishni kuzatish", "home.feat3_desc": "Chiroyli statistika, ketma-ketliklar va tushunchalar bilan o'sishingizni ko'ring.",
    "learn.title": "Ko'nikmalarni kashf eting", "learn.subtitle": "O'rganish yo'nalishlarini o'rganing va turli sohalardagi rivojlanishingizni kuzating.",
    "learn.filter_all": "Barchasi", "learn.filter_tech": "Texnologiya", "learn.filter_lang": "Tillar", "learn.filter_science": "Fan", "learn.filter_soft": "Yumshoq ko'nikmalar",
    "goals.title": "Maqsadlar va yo'l xaritalari", "goals.subtitle": "Ambitsiyali maqsadlar qo'ying va rivojlanishingiz bilan yo'l xaritalaringiz jonlanishini tomosha qiling.", "goals.new_goal": "Yangi maqsad yaratish",
    "prod.title": "Mahsuldorlik", "prod.subtitle": "O'rganish vazifalaringiz, maqsadlaringizga bog'langan holda tartibli.",
    "prod.total": "Jami vazifalar", "prod.completed": "Bajarilgan", "prod.rate": "Bajarilish darajasi",
    "prod.filter_all": "Barchasi", "prod.filter_todo": "Bajarish kerak", "prod.filter_progress": "Jarayonda", "prod.filter_done": "Bajarildi", "prod.new_task": "Yangi vazifa",
    "guide.title": "O'rganish qo'llanmasi", "guide.subtitle": "Aqlliroq o'rganishga yordam beradigan interaktiv maslahatlar.", "guide.search": "Maslahat qidirish...",
    "guide.filter_all": "Barchasi", "guide.filter_start": "Boshlash", "guide.filter_tech": "Usullar", "guide.filter_focus": "Diqqat", "guide.filter_breaks": "Tanaffuslar", "guide.filter_problems": "Umumiy muammolar",
    "dash.subtitle": "Bugungi o'rganish umumiy ko'rinishi.", "dash.lessons": "Tugallangan darslar", "dash.tasks": "Bajarilgan vazifalar", "dash.time": "O'qish vaqti", "dash.streak": "Kunlik ketma-ketlik",
    "dash.current_goal": "Joriy maqsad", "dash.progress": "Rivojlanish", "dash.advice": "Bugungi maslahat", "dash.more_advice": "Ko'proq maslahat →",
    "dash.checkin": "O'rganish tekshiruvi", "dash.checkin_focus": "Bugun qanchalik diqqatli edingiz?", "dash.checkin_diff": "Bugun nima qiyin bo'ldi?", "dash.checkin_submit": "Tekshiruvni yuborish",
    "dash.recent": "So'nggi faoliyat",
    "modal.goal_title": "Yangi maqsad yaratish", "modal.goal_name": "Maqsad nomi", "modal.goal_desc": "Tavsif", "modal.goal_deadline": "Muddat", "modal.create": "Maqsad yaratish",
    "modal.task_title": "Yangi vazifa", "modal.task_title_label": "Sarlavha", "modal.task_desc": "Tavsif", "modal.task_priority": "Muhimlik", "modal.task_deadline": "Muddat", "modal.task_related": "Bog'liq maqsad", "modal.add_task": "Vazifa qo'shish",
    "footer.text": "Ambitsiyali yosh o'rganuvchilar uchun qurilgan.",
    "greeting.morning": "Xayrli tong", "greeting.afternoon": "Xayrli kun", "greeting.evening": "Xayrli kech",
  },
  ru: {
    "nav.home": "Главная", "nav.learn": "Обучение", "nav.goals": "Цели", "nav.productivity": "Продуктивность", "nav.guide": "Руководство", "nav.dashboard": "Панель",
    "home.badge": "Ваша персональная вселенная обучения", "home.title1": "Учитесь умнее.", "home.title2": "Стройте свое будущее.",
    "home.subtitle": "Превращайте цели обучения в дорожные карты, дорожные карты в задачи, а задачи в реальный прогресс.",
    "home.cta1": "Начните свой путь", "home.cta2": "Исследуйте обучение",
    "home.stat1": "Навыки", "home.stat2": "Уроки", "home.stat3": "Языки", "home.stat4": "Возможности",
    "home.features_title": "Все необходимое для обучения", "home.features_subtitle": "Полная экосистема для амбициозных молодых учеников.",
    "home.feat1_title": "Визуальные дорожные карты", "home.feat1_desc": "Превратите любую цель в четкую визуальную дорожную карту с этапами.",
    "home.feat2_title": "Умные задачи", "home.feat2_desc": "Управление задачами, ориентированное на обучение, связывающее ежедневные дела с большими целями.",
    "home.feat3_title": "Отслеживание прогресса", "home.feat3_desc": "Наблюдайте за ростом с красивой статистикой, сериями и инсайтами.",
    "learn.title": "Откройте навыки", "learn.subtitle": "Изучайте пути обучения и отслеживайте прогресс в разных областях.",
    "learn.filter_all": "Все", "learn.filter_tech": "Технологии", "learn.filter_lang": "Языки", "learn.filter_science": "Наука", "learn.filter_soft": "Гибкие навыки",
    "goals.title": "Цели и дорожные карты", "goals.subtitle": "Ставьте амбициозные цели и наблюдайте, как оживают ваши дорожные карты.", "goals.new_goal": "Создать новую цель",
    "prod.title": "Продуктивность", "prod.subtitle": "Ваши учебные задачи, организованные и связанные с целями.",
    "prod.total": "Всего задач", "prod.completed": "Выполнено", "prod.rate": "Процент выполнения",
    "prod.filter_all": "Все", "prod.filter_todo": "К выполнению", "prod.filter_progress": "В процессе", "prod.filter_done": "Готово", "prod.new_task": "Новая задача",
    "guide.title": "Руководство по обучению", "guide.subtitle": "Интерактивные советы, чтобы учиться умнее, а не усерднее.", "guide.search": "Поиск советов...",
    "guide.filter_all": "Все", "guide.filter_start": "Начало", "guide.filter_tech": "Методы", "guide.filter_focus": "Фокус", "guide.filter_breaks": "Перерывы", "guide.filter_problems": "Проблемы",
    "dash.subtitle": "Ваш обзор обучения на сегодня.", "dash.lessons": "Уроков завершено", "dash.tasks": "Задач выполнено", "dash.time": "Время учебы", "dash.streak": "Дней подряд",
    "dash.current_goal": "Текущая цель", "dash.progress": "Прогресс", "dash.advice": "Совет на сегодня", "dash.more_advice": "Больше советов →",
    "dash.checkin": "Чек-ин обучения", "dash.checkin_focus": "Насколько вы были сосредоточены сегодня?", "dash.checkin_diff": "Что было сложно сегодня?", "dash.checkin_submit": "Отправить чек-ин",
    "dash.recent": "Недавняя активность",
    "modal.goal_title": "Создать новую цель", "modal.goal_name": "Название цели", "modal.goal_desc": "Описание", "modal.goal_deadline": "Срок", "modal.create": "Создать цель",
    "modal.task_title": "Новая задача", "modal.task_title_label": "Название", "modal.task_desc": "Описание", "modal.task_priority": "Приоритет", "modal.task_deadline": "Срок", "modal.task_related": "Связанная цель", "modal.add_task": "Добавить задачу",
    "footer.text": "Создано для амбициозных молодых учеников.",
    "greeting.morning": "Доброе утро", "greeting.afternoon": "Добрый день", "greeting.evening": "Добрый вечер",
  },
  zh: {
    "nav.home": "首页", "nav.learn": "学习", "nav.goals": "目标", "nav.productivity": "生产力", "nav.guide": "指南", "nav.dashboard": "仪表盘",
    "home.badge": "你的个人学习宇宙", "home.title1": "更聪明地学习。", "home.title2": "构建你的未来。",
    "home.subtitle": "将你的学习目标转化为路线图，将路线图转化为任务，将任务转化为真正的进步。",
    "home.cta1": "开始你的旅程", "home.cta2": "探索学习",
    "home.stat1": "技能", "home.stat2": "课程", "home.stat3": "语言", "home.stat4": "可能性",
    "home.features_title": "学习所需的一切", "home.features_subtitle": "为雄心勃勃的年轻学习者设计的完整生态系统。",
    "home.feat1_title": "可视化路线图", "home.feat1_desc": "将任何目标转化为清晰的、可视化的分步路线图。",
    "home.feat2_title": "智能任务", "home.feat2_desc": "以学习为重点的任务管理，将您的日常待办事项与更大的目标联系起来。",
    "home.feat3_title": "进度追踪", "home.feat3_desc": "通过精美的统计数据、连续记录和洞察来见证您的成长。",
    "learn.title": "发现技能", "learn.subtitle": "探索学习路径并追踪不同领域的进度。",
    "learn.filter_all": "全部", "learn.filter_tech": "技术", "learn.filter_lang": "语言", "learn.filter_science": "科学", "learn.filter_soft": "软技能",
    "goals.title": "目标与路线图", "goals.subtitle": "设定雄心勃勃的目标，看着你的路线图随着你的进步而活跃起来。", "goals.new_goal": "创建新目标",
    "prod.title": "生产力", "prod.subtitle": "您的学习任务，有组织并与您的目标相关联。",
    "prod.total": "总任务", "prod.completed": "已完成", "prod.rate": "完成率",
    "prod.filter_all": "全部", "prod.filter_todo": "待办", "prod.filter_progress": "进行中", "prod.filter_done": "已完成", "prod.new_task": "新任务",
    "guide.title": "学习指南", "guide.subtitle": "互动建议，帮助您更聪明地学习，而不是更努力地学习。", "guide.search": "搜索建议...",
    "guide.filter_all": "全部", "guide.filter_start": "入门", "guide.filter_tech": "技巧", "guide.filter_focus": "专注", "guide.filter_breaks": "休息", "guide.filter_problems": "常见问题",
    "dash.subtitle": "这是您今天的学习概览。", "dash.lessons": "已完成课程", "dash.tasks": "已完成任务", "dash.time": "学习时间", "dash.streak": "连续天数",
    "dash.current_goal": "当前目标", "dash.progress": "进度", "dash.advice": "今日建议", "dash.more_advice": "更多建议 →",
    "dash.checkin": "学习打卡", "dash.checkin_focus": "你今天专注程度如何？", "dash.checkin_diff": "今天什么比较困难？", "dash.checkin_submit": "提交打卡",
    "dash.recent": "最近活动",
    "modal.goal_title": "创建新目标", "modal.goal_name": "目标名称", "modal.goal_desc": "描述", "modal.goal_deadline": "截止日期", "modal.create": "创建目标",
    "modal.task_title": "新任务", "modal.task_title_label": "标题", "modal.task_desc": "描述", "modal.task_priority": "优先级", "modal.task_deadline": "截止日期", "modal.task_related": "相关目标", "modal.add_task": "添加任务",
    "footer.text": "为雄心勃勃的年轻学习者而建。",
    "greeting.morning": "早上好", "greeting.afternoon": "下午好", "greeting.evening": "晚上好",
  },
  fr: {
    "nav.home": "Accueil", "nav.learn": "Apprendre", "nav.goals": "Objectifs", "nav.productivity": "Productivité", "nav.guide": "Guide", "nav.dashboard": "Tableau de bord",
    "home.badge": "Votre univers d'apprentissage personnel", "home.title1": "Apprenez plus intelligemment.", "home.title2": "Construisez votre avenir.",
    "home.subtitle": "Transformez vos objectifs d'apprentissage en feuilles de route, vos feuilles de route en tâches, et vos tâches en progrès réel.",
    "home.cta1": "Commencez votre voyage", "home.cta2": "Explorez l'apprentissage",
    "home.stat1": "Compétences", "home.stat2": "Leçons", "home.stat3": "Langues", "home.stat4": "Possibilités",
    "home.features_title": "Tout ce dont vous avez besoin pour apprendre", "home.features_subtitle": "Un écosystème complet conçu pour les jeunes apprenants ambitieux.",
    "home.feat1_title": "Feuilles de route visuelles", "home.feat1_desc": "Transformez n'importe quel objectif en une feuille de route visuelle claire avec des jalons.",
    "home.feat2_title": "Tâches intelligentes", "home.feat2_desc": "Gestion des tâches axée sur l'apprentissage reliant vos tâches quotidiennes à vos grands objectifs.",
    "home.feat3_title": "Suivi des progrès", "home.feat3_desc": "Voyez votre croissance avec de belles statistiques, des séries et des insights motivants.",
    "learn.title": "Découvrir les compétences", "learn.subtitle": "Explorez les parcours d'apprentissage et suivez vos progrès dans différents domaines.",
    "learn.filter_all": "Tout", "learn.filter_tech": "Tech", "learn.filter_lang": "Langues", "learn.filter_science": "Science", "learn.filter_soft": "Compétences douces",
    "goals.title": "Objectifs & Feuilles de route", "goals.subtitle": "Fixez des objectifs ambitieux et regardez vos feuilles de route prendre vie.", "goals.new_goal": "Créer un nouvel objectif",
    "prod.title": "Productivité", "prod.subtitle": "Vos tâches d'apprentissage, organisées et connectées à vos objectifs.",
    "prod.total": "Total des tâches", "prod.completed": "Terminées", "prod.rate": "Taux d'achèvement",
    "prod.filter_all": "Tout", "prod.filter_todo": "À faire", "prod.filter_progress": "En cours", "prod.filter_done": "Terminé", "prod.new_task": "Nouvelle tâche",
    "guide.title": "Guide d'apprentissage", "guide.subtitle": "Conseils interactifs pour apprendre plus intelligemment, pas plus durement.", "guide.search": "Rechercher des conseils...",
    "guide.filter_all": "Tout", "guide.filter_start": "Commencer", "guide.filter_tech": "Techniques", "guide.filter_focus": "Focus", "guide.filter_breaks": "Pauses", "guide.filter_problems": "Problèmes",
    "dash.subtitle": "Voici votre aperçu d'apprentissage d'aujourd'hui.", "dash.lessons": "Leçons terminées", "dash.tasks": "Tâches faites", "dash.time": "Temps d'étude", "dash.streak": "Série de jours",
    "dash.current_goal": "Objectif actuel", "dash.progress": "Progrès", "dash.advice": "Conseil du jour", "dash.more_advice": "Plus de conseils →",
    "dash.checkin": "Point d'apprentissage", "dash.checkin_focus": "À quel point étiez-vous concentré aujourd'hui?", "dash.checkin_diff": "Qu'est-ce qui était difficile aujourd'hui?", "dash.checkin_submit": "Soumettre",
    "dash.recent": "Activité récente",
    "modal.goal_title": "Créer un nouvel objectif", "modal.goal_name": "Nom de l'objectif", "modal.goal_desc": "Description", "modal.goal_deadline": "Date limite", "modal.create": "Créer l'objectif",
    "modal.task_title": "Nouvelle tâche", "modal.task_title_label": "Titre", "modal.task_desc": "Description", "modal.task_priority": "Priorité", "modal.task_deadline": "Date limite", "modal.task_related": "Objectif lié", "modal.add_task": "Ajouter la tâche",
    "footer.text": "Conçu pour les jeunes apprenants ambitieux.",
    "greeting.morning": "Bonjour", "greeting.afternoon": "Bon après-midi", "greeting.evening": "Bonsoir",
  }
};

const I18nContext = createContext({
  lang: "en",
  setLang: () => {},
  t: (key) => key,
});

export function I18nProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("lumi-lang") || "en";
    }
    return "en";
  });

  const setLang = useCallback((newLang) => {
    setLangState(newLang);
    if (typeof window !== "undefined") {
      localStorage.setItem("lumi-lang", newLang);
    }
  }, []);

  const t = useCallback(
    (key) => {
      return translations[lang]?.[key] || translations["en"][key] || key;
    },
    [lang]
  );

  return (
    <I18nContext.Provider value={{ lang, setLang, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}
