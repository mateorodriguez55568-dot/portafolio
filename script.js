/* =========================================
   JARETH — BEYOND THE FUTURE
   JavaScript
========================================= */


/* =========================================
   SELECTOR DE IDIOMAS
========================================= */

const languageButton = document.getElementById("languageButton");

const languageMenu = document.getElementById("languageMenu");

const currentLanguage = document.getElementById("currentLanguage");


/* Abrir / cerrar menú */

languageButton.addEventListener("click", () => {

    languageMenu.classList.toggle("active");

});


/* Cerrar al hacer clic fuera */

document.addEventListener("click", (event) => {

    if (
        !languageButton.contains(event.target) &&
        !languageMenu.contains(event.target)
    ) {

        languageMenu.classList.remove("active");

    }

});


/* =========================================
   TRADUCCIONES
========================================= */

const translations = {

    es: {

        "nav.home": "Inicio",
        "nav.about": "Mi historia",
        "nav.vision": "Mi visión",
        "nav.path": "Mi camino",
        "nav.legacy": "Legado",

        "hero.status": "Construyendo mi futuro",
        "hero.greeting": "HOLA, SOY",
        "hero.title": "El futuro comienza hoy.",

        "hero.description":
            "Estudiante de Bachillerato en Informática, futuro Ingeniero de Software y creador de proyectos capaces de transformar ideas en oportunidades.",

        "hero.button":
            "Conocer mi visión",

        "hero.button2":
            "Ver mi camino",

        "hero.card1":
            "Próximo objetivo",

        "hero.card2":
            "Visión",

        "hero.card2value":
            "Sin fronteras",

        "quote":
            "No quiero solamente construir mi futuro. Quiero construir un futuro donde otros también tengan una oportunidad.",


        "about.label":
            "SOBRE MÍ",

        "about.title":
            "El comienzo de mi historia",

        "about.intro":
            "Actualmente estoy estudiando Bachillerato en Informática, una etapa que considero fundamental para comenzar a construir mi futuro.",

        "about.text":
            "La informática para mí no representa solamente una asignatura. Es una herramienta capaz de convertir ideas en soluciones reales y abrir puertas hacia nuevas posibilidades.",

        "about.text2":
            "Mi objetivo es continuar aprendiendo, llegar a la universidad y estudiar Ingeniería de Software o Sistemas para prepararme profesionalmente y convertir mis ideas en proyectos.",


        "stats.education":
            "Formación actual",

        "stats.area":
            "Área profesional",

        "stats.innovation":
            "Mi mentalidad",

        "stats.future":
            "Mi visión",


        "vision.label":
            "MI VISIÓN",

        "vision.title":
            "Más allá de mi propio futuro",

        "vision.intro":
            "Mi sueño no consiste únicamente en alcanzar el éxito personal. Quiero construir algo capaz de crecer y generar oportunidades para otras personas.",


        "vision.card1.title":
            "Crear empleo",

        "vision.card1.text":
            "Crear oportunidades para personas que necesitan una oportunidad para comenzar y construir una vida mejor.",


        "vision.card2.title":
            "Enseñar",

        "vision.card2.text":
            "Crear un entorno donde las personas puedan aprender, mejorar y desarrollar nuevas habilidades.",


        "vision.card3.title":
            "Expandirme",

        "vision.card3.text":
            "Comenzar desde mi entorno y crecer hasta alcanzar diferentes lugares del mundo.",


        "vision.card4.title":
            "Tecnología y medicina",

        "vision.card4.text":
            "Explorar nuevas tecnologías que puedan contribuir al futuro de la medicina y mejorar la vida de las personas.",


        "path.label":
            "MI CAMINO",

        "path.title":
            "De estudiante a creador",

        "path.future":
            "FUTURO",

        "path.step1.title":
            "Bachillerato",

        "path.step1.text":
            "Fortalecer mis conocimientos y prepararme para el siguiente nivel.",

        "path.step2.title":
            "Universidad",

        "path.step2.text":
            "Estudiar Ingeniería de Software o Sistemas y desarrollar nuevas capacidades.",

        "path.step3.title":
            "Experiencia",

        "path.step3.text":
            "Trabajar en proyectos importantes, aprender de profesionales y construir experiencia.",

        "path.step4.title":
            "Mi empresa",

        "path.step4.text":
            "Crear una empresa tecnológica y comenzar a generar oportunidades.",

        "path.step5.title":
            "Expansión mundial",

        "path.step5.text":
            "Llevar mis proyectos y mi empresa hacia diferentes partes del mundo.",


        "goals.label":
            "OBJETIVOS",

        "goals.title":
            "Lo que quiero alcanzar",


        "goals.short.title":
            "Corto plazo",

        "goals.short.1":
            "Terminar el bachillerato",

        "goals.short.2":
            "Mejorar mis habilidades",

        "goals.short.3":
            "Aprender programación",


        "goals.medium.title":
            "Mediano plazo",

        "goals.medium.1":
            "Estudiar una ingeniería",

        "goals.medium.2":
            "Crear proyectos",

        "goals.medium.3":
            "Obtener experiencia",


        "goals.long.title":
            "Largo plazo",

        "goals.long.1":
            "Crear mi empresa",

        "goals.long.2":
            "Generar empleo",

        "goals.long.3":
            "Expandirme internacionalmente",


        "legacy.label":
            "MI LEGADO",

        "legacy.title":
            "¿Qué quiero dejar cuando todo termine?",

        "legacy.text":
            "Quiero que mi nombre no sea recordado solamente por lo que construí, sino por las personas que ayudé a construir su propio futuro.",

        "legacy.family":
            "Después de alcanzar mis objetivos, quiero disfrutar una vida tranquila junto a mi familia, rodeado de naturaleza y enseñar a mis hijos el valor del trabajo, la confianza y la perseverancia.",


        "footer.text":
            "Construyendo hoy el futuro que quiero vivir mañana.",
            "skills.label": "HABILIDADES",

"skills.title":
    "Lo que estoy construyendo",

"skills.intro":
    "Cada habilidad que aprendo representa una pieza más de la persona que quiero llegar a ser.",

"skills.card1.title":
    "Programación",

"skills.card1.text":
    "Convertir ideas en sistemas y aplicaciones.",

"skills.card2.title":
    "Pensamiento",

"skills.card2.text":
    "Buscar soluciones y aprender de los errores.",

"skills.card3.title":
    "Innovación",

"skills.card3.text":
    "Crear nuevas ideas para problemas reales.",

"skills.card4.title":
    "Liderazgo",

"skills.card4.text":
    "Aprender a dirigir y trabajar con personas.",


"tech.label": "FUTURO",

"tech.title":
    "Tecnología × Medicina",

"tech.description":
    "Uno de mis sueños es explorar la unión entre tecnología y medicina para ayudar a crear soluciones capaces de mejorar la vida de las personas.",

"tech.node1":
    "Software",

"tech.node2":
    "Inteligencia Artificial",

"tech.node3":
    "Biotecnología",

"tech.node4":
    "Salud",


"company.label":
    "MI EMPRESA",

"company.title":
    "Una empresa con propósito",

"company.tag":
    "FUTURO",

"company.mainTitle":
    "Tecnología para construir oportunidades.",

"company.description":
    "Quiero construir una empresa que no solamente busque crecer económicamente, sino que también sea capaz de generar empleo, conocimiento, innovación y oportunidades.",

"company.pillar1.title":
    "Tecnología",

"company.pillar1.text":
    "Crear soluciones digitales.",

"company.pillar2.title":
    "Personas",

"company.pillar2.text":
    "Crear oportunidades.",

"company.pillar3.title":
    "Innovación",

"company.pillar3.text":
    "Pensar más allá de lo conocido.",

"company.pillar4.title":
    "Impacto",

"company.pillar4.text":
    "Crear algo que beneficie al mundo.",


"world.label":
    "VISIÓN GLOBAL",

"world.title":
    "Una visión sin fronteras.",

"world.text":
    "Lo que comienza como un sueño personal puede convertirse en una idea capaz de cruzar fronteras.",
    "hero.small":
    "MI FUTURO COMIENZA AQUÍ",

"hero.description":
    "No quiero simplemente imaginar mi futuro. Quiero construirlo.",

"hero.button":
    "Conocer mi visión",

"hero.button2":
    "Ver mi camino",

"hero.scroll":
    "DESPLAZAR PARA EXPLORAR",

"hero.status":
    "SISTEMA ONLINE",
    "timeline.label":
    "MI CAMINO",

"timeline.title":
    "Del sueño a la realidad.",

"timeline.intro":
    "No tengo todo el futuro escrito, pero sí tengo una dirección. Cada etapa representa un paso hacia la persona que quiero llegar a ser.",

"timeline.stage1.title":
    "Estudiante",

"timeline.stage1.text":
    "Actualmente estoy estudiando Bachillerato en Informática y construyendo las bases que necesito para mi futuro.",

"timeline.stage2.title":
    "Ingeniería en Software / Sistemas",

"timeline.stage2.text":
    "Llegar a la universidad, profundizar mis conocimientos y aprender a crear sistemas capaces de resolver problemas reales.",

"timeline.stage3.title":
    "Profesional",

"timeline.stage3.text":
    "Entrar al mundo profesional, adquirir experiencia y aprender de personas que compartan mi pasión por la tecnología.",

"timeline.stage4.title":
    "Crear mi empresa",

"timeline.stage4.text":
    "Crear una empresa tecnológica que no solamente busque crecer, sino también generar oportunidades de trabajo y ayudar a otras personas a construir una vida digna.",

"timeline.stage5.title":
    "Expansión internacional",

"timeline.stage5.text":
    "Llevar mis proyectos más allá de mi entorno, expandir la empresa y trabajar con personas de diferentes partes del mundo.",

"timeline.stage6.title":
    "Tecnología + Medicina",

"timeline.stage6.text":
    "Explorar la unión entre tecnología, inteligencia artificial y medicina para ayudar a desarrollar soluciones que permitan mejorar la salud y la calidad de vida de las personas.",

"timeline.stage7.title":
    "Mi legado",

"timeline.stage7.text":
    "Cuando llegue el momento de retirarme, quiero poder descansar junto a mi familia y enseñar a mis hijos el valor del trabajo, la confianza y la perseverancia.",

"timeline.quote":
    "El futuro que soñé también será la oportunidad de alguien más."

    },


    /* =====================================
       ENGLISH
    ===================================== */

    en: {

        "nav.home": "Home",
        "nav.about": "My Story",
        "nav.vision": "My Vision",
        "nav.path": "My Path",
        "nav.legacy": "Legacy",

        "hero.status": "Building my future",
        "hero.greeting": "HELLO, I'M",
        "hero.title": "The future begins today.",

        "hero.description":
            "Computer Science student, future Software Engineer and creator of projects capable of transforming ideas into opportunities.",

        "hero.button":
            "Discover my vision",

        "hero.button2":
            "See my path",

        "hero.card1":
            "Next goal",

        "hero.card2":
            "Vision",

        "hero.card2value":
            "Without borders",

        "quote":
            "I don't only want to build my future. I want to build a future where others also have an opportunity.",

        "about.label":
            "ABOUT ME",

        "about.title":
            "The beginning of my story",

        "about.intro":
            "I am currently studying Computer Science in high school, a stage that I consider fundamental to begin building my future.",

        "about.text":
            "For me, computer science is not just a subject. It is a tool capable of turning ideas into real solutions and opening doors to new possibilities.",

        "about.text2":
            "My goal is to continue learning, attend university and study Software Engineering or Systems Engineering so I can prepare professionally and turn my ideas into projects.",

        "stats.education":
            "Current education",

        "stats.area":
            "Professional area",

        "stats.innovation":
            "My mindset",

        "stats.future":
            "My vision",

        "vision.label":
            "MY VISION",

        "vision.title":
            "Beyond my own future",

        "vision.intro":
            "My dream is not only about achieving personal success. I want to build something capable of growing and creating opportunities for other people.",

        "vision.card1.title":
            "Create jobs",

        "vision.card1.text":
            "Create opportunities for people who need a chance to begin and build a better life.",

        "vision.card2.title":
            "Teach",

        "vision.card2.text":
            "Create an environment where people can learn, improve and develop new skills.",

        "vision.card3.title":
            "Expand",

        "vision.card3.text":
            "Start from my surroundings and grow until reaching different parts of the world.",

        "vision.card4.title":
            "Technology & Medicine",

        "vision.card4.text":
            "Explore new technologies that can contribute to the future of medicine and improve people's lives.",

        "path.label":
            "MY PATH",

        "path.title":
            "From student to creator",

        "path.future":
            "FUTURE",

        "path.step1.title":
            "High School",

        "path.step1.text":
            "Strengthen my knowledge and prepare for the next level.",

        "path.step2.title":
            "University",

        "path.step2.text":
            "Study Software Engineering or Systems Engineering and develop new skills.",

        "path.step3.title":
            "Experience",

        "path.step3.text":
            "Work on important projects, learn from professionals and build experience.",

        "path.step4.title":
            "My Company",

        "path.step4.text":
            "Create a technology company and begin generating opportunities.",

        "path.step5.title":
            "Global Expansion",

        "path.step5.text":
            "Take my projects and my company to different parts of the world.",

        "goals.label":
            "GOALS",

        "goals.title":
            "What I want to achieve",

        "goals.short.title":
            "Short term",

        "goals.short.1":
            "Finish high school",

        "goals.short.2":
            "Improve my skills",

        "goals.short.3":
            "Learn programming",

        "goals.medium.title":
            "Medium term",

        "goals.medium.1":
            "Study engineering",

        "goals.medium.2":
            "Create projects",

        "goals.medium.3":
            "Gain experience",

        "goals.long.title":
            "Long term",

        "goals.long.1":
            "Create my company",

        "goals.long.2":
            "Generate employment",

        "goals.long.3":
            "Expand internationally",

        "legacy.label":
            "MY LEGACY",

        "legacy.title":
            "What do I want to leave behind?",

        "legacy.text":
            "I want my name to be remembered not only for what I built, but for the people I helped build their own future.",

        "legacy.family":
            "After achieving my goals, I want to enjoy a peaceful life with my family, surrounded by nature, and teach my children the value of work, confidence and perseverance.",

        "footer.text":
            "Building today the future I want to live tomorrow.",
            "skills.label": "SKILLS",

"skills.title":
    "What I am building",

"skills.intro":
    "Every skill I learn represents another piece of the person I want to become.",

"skills.card1.title":
    "Programming",

"skills.card1.text":
    "Turn ideas into systems and applications.",

"skills.card2.title":
    "Thinking",

"skills.card2.text":
    "Find solutions and learn from mistakes.",

"skills.card3.title":
    "Innovation",

"skills.card3.text":
    "Create new ideas for real-world problems.",

"skills.card4.title":
    "Leadership",

"skills.card4.text":
    "Learn how to lead and work with people.",

"tech.label":
    "FUTURE",

"tech.title":
    "Technology × Medicine",

"tech.description":
    "One of my dreams is to explore the connection between technology and medicine to help create solutions capable of improving people's lives.",

"tech.node1":
    "Software",

"tech.node2":
    "Artificial Intelligence",

"tech.node3":
    "Biotechnology",

"tech.node4":
    "Healthcare",

"company.label":
    "MY COMPANY",

"company.title":
    "A company with purpose",

"company.tag":
    "FUTURE",

"company.mainTitle":
    "Technology to create opportunities.",

"company.description":
    "I want to build a company that not only seeks economic growth, but is also capable of generating employment, knowledge, innovation and opportunities.",

"company.pillar1.title":
    "Technology",

"company.pillar1.text":
    "Create digital solutions.",

"company.pillar2.title":
    "People",

"company.pillar2.text":
    "Create opportunities.",

"company.pillar3.title":
    "Innovation",

"company.pillar3.text":
    "Think beyond what is known.",

"company.pillar4.title":
    "Impact",

"company.pillar4.text":
    "Create something that benefits the world.",

"world.label":
    "GLOBAL VISION",

"world.title":
    "A vision without borders.",

"world.text":
    "What begins as a personal dream can become an idea capable of crossing borders.",
    "hero.small":
    "MY FUTURE STARTS HERE",

"hero.description":
    "I don't just want to imagine my future. I want to build it.",

"hero.button":
    "Discover my vision",

"hero.button2":
    "See my journey",

"hero.scroll":
    "SCROLL TO EXPLORE",

"hero.status":
    "SYSTEM ONLINE",
    "timeline.label":
    "MY JOURNEY",

"timeline.title":
    "From dream to reality.",

"timeline.intro":
    "I don't have my entire future written down, but I do have a direction. Every stage represents a step toward the person I want to become.",

"timeline.stage1.title":
    "Student",

"timeline.stage1.text":
    "I am currently studying Information Technology and building the foundations I need for my future.",

"timeline.stage2.title":
    "Software / Systems Engineering",

"timeline.stage2.text":
    "Go to university, deepen my knowledge and learn how to create systems capable of solving real problems.",

"timeline.stage3.title":
    "Professional",

"timeline.stage3.text":
    "Enter the professional world, gain experience and learn from people who share my passion for technology.",

"timeline.stage4.title":
    "Build my company",

"timeline.stage4.text":
    "Create a technology company that not only seeks growth, but also creates employment opportunities and helps people build a dignified life.",

"timeline.stage5.title":
    "International expansion",

"timeline.stage5.text":
    "Take my projects beyond my surroundings, expand the company and work with people from different parts of the world.",

"timeline.stage6.title":
    "Technology + Medicine",

"timeline.stage6.text":
    "Explore the connection between technology, artificial intelligence and medicine to help develop solutions that improve health and quality of life.",

"timeline.stage7.title":
    "My legacy",

"timeline.stage7.text":
    "When the time comes to retire, I want to rest with my family and teach my children the value of work, confidence and perseverance.",

"timeline.quote":
    "The future I dreamed of will also become an opportunity for someone else."

    },


    /* =====================================
       中文
    ===================================== */

    zh: {

        "nav.home": "首页",
        "nav.about": "我的故事",
        "nav.vision": "我的愿景",
        "nav.path": "我的道路",
        "nav.legacy": "我的传承",

        "hero.status": "正在建设我的未来",
        "hero.greeting": "你好，我是",
        "hero.title": "未来始于今天。",

        "hero.description":
            "信息技术专业学生，未来的软件工程师，希望通过技术将想法转化为机会。",

        "hero.button":
            "了解我的愿景",

        "hero.button2":
            "查看我的道路",

        "hero.card1":
            "下一个目标",

        "hero.card2":
            "愿景",

        "hero.card2value":
            "没有边界",

        "quote":
            "我不仅想创造自己的未来，也想创造一个让其他人拥有机会的未来。",

        "about.label":
            "关于我",

        "about.title":
            "我的故事开始",

        "about.intro":
            "目前我正在学习信息技术，这是我开始建设未来的重要阶段。",

        "about.text":
            "对我来说，信息技术不仅是一门学科，它是一种能够将想法变成现实解决方案的工具。",

        "about.text2":
            "我的目标是继续学习，进入大学，学习软件工程或系统工程，并将我的想法转化为真正的项目。",

        "stats.education":
            "当前教育",

        "stats.area":
            "专业领域",

        "stats.innovation":
            "我的思维",

        "stats.future":
            "我的愿景",

        "vision.label":
            "我的愿景",

        "vision.title":
            "超越自己的未来",

        "vision.intro":
            "我的梦想不仅是获得个人成功。我希望建立一个能够成长并为其他人创造机会的事业。",

        "vision.card1.title":
            "创造就业",

        "vision.card1.text":
            "为需要机会开始新生活的人创造就业机会。",

        "vision.card2.title":
            "教育",

        "vision.card2.text":
            "创造一个让人们能够学习、进步和发展技能的环境。",

        "vision.card3.title":
            "全球发展",

        "vision.card3.text":
            "从自己的环境开始，逐渐发展到世界不同地区。",

        "vision.card4.title":
            "科技与医学",

        "vision.card4.text":
            "探索能够帮助未来医学并改善人类生活的新技术。",

        "path.label":
            "我的道路",

        "path.title":
            "从学生到创造者",

        "path.future":
            "未来",

        "path.step1.title":
            "高中",

        "path.step1.text":
            "加强知识并为下一个阶段做好准备。",

        "path.step2.title":
            "大学",

        "path.step2.text":
            "学习软件工程或系统工程并发展新的能力。",

        "path.step3.title":
            "经验",

        "path.step3.text":
            "参与重要项目，向专业人士学习并积累经验。",

        "path.step4.title":
            "我的公司",

        "path.step4.text":
            "创建一家科技公司并开始创造就业机会。",

        "path.step5.title":
            "全球扩张",

        "path.step5.text":
            "将我的项目和公司带到世界不同地区。",

        "goals.label":
            "目标",

        "goals.title":
            "我想实现什么",

        "goals.short.title":
            "短期",

        "goals.short.1":
            "完成高中",

        "goals.short.2":
            "提高我的技能",

        "goals.short.3":
            "学习编程",

        "goals.medium.title":
            "中期",

        "goals.medium.1":
            "学习工程",

        "goals.medium.2":
            "创建项目",

        "goals.medium.3":
            "获得经验",

        "goals.long.title":
            "长期",

        "goals.long.1":
            "创建自己的公司",

        "goals.long.2":
            "创造就业机会",

        "goals.long.3":
            "国际扩张",

        "legacy.label":
            "我的传承",

        "legacy.title":
            "当一切结束时，我想留下什么？",

        "legacy.text":
            "我希望我的名字不仅因为我创造的东西而被记住，更因为我帮助过的人能够创造自己的未来。",

        "legacy.family":
            "实现目标后，我希望和家人一起过平静的生活，在大自然中生活，并教导我的孩子努力、自信和坚持的价值。",

        "footer.text":
            "今天建设我明天想生活的未来。",
            "skills.label": "技能",

"skills.title":
    "我正在建设的能力",

"skills.intro":
    "我学习的每一项技能，都是成为理想中的自己的重要组成部分。",

"skills.card1.title":
    "编程",

"skills.card1.text":
    "将想法转化为系统和应用程序。",

"skills.card2.title":
    "思维",

"skills.card2.text":
    "寻找解决方案并从错误中学习。",

"skills.card3.title":
    "创新",

"skills.card3.text":
    "为现实问题创造新的想法。",

"skills.card4.title":
    "领导力",

"skills.card4.text":
    "学习如何领导并与他人合作。",

"tech.label":
    "未来",

"tech.title":
    "科技 × 医学",

"tech.description":
    "我的梦想之一是探索科技与医学之间的联系，帮助创造能够改善人们生活的解决方案。",

"tech.node1":
    "软件",

"tech.node2":
    "人工智能",

"tech.node3":
    "生物技术",

"tech.node4":
    "健康",

"company.label":
    "我的公司",

"company.title":
    "一家有使命的公司",

"company.tag":
    "未来",

"company.mainTitle":
    "用科技创造机会。",

"company.description":
    "我希望建立一家不仅追求经济增长，而且能够创造就业、知识、创新和机会的公司。",

"company.pillar1.title":
    "科技",

"company.pillar1.text":
    "创造数字解决方案。",

"company.pillar2.title":
    "人才",

"company.pillar2.text":
    "创造机会。",

"company.pillar3.title":
    "创新",

"company.pillar3.text":
    "思考未知的可能性。",

"company.pillar4.title":
    "影响",

"company.pillar4.text":
    "创造能够帮助世界的事物。",

"world.label":
    "全球愿景",

"world.title":
    "没有边界的愿景。",

"world.text":
    "一个个人梦想，可以逐渐成为跨越国界的想法。",
    "hero.small":
    "我的未来从这里开始",

"hero.description":
    "我不只是想象我的未来，我想亲手创造它。",

"hero.button":
    "了解我的愿景",

"hero.button2":
    "查看我的道路",

"hero.scroll":
    "向下探索",

"hero.status":
    "系统在线",
    "timeline.label":
    "我的道路",

"timeline.title":
    "从梦想走向现实。",

"timeline.intro":
    "我无法写下完整的未来，但我知道自己前进的方向。每一个阶段，都是成为理想中的自己的重要一步。",

"timeline.stage1.title":
    "学生",

"timeline.stage1.text":
    "目前我正在学习信息技术，并为自己的未来打下基础。",

"timeline.stage2.title":
    "软件 / 系统工程",

"timeline.stage2.text":
    "进入大学，深入学习专业知识，并学习如何创造能够解决现实问题的系统。",

"timeline.stage3.title":
    "专业人士",

"timeline.stage3.text":
    "进入职业领域，积累经验，并向拥有共同技术热情的人学习。",

"timeline.stage4.title":
    "建立我的公司",

"timeline.stage4.text":
    "建立一家科技公司，不仅追求成长，也创造就业机会，帮助更多人拥有有尊严的生活。",

"timeline.stage5.title":
    "国际扩张",

"timeline.stage5.text":
    "让我的项目走向更广阔的世界，与来自不同国家的人一起工作。",

"timeline.stage6.title":
    "科技 + 医学",

"timeline.stage6.text":
    "探索科技、人工智能与医学之间的联系，帮助开发改善健康和生活质量的解决方案。",

"timeline.stage7.title":
    "我的传承",

"timeline.stage7.text":
    "当未来退休时，我希望能够和家人一起生活，并教会我的孩子努力、自信和坚持的价值。",

"timeline.quote":
    "我梦想中的未来，也将成为其他人的机会。"

    },


    /* =====================================
       PORTUGUÊS
    ===================================== */

    pt: {

        "nav.home": "Início",
        "nav.about": "Minha história",
        "nav.vision": "Minha visão",
        "nav.path": "Meu caminho",
        "nav.legacy": "Legado",

        "hero.status": "Construindo meu futuro",
        "hero.greeting": "OLÁ, EU SOU",
        "hero.title": "O futuro começa hoje.",

        "hero.description":
            "Estudante de Informática, futuro Engenheiro de Software e criador de projetos capazes de transformar ideias em oportunidades.",

        "hero.button":
            "Conhecer minha visão",

        "hero.button2":
            "Ver meu caminho",

        "hero.card1":
            "Próximo objetivo",

        "hero.card2":
            "Visão",

        "hero.card2value":
            "Sem fronteiras",

        "quote":
            "Eu não quero apenas construir o meu futuro. Quero construir um futuro onde outras pessoas também tenham uma oportunidade.",

        "about.label":
            "SOBRE MIM",

        "about.title":
            "O começo da minha história",

        "about.intro":
            "Atualmente estou estudando Informática no ensino médio, uma etapa que considero fundamental para começar a construir meu futuro.",

        "about.text":
            "Para mim, a informática não é apenas uma matéria. É uma ferramenta capaz de transformar ideias em soluções reais e abrir portas para novas possibilidades.",

        "about.text2":
            "Meu objetivo é continuar aprendendo, entrar na universidade e estudar Engenharia de Software ou Sistemas para me preparar profissionalmente e transformar minhas ideias em projetos.",

        "stats.education":
            "Formação atual",

        "stats.area":
            "Área profissional",

        "stats.innovation":
            "Minha mentalidade",

        "stats.future":
            "Minha visão",

        "vision.label":
            "MINHA VISÃO",

        "vision.title":
            "Além do meu próprio futuro",

        "vision.intro":
            "Meu sonho não é apenas alcançar o sucesso pessoal. Quero construir algo capaz de crescer e criar oportunidades para outras pessoas.",

        "vision.card1.title":
            "Criar empregos",

        "vision.card1.text":
            "Criar oportunidades para pessoas que precisam de uma chance para começar e construir uma vida melhor.",

        "vision.card2.title":
            "Ensinar",

        "vision.card2.text":
            "Criar um ambiente onde as pessoas possam aprender, melhorar e desenvolver novas habilidades.",

        "vision.card3.title":
            "Expandir",

        "vision.card3.text":
            "Começar no meu ambiente e crescer até alcançar diferentes partes do mundo.",

        "vision.card4.title":
            "Tecnologia e medicina",

        "vision.card4.text":
            "Explorar novas tecnologias que possam contribuir para o futuro da medicina e melhorar a vida das pessoas.",

        "path.label":
            "MEU CAMINHO",

        "path.title":
            "De estudante a criador",

        "path.future":
            "FUTURO",

        "path.step1.title":
            "Ensino médio",

        "path.step1.text":
            "Fortalecer meus conhecimentos e me preparar para o próximo nível.",

        "path.step2.title":
            "Universidade",

        "path.step2.text":
            "Estudar Engenharia de Software ou Sistemas e desenvolver novas capacidades.",

        "path.step3.title":
            "Experiência",

        "path.step3.text":
            "Trabalhar em projetos importantes, aprender com profissionais e construir experiência.",

        "path.step4.title":
            "Minha empresa",

        "path.step4.text":
            "Criar uma empresa de tecnologia e começar a gerar oportunidades.",

        "path.step5.title":
            "Expansão mundial",

        "path.step5.text":
            "Levar meus projetos e minha empresa para diferentes partes do mundo.",

        "goals.label":
            "OBJETIVOS",

        "goals.title":
            "O que quero alcançar",

        "goals.short.title":
            "Curto prazo",

        "goals.short.1":
            "Terminar o ensino médio",

        "goals.short.2":
            "Melhorar minhas habilidades",

        "goals.short.3":
            "Aprender programação",

        "goals.medium.title":
            "Médio prazo",

        "goals.medium.1":
            "Estudar engenharia",

        "goals.medium.2":
            "Criar projetos",

        "goals.medium.3":
            "Obter experiência",

        "goals.long.title":
            "Longo prazo",

        "goals.long.1":
            "Criar minha empresa",

        "goals.long.2":
            "Gerar empregos",

        "goals.long.3":
            "Expandir internacionalmente",

        "legacy.label":
            "MEU LEGADO",

        "legacy.title":
            "O que quero deixar quando tudo terminar?",

        "legacy.text":
            "Quero que meu nome seja lembrado não apenas pelo que construí, mas pelas pessoas que ajudei a construir seu próprio futuro.",

        "legacy.family":
            "Depois de alcançar meus objetivos, quero desfrutar de uma vida tranquila com minha família, cercado pela natureza, e ensinar aos meus filhos o valor do trabalho, da confiança e da perseverança.",

        "footer.text":
            "Construindo hoje o futuro que quero viver amanhã.",
            "skills.label": "HABILIDADES",

"skills.title":
    "O que estou construindo",

"skills.intro":
    "Cada habilidade que aprendo representa mais uma parte da pessoa que quero me tornar.",

"skills.card1.title":
    "Programação",

"skills.card1.text":
    "Transformar ideias em sistemas e aplicações.",

"skills.card2.title":
    "Pensamento",

"skills.card2.text":
    "Encontrar soluções e aprender com os erros.",

"skills.card3.title":
    "Inovação",

"skills.card3.text":
    "Criar novas ideias para problemas reais.",

"skills.card4.title":
    "Liderança",

"skills.card4.text":
    "Aprender a liderar e trabalhar com pessoas.",

"tech.label":
    "FUTURO",

"tech.title":
    "Tecnologia × Medicina",

"tech.description":
    "Um dos meus sonhos é explorar a conexão entre tecnologia e medicina para ajudar a criar soluções capazes de melhorar a vida das pessoas.",

"tech.node1":
    "Software",

"tech.node2":
    "Inteligência Artificial",

"tech.node3":
    "Biotecnologia",

"tech.node4":
    "Saúde",

"company.label":
    "MINHA EMPRESA",

"company.title":
    "Uma empresa com propósito",

"company.tag":
    "FUTURO",

"company.mainTitle":
    "Tecnologia para criar oportunidades.",

"company.description":
    "Quero construir uma empresa que não busque apenas crescimento econômico, mas que também seja capaz de gerar empregos, conhecimento, inovação e oportunidades.",

"company.pillar1.title":
    "Tecnologia",

"company.pillar1.text":
    "Criar soluções digitais.",

"company.pillar2.title":
    "Pessoas",

"company.pillar2.text":
    "Criar oportunidades.",

"company.pillar3.title":
    "Inovação",

"company.pillar3.text":
    "Pensar além do conhecido.",

"company.pillar4.title":
    "Impacto",

"company.pillar4.text":
    "Criar algo que beneficie o mundo.",

"world.label":
    "VISÃO GLOBAL",

"world.title":
    "Uma visão sem fronteiras.",

"world.text":
    "O que começa como um sonho pessoal pode se transformar em uma ideia capaz de atravessar fronteiras.",
    "hero.small":
    "MEU FUTURO COMEÇA AQUI",

"hero.description":
    "Eu não quero apenas imaginar meu futuro. Quero construí-lo.",

"hero.button":
    "Conhecer minha visão",

"hero.button2":
    "Ver minha jornada",

"hero.scroll":
    "ROLE PARA EXPLORAR",

"hero.status":
    "SISTEMA ONLINE",
    "timeline.label":
    "MINHA JORNADA",

"timeline.title":
    "Do sonho à realidade.",

"timeline.intro":
    "Eu não tenho todo o meu futuro escrito, mas tenho uma direção. Cada etapa representa um passo em direção à pessoa que quero me tornar.",

"timeline.stage1.title":
    "Estudante",

"timeline.stage1.text":
    "Atualmente estou estudando Informática e construindo as bases que preciso para o meu futuro.",

"timeline.stage2.title":
    "Engenharia de Software / Sistemas",

"timeline.stage2.text":
    "Entrar na universidade, aprofundar meus conhecimentos e aprender a criar sistemas capazes de resolver problemas reais.",

"timeline.stage3.title":
    "Profissional",

"timeline.stage3.text":
    "Entrar no mundo profissional, adquirir experiência e aprender com pessoas que compartilham minha paixão pela tecnologia.",

"timeline.stage4.title":
    "Criar minha empresa",

"timeline.stage4.text":
    "Criar uma empresa de tecnologia que não busque apenas crescimento, mas também gere oportunidades de trabalho e ajude outras pessoas a construir uma vida digna.",

"timeline.stage5.title":
    "Expansão internacional",

"timeline.stage5.text":
    "Levar meus projetos para além do meu ambiente, expandir a empresa e trabalhar com pessoas de diferentes partes do mundo.",

"timeline.stage6.title":
    "Tecnologia + Medicina",

"timeline.stage6.text":
    "Explorar a conexão entre tecnologia, inteligência artificial e medicina para ajudar a desenvolver soluções que melhorem a saúde e a qualidade de vida.",

"timeline.stage7.title":
    "Meu legado",

"timeline.stage7.text":
    "Quando chegar o momento de me aposentar, quero descansar com minha família e ensinar aos meus filhos o valor do trabalho, da confiança e da perseverança.",

"timeline.quote":
    "O futuro que sonhei também será uma oportunidade para outra pessoa."

    }

};


/* =========================================
   CAMBIAR IDIOMA
========================================= */

const languageButtons =
    document.querySelectorAll("[data-lang]");


languageButtons.forEach(button => {

    button.addEventListener("click", () => {

        const selectedLanguage =
            button.getAttribute("data-lang");

        changeLanguage(selectedLanguage);

    });

});


function changeLanguage(language) {

    /* Buscar traducciones */

    const selectedTranslations =
        translations[language];


    if (!selectedTranslations) {
        return;
    }


    /* Cambiar elementos */

    document
        .querySelectorAll("[data-i18n]")
        .forEach(element => {

            const key =
                element.getAttribute("data-i18n");

            if (selectedTranslations[key]) {

                element.textContent =
                    selectedTranslations[key];

            }

        });


    /* Cambiar idioma del HTML */

    document.documentElement.lang = language;


    /* Actualizar botón */

    currentLanguage.textContent =
        language.toUpperCase();


    /* Cerrar menú */

    languageMenu.classList.remove("active");


    /* Guardar idioma */

    localStorage.setItem(
        "preferredLanguage",
        language
    );

}


/* =========================================
   CARGAR IDIOMA GUARDADO
========================================= */

const savedLanguage =
    localStorage.getItem("preferredLanguage");


if (savedLanguage && translations[savedLanguage]) {

    changeLanguage(savedLanguage);

}


/* =========================================
   ANIMACIÓN AL HACER SCROLL
========================================= */

const animatedElements =
    document.querySelectorAll(
        ".vision-card, .stat-card, .goal-card, .timeline-item"
    );


const observer =
    new IntersectionObserver(
        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                }

            });

        },
        {
            threshold: 0.15
        }
    );


animatedElements.forEach(element => {

    observer.observe(element);

});


/* =========================================
   MENÚ MÓVIL
========================================= */

const menuToggle =
    document.getElementById("menuToggle");


const navLinks =
    document.querySelector(".nav-links");


menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("mobile-active");

});
/* =========================================
   HERO 3D — FUTURO SOÑADO
========================================= */

function initFuture3D() {

    const container = document.getElementById("hero-3d");

    if (!container || typeof THREE === "undefined") {
        return;
    }


    /* =====================================
       ESCENA
    ===================================== */

    const scene = new THREE.Scene();


    /* =====================================
       CÁMARA
    ===================================== */

    const camera = new THREE.PerspectiveCamera(

        60,

        container.clientWidth /
        container.clientHeight,

        0.1,

        1000

    );

    camera.position.z = 6;


    /* =====================================
       RENDERER
    ===================================== */

    const renderer = new THREE.WebGLRenderer({

        antialias: true,

        alpha: true

    });


    renderer.setPixelRatio(

        Math.min(window.devicePixelRatio, 2)

    );


    renderer.setSize(

        container.clientWidth,

        container.clientHeight

    );


    container.appendChild(renderer.domElement);


    /* =====================================
       NÚCLEO CENTRAL
    ===================================== */

    const coreGeometry =
        new THREE.IcosahedronGeometry(1.1, 2);


    const coreMaterial =
        new THREE.MeshBasicMaterial({

            color: 0x00d9ff,

            wireframe: true,

            transparent: true,

            opacity: 0.35

        });


    const core =
        new THREE.Mesh(
            coreGeometry,
            coreMaterial
        );


    scene.add(core);


    /* =====================================
       ESFERA INTERIOR
    ===================================== */

    const innerGeometry =
        new THREE.SphereGeometry(
            0.65,
            32,
            32
        );


    const innerMaterial =
        new THREE.MeshBasicMaterial({

            color: 0x6c63ff,

            transparent: true,

            opacity: 0.15

        });


    const inner =
        new THREE.Mesh(
            innerGeometry,
            innerMaterial
        );


    scene.add(inner);


    /* =====================================
       ANILLOS
    ===================================== */

    const rings = [];


    for (let i = 0; i < 3; i++) {

        const ringGeometry =
            new THREE.TorusGeometry(

                1.5 + i * 0.35,

                0.008,

                8,

                100

            );


        const ringMaterial =
            new THREE.MeshBasicMaterial({

                color:
                    i % 2 === 0
                        ? 0x00d9ff
                        : 0x6c63ff,

                transparent: true,

                opacity: 0.35

            });


        const ring =
            new THREE.Mesh(
                ringGeometry,
                ringMaterial
            );


        ring.rotation.x =
            Math.random() * Math.PI;


        ring.rotation.y =
            Math.random() * Math.PI;


        ring.rotation.z =
            Math.random() * Math.PI;


        scene.add(ring);

        rings.push(ring);

    }


    /* =====================================
       PARTÍCULAS
    ===================================== */

    const particleCount = 900;

    const particlePositions =
        new Float32Array(
            particleCount * 3
        );


    for (let i = 0; i < particleCount; i++) {

        const radius =
            3 + Math.random() * 8;


        const theta =
            Math.random() * Math.PI * 2;


        const phi =
            Math.acos(
                2 * Math.random() - 1
            );


        particlePositions[i * 3] =
            radius *
            Math.sin(phi) *
            Math.cos(theta);


        particlePositions[i * 3 + 1] =
            radius *
            Math.sin(phi) *
            Math.sin(theta);


        particlePositions[i * 3 + 2] =
            radius *
            Math.cos(phi);

    }


    const particleGeometry =
        new THREE.BufferGeometry();


    particleGeometry.setAttribute(

        "position",

        new THREE.BufferAttribute(
            particlePositions,
            3
        )

    );


    const particleMaterial =
        new THREE.PointsMaterial({

            color: 0x00d9ff,

            size: 0.018,

            transparent: true,

            opacity: 0.7

        });


    const particles =
        new THREE.Points(

            particleGeometry,

            particleMaterial

        );


    scene.add(particles);


    /* =====================================
       MOUSE
    ===================================== */

    const mouse = {

        x: 0,

        y: 0

    };


    window.addEventListener(
        "mousemove",
        (event) => {

            mouse.x =
                (event.clientX /
                window.innerWidth) * 2 - 1;


            mouse.y =
                -(event.clientY /
                window.innerHeight) * 2 + 1;

        }
    );


    /* =====================================
       ANIMACIÓN
    ===================================== */

    const clock =
        new THREE.Clock();


    function animate() {

        requestAnimationFrame(animate);


        const elapsed =
            clock.getElapsedTime();


        /* Núcleo */

        core.rotation.x =
            elapsed * 0.15;

        core.rotation.y =
            elapsed * 0.25;


        inner.scale.setScalar(

            1 +
            Math.sin(elapsed * 2) *
            0.05

        );


        /* Anillos */

        rings.forEach((ring, index) => {

            ring.rotation.x +=
                0.001 * (index + 1);

            ring.rotation.y +=
                0.002 * (index + 1);

        });


        /* Partículas */

        particles.rotation.y =
            elapsed * 0.015;


        particles.rotation.x =
            elapsed * 0.005;


        /* Movimiento del mouse */

        camera.position.x +=
            (
                mouse.x * 0.4 -
                camera.position.x
            ) * 0.025;


        camera.position.y +=
            (
                mouse.y * 0.25 -
                camera.position.y
            ) * 0.025;


        camera.lookAt(
            scene.position
        );


        renderer.render(
            scene,
            camera
        );

    }


    animate();


    /* =====================================
       RESPONSIVE
    ===================================== */

    window.addEventListener(
        "resize",
        () => {

            const width =
                container.clientWidth;

            const height =
                container.clientHeight;


            camera.aspect =
                width / height;


            camera.updateProjectionMatrix();


            renderer.setSize(
                width,
                height
            );

        }
    );

}


/* Inicializar */

document.addEventListener(
    "DOMContentLoaded",
    initFuture3D
);
/* =========================================
   TIMELINE SCROLL ANIMATION
========================================= */

function initTimelineAnimation() {

    const timelineItems =
        document.querySelectorAll(".timeline-item");


    if (!timelineItems.length) {
        return;
    }


    const observer =
        new IntersectionObserver(

            (entries) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "visible"
                        );

                        observer.unobserve(
                            entry.target
                        );

                    }

                });

            },

            {
                threshold: 0.15
            }

        );


    timelineItems.forEach((item) => {

        observer.observe(item);

    });

}


document.addEventListener(
    "DOMContentLoaded",
    initTimelineAnimation
);
/* =========================================
   MAPA MUNDIAL DE PARTÍCULAS
========================================= */

const canvas = document.getElementById("worldCanvas");

if (canvas) {

    const ctx = canvas.getContext("2d");

    let particles = [];
    let connections = [];

    let mouse = {
        x: null,
        y: null,
        radius: 120
    };


    /* =========================================
       AJUSTAR CANVAS
    ========================================= */

    function resizeCanvas() {

        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;

        createWorld();
    }


    /* =========================================
       CONTINENTES
       
       Coordenadas simplificadas.
       No es un mapa exacto:
       representa visualmente los continentes
       mediante partículas.
    ========================================= */

    const continents = [

        // América del Norte
        [
            [-170, 70],
            [-150, 72],
            [-130, 65],
            [-120, 55],
            [-110, 50],
            [-100, 45],
            [-90, 40],
            [-80, 30],
            [-85, 20]
        ],

        // América del Sur
        [
            [-80, 10],
            [-70, 0],
            [-65, -15],
            [-60, -30],
            [-55, -45],
            [-50, -55],
            [-45, -40],
            [-40, -20],
            [-45, 0],
            [-60, 10]
        ],

        // Europa
        [
            [-10, 35],
            [0, 45],
            [15, 55],
            [30, 60],
            [40, 55],
            [30, 45],
            [20, 40],
            [10, 35]
        ],

        // África
        [
            [-15, 35],
            [5, 35],
            [20, 25],
            [30, 10],
            [25, -10],
            [15, -30],
            [5, -35],
            [-5, -20],
            [-15, 0],
            [-20, 20]
        ],

        // Asia
        [
            [30, 55],
            [50, 65],
            [80, 65],
            [110, 55],
            [140, 50],
            [150, 35],
            [130, 25],
            [110, 20],
            [90, 25],
            [70, 30],
            [50, 40]
        ],

        // Australia
        [
            [110, -15],
            [130, -10],
            [150, -20],
            [155, -35],
            [140, -40],
            [120, -35],
            [110, -25]
        ]

    ];


    /* =========================================
       CONVERTIR COORDENADAS
    ========================================= */

    function project(lat, lon) {

        const x =
            ((lon + 180) / 360) *
            canvas.width;

        const y =
            ((90 - lat) / 180) *
            canvas.height;

        return {
            x,
            y
        };
    }


    /* =========================================
       CREAR PARTÍCULAS
    ========================================= */

    function createWorld() {

        particles = [];

        continents.forEach(continent => {

            for (let i = 0; i < 100; i++) {

                const point =
                    continent[
                        Math.floor(
                            Math.random() *
                            continent.length
                        )
                    ];

                const lat =
                    point[1] +
                    (Math.random() - 0.5) * 10;

                const lon =
                    point[0] +
                    (Math.random() - 0.5) * 10;

                const position =
                    project(lat, lon);

                particles.push({

                    x: position.x,

                    y: position.y,

                    baseX: position.x,

                    baseY: position.y,

                    size:
                        Math.random() * 1.5 + 0.5,

                    alpha:
                        Math.random() * 0.6 + 0.3,

                    speed:
                        Math.random() * 0.02 + 0.005,

                    phase:
                        Math.random() * Math.PI * 2

                });

            }

        });

        /*
         * Partículas adicionales
         * para hacer que el mapa
         * se vea más orgánico.
         */

        for (let i = 0; i < 180; i++) {

            const x =
                Math.random() *
                canvas.width;

            const y =
                Math.random() *
                canvas.height;

            particles.push({

                x,
                y,

                baseX: x,
                baseY: y,

                size:
                    Math.random() * 1.2 + 0.3,

                alpha:
                    Math.random() * 0.25,

                speed:
                    Math.random() * 0.02,

                phase:
                    Math.random() * Math.PI * 2

            });

        }

    }


    /* =========================================
       CONEXIONES
    ========================================= */

    function drawConnections() {

        for (
            let i = 0;
            i < particles.length;
            i++
        ) {

            for (
                let j = i + 1;
                j < particles.length;
                j++
            ) {

                const p1 = particles[i];
                const p2 = particles[j];

                const dx =
                    p1.x - p2.x;

                const dy =
                    p1.y - p2.y;

                const distance =
                    Math.sqrt(
                        dx * dx +
                        dy * dy
                    );

                if (distance < 70) {

                    const opacity =
                        (1 - distance / 70) *
                        0.12;

                    ctx.beginPath();

                    ctx.moveTo(
                        p1.x,
                        p1.y
                    );

                    ctx.lineTo(
                        p2.x,
                        p2.y
                    );

                    ctx.strokeStyle =
                        `rgba(130, 145, 255, ${opacity})`;

                    ctx.lineWidth = 0.5;

                    ctx.stroke();

                }

            }

        }

    }


    /* =========================================
       DIBUJAR PARTÍCULAS
    ========================================= */

    function drawParticles(time) {

        particles.forEach(particle => {

            /*
             * Movimiento suave
             */

            particle.x =
                particle.baseX +
                Math.sin(
                    time * particle.speed +
                    particle.phase
                ) * 2;

            particle.y =
                particle.baseY +
                Math.cos(
                    time * particle.speed +
                    particle.phase
                ) * 2;


            /*
             * Interacción con el mouse
             */

            if (
                mouse.x !== null &&
                mouse.y !== null
            ) {

                const dx =
                    particle.x - mouse.x;

                const dy =
                    particle.y - mouse.y;

                const distance =
                    Math.sqrt(
                        dx * dx +
                        dy * dy
                    );

                if (
                    distance <
                    mouse.radius
                ) {

                    const force =
                        (mouse.radius -
                            distance) /
                        mouse.radius;

                    particle.x +=
                        (dx / distance) *
                        force *
                        15;

                    particle.y +=
                        (dy / distance) *
                        force *
                        15;

                }

            }


            /*
             * Dibujar punto
             */

            ctx.beginPath();

            ctx.arc(
                particle.x,
                particle.y,
                particle.size,
                0,
                Math.PI * 2
            );

            ctx.fillStyle =
                `rgba(150, 160, 255, ${particle.alpha})`;

            ctx.fill();

        });

    }


    /* =========================================
       ANIMACIÓN
    ========================================= */

    function animate(time) {

        ctx.clearRect(
            0,
            0,
            canvas.width,
            canvas.height
        );

        drawConnections();

        drawParticles(time);

        requestAnimationFrame(animate);

    }


    /* =========================================
       MOUSE
    ========================================= */

    canvas.addEventListener(
        "mousemove",
        function(event) {

            const rect =
                canvas.getBoundingClientRect();

            mouse.x =
                event.clientX -
                rect.left;

            mouse.y =
                event.clientY -
                rect.top;

        }
    );


    canvas.addEventListener(
        "mouseleave",
        function() {

            mouse.x = null;
            mouse.y = null;

        }
    );


    /* =========================================
       INICIAR
    ========================================= */

    window.addEventListener(
        "resize",
        resizeCanvas
    );

    resizeCanvas();

    requestAnimationFrame(animate);

}