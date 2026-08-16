"use client";

export const defaultSkills = [
  { id: 1, name: "Programming", category: "tech", icon: "💻", progress: 65, desc: "Learn to code and build software" },
  { id: 2, name: "Web Development", category: "tech", icon: "🌐", progress: 45, desc: "Build websites and web applications" },
  { id: 3, name: "Frontend Dev", category: "tech", icon: "🎨", progress: 30, desc: "Create beautiful user interfaces" },
  { id: 4, name: "Backend Dev", category: "tech", icon: "⚙️", progress: 20, desc: "Build server-side applications" },
  { id: 5, name: "English", category: "languages", icon: "🇬🇧", progress: 80, desc: "Master the global language" },
  { id: 6, name: "Mathematics", category: "science", icon: "🔢", progress: 55, desc: "Numbers, logic, and problem solving" },
  { id: 7, name: "Science", category: "science", icon: "🔬", progress: 40, desc: "Explore the natural world" },
  { id: 8, name: "Design", category: "tech", icon: "✏️", progress: 35, desc: "Create visual experiences" },
  { id: 9, name: "UI/UX", category: "tech", icon: "🖱️", progress: 25, desc: "Design user experiences" },
  { id: 10, name: "Communication", category: "soft", icon: "🗣️", progress: 70, desc: "Express ideas effectively" },
  { id: 11, name: "Writing", category: "soft", icon: "✍️", progress: 60, desc: "Craft compelling content" },
  { id: 12, name: "Critical Thinking", category: "soft", icon: "🧠", progress: 50, desc: "Analyze and evaluate information" },
  { id: 13, name: "Time Management", category: "soft", icon: "⏰", progress: 45, desc: "Organize your time effectively" },
  { id: 14, name: "Public Speaking", category: "soft", icon: "🎤", progress: 30, desc: "Present with confidence" },
  { id: 15, name: "Digital Skills", category: "tech", icon: "📱", progress: 75, desc: "Navigate the digital world" }
];

export const defaultGoals = [
  {
    id: 1,
    title: "Frontend Developer",
    desc: "Become a professional frontend developer in 6 months",
    deadline: "2026-12-31",
    progress: 45,
    roadmap: [
      { name: "HTML", completed: true, current: false },
      { name: "CSS", completed: true, current: false },
      { name: "JavaScript", completed: false, current: true },
      { name: "React", completed: false, current: false },
      { name: "Next.js", completed: false, current: false },
      { name: "Projects", completed: false, current: false }
    ]
  },
  {
    id: 2,
    title: "English Fluency",
    desc: "Reach C1 level in English",
    deadline: "2026-10-31",
    progress: 70,
    roadmap: [
      { name: "Grammar", completed: true, current: false },
      { name: "Vocabulary", completed: true, current: false },
      { name: "Speaking", completed: false, current: true },
      { name: "Listening", completed: false, current: false },
      { name: "Writing", completed: false, current: false }
    ]
  }
];

export const defaultTasks = [
  { id: 1, title: "Complete JavaScript Arrays lesson", desc: "Watch video + do exercises", priority: "high", status: "done", deadline: "2026-08-15", relatedGoal: "Frontend Developer", category: "learning" },
  { id: 2, title: "Practice 10 JavaScript exercises", desc: "Focus on array methods", priority: "medium", status: "progress", deadline: "2026-08-16", relatedGoal: "Frontend Developer", category: "practice" },
  { id: 3, title: "Read 10 pages of English book", desc: "Vocabulary building", priority: "low", status: "todo", deadline: "2026-08-16", relatedGoal: "English Fluency", category: "reading" },
  { id: 4, title: "Build a mini Todo project", desc: "Apply what you learned", priority: "high", status: "todo", deadline: "2026-08-18", relatedGoal: "Frontend Developer", category: "project" },
  { id: 5, title: "English speaking practice", desc: "20 minutes conversation", priority: "medium", status: "todo", deadline: "2026-08-15", relatedGoal: "English Fluency", category: "practice" }
];

export const guideData = [
  { id: 1, category: "getting-started", title: "How to start studying", title_ru: "Как начать учиться", title_uz: "O'qishni qanday boshlash", title_zh: "如何开始学习", title_fr: "Comment commencer à étudier", icon: "🚀", desc: "Start small. Pick one topic. Set a 25-minute timer. Just begin." },
  { id: 2, category: "getting-started", title: "How to build a study routine", title_ru: "Как выстроить распорядок", title_uz: "O'qish tartibini qurish", title_zh: "如何建立学习习惯", title_fr: "Comment créer une routine", icon: "📅", desc: "Consistency beats intensity. Study 30 minutes daily rather than 5 hours once a week." },
  { id: 3, category: "getting-started", title: "How to start when unmotivated", title_ru: "Как начать без мотивации", title_uz: "Motivatsiyasiz qanday boshlash", title_zh: "没有动力时如何开始", title_fr: "Comment commencer sans motivation", icon: "🔥", desc: "Motivation follows action, not the other way around. Start for 5 minutes." },
  { id: 4, category: "techniques", title: "Active Recall", title_ru: "Активное воспроизведение", title_uz: "Faol eslash", title_zh: "主动回忆", title_fr: "Rappel actif", icon: "🧠", desc: "Test yourself before looking at notes. This strengthens memory far better than re-reading." },
  { id: 5, category: "techniques", title: "Spaced Repetition", title_ru: "Интервальное повторение", title_uz: "Oraliq takrorlash", title_zh: "间隔重复", title_fr: "Répétition espacée", icon: "📈", desc: "Review material at increasing intervals. Use flashcards or apps like Anki." },
  { id: 6, category: "techniques", title: "Pomodoro Technique", title_ru: "Техника Помодоро", title_uz: "Pomodoro usuli", title_zh: "番茄工作法", title_fr: "Technique Pomodoro", icon: "🍅", desc: "25 minutes focus, 5 minutes break. Repeat 4 times, then take a longer break." },
  { id: 7, category: "techniques", title: "Feynman Technique", title_ru: "Техника Фейнмана", title_uz: "Feynman usuli", title_zh: "费曼技巧", title_fr: "Technique Feynman", icon: "🎓", desc: "Explain the concept in simple terms as if teaching a child. Identify gaps." },
  { id: 8, category: "focus", title: "How to stay focused", title_ru: "Как оставаться сосредоточенным", title_uz: "Diqqatni qanday saqlash", title_zh: "如何保持专注", title_fr: "Comment rester concentré", icon: "🎯", desc: "Remove distractions. Put phone away. Use website blockers. Create a dedicated study space." },
  { id: 9, category: "focus", title: "How to avoid distractions", title_ru: "Как избежать отвлечений", title_uz: "Chalg'ituvchilardan qochish", title_zh: "如何避免分心", title_fr: "Éviter les distractions", icon: "🚫", desc: "Turn off notifications. Use airplane mode. Study in a quiet place." },
  { id: 10, category: "breaks", title: "When to take breaks", title_ru: "Когда делать перерывы", title_uz: "Qachon tanaffus qilish", title_zh: "何时休息", title_fr: "Quand faire des pauses", icon: "☕", desc: "Every 25-50 minutes. Breaks improve retention and prevent burnout." },
  { id: 11, category: "breaks", title: "How long breaks should be", title_ru: "Какой длины перерывы", title_uz: "Tanaffus qancha uzoq bo'lishi kerak", title_zh: "休息应该多久", title_fr: "Durée des pauses", icon: "⏱️", desc: "5 minutes after 25 min. 15-30 minutes after 2 hours. Move your body." },
  { id: 12, category: "problems", title: "I cannot focus", title_ru: "Я не могу сосредоточиться", title_uz: "Diqqatni jamlay olmayapman", title_zh: "我无法集中注意力", title_fr: "Je ne peux pas me concentrer", icon: "😵", desc: "Try the Pomodoro technique. Start with just 10 minutes. Remove all distractions first." },
  { id: 13, category: "problems", title: "I keep forgetting", title_ru: "Я все забываю", title_uz: "Hamma narsani unutyapman", title_zh: "我总是忘记", title_fr: "J'oublie tout", icon: "🤯", desc: "Use spaced repetition. Review within 24 hours. Test yourself actively." },
  { id: 14, category: "problems", title: "I lose motivation", title_ru: "Я теряю мотивацию", title_uz: "Motivatsiyam yo'qolmoqda", title_zh: "我失去了动力", title_fr: "Je perds la motivation", icon: "😴", desc: "Reconnect with your 'why'. Track small wins. Celebrate progress, not just results." },
  { id: 15, category: "problems", title: "I have too many things to learn", title_ru: "Слишком много всего", title_uz: "O'rganishim kerak bo'lgan narsalar juda ko'p", title_zh: "要学的东西太多", title_fr: "Trop de choses à apprendre", icon: "📚", desc: "Prioritize. Pick one main goal. Break it down. Focus on depth before breadth." }
];

export const adviceList = [
  "Try Active Recall today. Test yourself on what you learned yesterday before looking at your notes.",
  "Use the Pomodoro Technique: 25 minutes of focus, then a 5-minute break.",
  "Teach what you learned to someone else. If you can explain it simply, you understand it.",
  "Review your notes within 24 hours. This dramatically improves long-term retention.",
  "Take a 10-minute walk. Physical movement helps consolidate learning in the brain.",
  "Sleep is when your brain consolidates memories. Aim for 7-8 hours tonight.",
  "Break your big goal into tiny, actionable steps. What can you do in the next 25 minutes?",
  "Eliminate one distraction before you start studying. Phone in another room?",
  "Celebrate small wins. Completed a lesson? Take a moment to acknowledge it.",
  "Mix up your study methods. Read, write, speak, and practice to engage different parts of your brain."
];

export const checkInResponses = {
  focus: {
    low: ["Start with just 10 minutes. Sometimes the hardest part is beginning.", "Try a quick walk or stretch to reset your energy."],
    okay: ["Good effort! Try the Pomodoro technique to boost your next session.", "You're doing fine. A short break might help you reach 'good' focus."],
    good: ["Excellent! Your brain is in learning mode. Tackle the hardest topic now.", "Great focus today. Use this energy for deep work."],
    excellent: ["Outstanding! This is your peak performance zone. Capture what worked for next time.", "Amazing focus! You're in flow state. Keep riding this wave."]
  },
  diff: {
    focus: ["Try the Pomodoro technique. 25 minutes on, 5 minutes off. Remove all distractions first.", "Create a dedicated study space. Same place, same time, every day."],
    time: ["Block 30 minutes in your calendar. Even small consistent sessions add up.", "Try time-blocking. Schedule learning like an important meeting."],
    understand: ["Break the topic into smaller pieces. Learn one concept at a time.", "Use the Feynman Technique: explain it simply to find gaps in understanding."],
    motivation: ["Reconnect with your 'why'. Why did you start this goal?", "Track your streak. Seeing progress is the best motivation."],
    tasks: ["Prioritize ruthlessly. What's the ONE most important thing today?", "Use Eisenhower Matrix: urgent vs important. Focus on important first."]
  }
};
