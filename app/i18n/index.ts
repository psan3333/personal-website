"use client";

import i18n from "i18next";
import { initReactI18next } from "react-i18next";

i18n
    .use(initReactI18next)
    .init({
        lng: "en",
        fallbackLng: "en",
        interpolation: {
            escapeValue: false
        },
        resources: {
            en: {
                translation: {
                    nav: {
                        home: "Home",
                        about: "Profile",
                        techStack: "Toolchain",
                        projects: "Artifacts",
                        qa: "Queries",
                        contact: "Uplink",
                        openMenu: "Open navigation",
                        closeMenu: "Close navigation",
                        language: "Switch language",
                    },
                    lab: {
                        sections: {
                            about: "OPERATOR.LOG",
                            tech: "TOOLCHAIN.SCAN",
                            projects: "ARTIFACT.ARCHIVE",
                            qa: "QUERY.INTERFACE",
                            contact: "UPLINK.CHANNEL",
                        },
                        active: "ACTIVE",
                        online: "ONLINE",
                    },
                    hero: {
                        kicker: "PERSONAL LAB // NODE.01 // SYSTEM ONLINE",
                        hello: "operator //",
                        me: "Tsarev Alexey",
                        fullstack: "Fullstack / Deep Learning",
                        dev: "Engineer",
                        desc: "I build web systems and train deep-learning models — from React interfaces and Go services to PyTorch pipelines and LLM tooling.",
                        viewWork: "Inspect artifacts",
                        getInTouch: "Open uplink",
                        statusLabel: "STATUS",
                        statusValue: "ONLINE",
                        baseLabel: "BASE",
                        baseValue: "Barnaul, RU // UTC+7",
                        focusLabel: "FOCUS",
                        focusValue: "DEEP LEARNING / FULLSTACK",
                        scroll: "Next module",
                    },
                    aboutMe: {
                        about: "Operator",
                        me: "log",
                        title: "Field notes from the lab: background, current focus and operating principles",
                        "0": {
                            title: "Off-grid research",
                            text: "Outside the main loop I probe Go libraries and pentest tooling, keep the body maintained with sport and long walks, and run chess as a tactical side-process."
                        },
                        "1": {
                            title: "Core work",
                            text: "Fullstack by background, deep learning by current focus: TypeScript and React on the interface, Go and Python on the backend, PostgreSQL and MongoDB for storage, PyTorch and the LLM stack for model work."
                        },
                        "2": {
                            title: "Debug mindset",
                            text: "No problem survives enough time and logs. When I hit an unknown, I isolate it, learn the missing piece fast and ship the fix."
                        },
                        "3": {
                            title: "Tool-assisted R&D",
                            text: "OpenCode and DeepSeek are part of the loop for boilerplate and fast research. I track fresh repos and engineering notes across GitHub, Habr and vc.ru."
                        }
                    },
                    techStack: {
                        tech: "Tech",
                        stack: "arsenal",
                        caption: "Current loadout: web systems, data tooling and deep-learning pipelines.",
                        manifest: "TOOLCHAIN.MANIFEST",
                        nominal: "ALL SYSTEMS NOMINAL",
                        modules: "{{count}} MODULES",
                        neuralLabel: "NEURAL.NET // FORWARD PASS",
                        neuralActive: "INFERENCE: ACTIVE",
                        neuralHint: "POINTER: ROTATE FIELD",
                        neuralAlt:
                            "Decorative visualization of a five-layer neural network with signal pulses passing between nodes.",
                    },
                    projects: {
                        featured: "Experiment",
                        projects: "log",
                        label: "Four builds from the lab archive — web systems, automation tools and experiments.",
                        github: "Open full archive on GitHub",
                        source: "Inspect source",
                        build: "BUILD.ACTIVE",
                        projList: {
                            FLAT: "Property-deal platform with a remote transaction pipeline: listings, document exchange and electronic signing for rental deals.",
                            Schedule: "Mobile task-analytics app: behavioural data, charts and optional AI analysis through an external LLM API.",
                            AntiBS: "Chromium extension that logs browsing activity and blocks chosen domains on demand — a personal telemetry filter.",
                            "Collab Bot": "Telegram bot that spins up a space for exchanging ideas, finding partners and advertising personal services.",
                        }
                    },
                    contactMe: {
                        getIn: "Open",
                        touch: "uplink",
                        label: "Have a project, a research collaboration or a job offer? Open a channel — the terminal is listening.",
                        copyEmail: "Copy address",
                        copied: "Address copied",
                        availability: "Accepting collaboration, freelance builds and engineering conversations — especially fullstack and deep-learning work.",
                        panelLabel: "UPLINK.TERMINAL",
                        channelOpen: "CHANNEL OPEN",
                    },
                    footer: {
                        made: "Made",
                        with: "with",
                        and: "and",
                        status: "LAB ONLINE // BARNAUL, RU // UTC+7",
                        backToTop: "Back to top",
                    },
                    qa: {
                        label: "Queries read from local memory — likely questions and honest answers.",
                        "0": {
                            title: "Target compensation",
                            answer: "During the internship, 60 000 roubles per month feels fair; after that, from 120 000 roubles with room to grow based on performance. My target is 300 000 roubles per month — that feels achievable."
                        },
                        "1": {
                            title: "Education / background",
                            answer: "Bachelor's degree from Novosibirsk State University, Institute of Intellectual Robotics — Mechatronics and Robotics, graduated in June 2025."
                        },
                        "2": {
                            title: "English proficiency",
                            answer: "I haven't taken a formal English test, so this is a self-assessment: B2. I understand spoken English well, read technical English fluently with occasional translation help, and can hold a conversation — I just haven't had much real-world speaking practice yet. Like any skill, it improves quickly with use."
                        },
                        "3": {
                            title: "Preferred work",
                            answer: "I'm open to fullstack and deep-learning work: building and maintaining web services and interfaces, training and evaluating models, wiring LLM pipelines, and handling the data around them. I'm especially glad to join new products where I can take a feature from idea to production."
                        },
                        "4": {
                            title: "Current location",
                            answer: "Based in Barnaul, Russia. Remote work is not a problem. I plan to relocate to Novosibirsk once I find the right fullstack or deep-learning role."
                        },
                        "5": {
                            title: "Current dev grade",
                            answer: "I have little commercial development experience so far, so on the job market I place myself at intern/junior level. By raw skill I'd say middle, but let's be honest: with limited commercial experience, I'm fine starting as an intern or junior and growing from there."
                        },
                        "6": {
                            title: "Soft skills / human interface",
                            answer: `
* I can give a presentation in front of any size of audience — even unprepared, as long as I know the topic; this has already happened more than once.
* Sales and negotiation: I can quickly read what a person or company needs and frame a product around that need.
* Conflict resolution: I stay calm, listen first and de-escalate; arguing over low-stakes details isn't useful to me.
* Critical thinking: built deliberately through work on my character and assumptions — growing a growth mindset after living in a poor environment was hard.
* Communication: if a conversation has a purpose, I can start it with anyone — colleagues, users or strangers. On the job this isn't a problem.

The list could go on, especially on the sales side, but this covers the essentials — the rest is in my hh.ru resume.
                            `
                        },
                        "7": {
                            title: "Beyond the main curriculum",
                            answer: `
* Starting from my 3rd year at NSU, regular body training — about 3 sessions a week on average.
* In my 3rd year I took a business administration course at the SBMA business club and joined SMBA season XIII; from season XIV I helped the club as a volunteer.
* In season XIII of SMBA I built a fullstack real estate aggregator for property promotion with a path toward digital registration and signing of rental transactions (FLAT).
* In 2023 I worked as a laboratory assistant (programmer) at the Institute of Thermophysics SB RAS.
* From my 3rd year at NSU I helped organize freshman initiation events at the Institute of Intellectual Robotics.
* In August 2024 I built a Telegram bot for finding sports partners (Sportics Bot — now being reworked into Collab Bot).
* In September 2024 my colleague and I started a running club for the SBMA business club; I left the club in June 2025.
* From the middle of my 3rd year I worked with a psychologist on fears and mental barriers that got in the way of interacting, learning and acting; in my 4th year I joined a psychotherapy group to work on social skills and help others with their problems.
* In autumn 2024 I joined the closed business club Anomaly (Mikhail Grebenyuk), took courses on sales and business, and in April 2025 volunteered at a public business-analysis event.
* In spring 2025 I built a social-networking Telegram bot for the SMBA business club (SMBA Bot, adapted from Sportics Bot — now evolving into Collab Bot for wider use).
* I defended my diploma thesis with honors: "Recognition, capturing and sorting of solid waste using computer vision and deep reinforcement learning algorithms." I'm now revisiting the project as a side research track, using OpenCode in the loop.
* July–August 2025: worked as a real estate agent at Etagi, sharpening sales and teamwork skills.
                            `
                        },
                        "8": {
                            title: "Work outside tech",
                            answer: "Yes — I field-tested sales in autumn 2024 and failed badly (5 000 roubles earned). Then I worked as a real estate agent at Etagi: 40 000 roubles and more than 1 000 calls in my first month. I lasted one month and learned a lot about what I don't want to do."
                        }
                    }
                }
            },
            ru: {
                translation: {
                    nav: {
                        home: "Главная",
                        about: "Профиль",
                        techStack: "Стек",
                        projects: "Артефакты",
                        qa: "Запросы",
                        contact: "Канал",
                        openMenu: "Открыть навигацию",
                        closeMenu: "Закрыть навигацию",
                        language: "Переключить язык",
                    },
                    lab: {
                        sections: {
                            about: "ЛОГ ОПЕРАТОРА",
                            tech: "СКАНИРОВАНИЕ СТЕКА",
                            projects: "АРХИВ АРТЕФАКТОВ",
                            qa: "ИНТЕРФЕЙС ЗАПРОСОВ",
                            contact: "КАНАЛ СВЯЗИ",
                        },
                        active: "АКТИВЕН",
                        online: "ОНЛАЙН",
                    },
                    hero: {
                        kicker: "ЛИЧНАЯ ЛАБОРАТОРИЯ // УЗЕЛ 01 // СИСТЕМА ОНЛАЙН",
                        hello: "оператор //",
                        me: "Царев Алексей",
                        fullstack: "Инженер",
                        dev: "Fullstack / Deep Learning",
                        desc: "Собираю веб-системы и обучаю модели глубокого обучения — от React-интерфейсов и Go-сервисов до PyTorch-пайплайнов и LLM-инструментов.",
                        viewWork: "Смотреть артефакты",
                        getInTouch: "Открыть канал",
                        statusLabel: "СТАТУС",
                        statusValue: "ОНЛАЙН",
                        baseLabel: "БАЗА",
                        baseValue: "Барнаул, РФ // UTC+7",
                        focusLabel: "ФОКУС",
                        focusValue: "DEEP LEARNING / FULLSTACK",
                        scroll: "Следующий модуль",
                    },
                    aboutMe: {
                        about: "Лог",
                        me: "оператора",
                        title: "Полевые заметки из лаборатории: база, текущий фокус и рабочие принципы",
                        "0": {
                            title: "Исследования вне контура",
                            text: "Вне основного цикла изучаю библиотеки Go и инструменты пентеста, поддерживаю тело спортом и долгими прогулками, а шахматы держу как тактический побочный процесс."
                        },
                        "1": {
                            title: "Основной контур",
                            text: "По базе — fullstack, по текущему фокусу — глубокое обучение: TypeScript и React на интерфейсе, Go и Python на бэкенде, PostgreSQL и MongoDB для хранения данных, PyTorch и LLM-стек для работы с моделями."
                        },
                        "2": {
                            title: "Режим отладки",
                            text: "Ни одна задача не выживает при достатке времени и логов. Встречая неизвестное, я изолирую его, быстро добираю недостающее и довожу фикс до продакшена."
                        },
                        "3": {
                            title: "R&D с инструментами",
                            text: "OpenCode и DeepSeek — часть цикла для шаблонного кода и быстрой разведки. Слежу за свежими репозиториями и инженерными заметками на GitHub, Habr и vc.ru."
                        }
                    },
                    techStack: {
                        tech: "Технологический",
                        stack: "арсенал",
                        caption: "Текущая конфигурация: веб-системы, инструменты для данных и пайплайны глубокого обучения.",
                        manifest: "TOOLCHAIN.MANIFEST",
                        nominal: "ВСЕ СИСТЕМЫ В НОРМЕ",
                        modules: "{{count}} МОДУЛЕЙ",
                        neuralLabel: "НЕЙРОСЕТЬ // ПРЯМОЙ ПРОХОД",
                        neuralActive: "ВЫВОД: АКТИВЕН",
                        neuralHint: "КУРСОР: ВРАЩЕНИЕ ПОЛЯ",
                        neuralAlt:
                            "Декоративная визуализация пятислойной нейронной сети с импульсами сигналов между узлами.",
                    },
                    projects: {
                        featured: "Журнал",
                        projects: "экспериментов",
                        label: "Четыре сборки из архива лаборатории — веб-системы, автоматизация и эксперименты.",
                        github: "Открыть архив на GitHub",
                        source: "Изучить исходники",
                        build: "СБОРКА АКТИВНА",
                        projList: {
                            FLAT: "Платформа для сделок с недвижимостью и удалённого оформления: объявления, обмен документами и электронное подписание договоров аренды.",
                            Schedule: "Мобильное приложение для аналитики задач: поведенческие данные, графики и опциональный ИИ-разбор через внешний LLM API.",
                            AntiBS: "Chromium-расширение, которое логирует активность в сети и по запросу блокирует выбранные домены — персональный телеметрический фильтр.",
                            "Collab Bot": "Telegram-бот, который создаёт пространство для обмена идеями, поиска партнёров и продвижения личных услуг.",
                        }
                    },
                    contactMe: {
                        getIn: "Открыть",
                        touch: "канал",
                        label: "Есть проект, идея для исследования или предложение о работе? Открывайте канал — терминал на связи.",
                        copyEmail: "Скопировать адрес",
                        copied: "Адрес скопирован",
                        availability: "Открыт к сотрудничеству, фриланс-сборкам и инженерным разговорам — особенно по fullstack и глубокому обучению.",
                        panelLabel: "UPLINK.TERMINAL",
                        channelOpen: "КАНАЛ ОТКРЫТ",
                    },
                    footer: {
                        made: "Сделано",
                        with: "с",
                        and: "и",
                        status: "ЛАБОРАТОРИЯ ОНЛАЙН // БАРНАУЛ, РФ // UTC+7",
                        backToTop: "Наверх",
                    },
                    qa: {
                        label: "Запросы из локальной памяти — вероятные вопросы и честные ответы.",
                        "0": {
                            title: "Целевая компенсация",
                            answer: "На стажировке 60 000 рублей в месяц считаю адекватной ставкой; дальше — от 120 000 рублей с ростом по результатам работы. Целюсь в 300 000 рублей в месяц — выглядит достижимо."
                        },
                        "1": {
                            title: "Образование и база",
                            answer: "Бакалавриат Новосибирского государственного университета, Институт интеллектуальной робототехники, направление «Мехатроника и робототехника». Окончил в июне 2025 года."
                        },
                        "2": {
                            title: "Уровень английского",
                            answer: "Формального теста не проходил, поэтому это самооценка — B2. Хорошо понимаю английскую речь на слух, свободно читаю технические тексты (иногда с помощью переводчика) и могу поддержать разговор; реальной разговорной практики пока было мало. Как и любой навык, язык быстро прокачивается через использование."
                        },
                        "3": {
                            title: "Какие задачи интересны",
                            answer: "Открыт к fullstack- и deep-learning-задачам: разработка и поддержка веб-сервисов и интерфейсов, обучение и оценка моделей, сборка LLM-пайплайнов и работа с данными вокруг них. Особенно рад новым продуктам, где можно провести фичу от идеи до продакшена."
                        },
                        "4": {
                            title: "Текущая дислокация",
                            answer: "Живу в Барнауле, удалённая работа не проблема. Планирую переехать в Новосибирск, когда найду подходящую роль в fullstack или глубоком обучении."
                        },
                        "5": {
                            title: "Текущий грейд",
                            answer: "Коммерческого опыта разработки пока мало, поэтому на рынке оцениваю себя как intern/junior. По уровню навыков сказал бы middle, но без лишних иллюзий: с небольшим коммерческим опытом готов стартовать как intern или junior и быстро расти."
                        },
                        "6": {
                            title: "Soft skills / человеческий интерфейс",
                            answer: `
* Могу сделать презентацию перед любой аудиторией — даже без подготовки, если владею темой; такое уже случалось не раз.
* Продажи и переговоры: быстро считываю, что нужно человеку или компании, и умею упаковать продукт под эту потребность.
* Разрешение споров: сохраняю спокойствие, сначала слушаю и снимаю напряжение; спорить по мелочам мне просто неинтересно.
* Критическое мышление: развивал осознанно через работу над характером и установками — выход из бедной среды и рост мышления дались непросто.
* Коммуникация: если у разговора есть цель, могу начать его с кем угодно — с коллегой, пользователем или незнакомцем. На работе это не проблема.

Список можно продолжать, особенно в части продаж, но главное здесь — остальное есть в резюме на hh.ru.
                            `
                        },
                        "7": {
                            title: "Вне основной программы",
                            answer: `
* С 3 курса НГУ — регулярные тренировки, в среднем около 3 раз в неделю.
* На 3 курсе прошёл курс по бизнес-администрированию в бизнес-клубе SMBA и попал в сезон SMBA-XIII; с XIV сезона помогал клубу как волонтёр.
* На XIII сезоне SMBA создал fullstack-агрегатор недвижимости для продвижения объектов с прицелом на электронное оформление и подписание сделок аренды (FLAT).
* В 2023 году работал лаборантом (программистом) в Институте теплофизики СО РАН.
* С 3 курса НГУ помогал организовывать посвящение первокурсников в Институте интеллектуальной робототехники.
* В августе 2024 года собрал Telegram-бота для поиска партнёров по тренировкам (Sportics Bot — сейчас переделываю в Collab Bot).
* В сентябре 2024 года вместе с коллегой запустил беговой клуб для бизнес-клуба SMBA; вышел из клуба в июне 2025 года.
* С середины 3 курса работал с психологом над страхами и внутренними барьерами, мешавшими общаться, учиться и действовать; на 4 курсе ходил в психотерапевтическую группу, чтобы прокачать социальные навыки и помогать другим с их запросами.
* Осенью 2024 года вступил в закрытый бизнес-клуб «Аномалия» (Михаил Гребенюк), прошёл курсы по продажам и бизнесу, а в апреле 2025 года волонтёрил на публичном мероприятии по бизнес-анализу.
* Весной 2025 года собрал Telegram-бота для нетворкинга внутри бизнес-клуба SMBA (SMBA Bot на базе Sportics Bot — сейчас развивается в Collab Bot для общего пользования).
* Защитил диплом на отлично: «Распознавание, захват и сортировка твёрдых отходов с помощью алгоритмов компьютерного зрения и глубокого обучения с подкреплением». Сейчас возвращаюсь к проекту как к побочной исследовательской ветке и использую в работе OpenCode.
* Июль–август 2025 года: работал риелтором в АН «Этажи», прокачал навыки продаж и командной работы.
                            `
                        },
                        "8": {
                            title: "Опыт вне кода",
                            answer: "Да. Осенью 2024 года попробовал себя в продажах и провалился (заработал 5 000 рублей). Затем работал риелтором в АН «Этажи»: 40 000 рублей и больше 1 000 звонков за первый месяц. Продержался месяц и хорошо понял, чего точно не хочу делать."
                        }
                    }
                }
            }
        }
    });

export default i18n;
