import rentCar from '../../assets/images/rentCar.jpeg'
import bookStore from '../../assets/images/bookstore.jpeg'
import napd  from '../../assets/images/nabd.png'
import ali  from '../../assets/images/ali.png'
import coffee  from '../../assets/images/coffee.png';
import tadbeer  from '../../assets/images/tadbeer.png';
import elmad  from '../../assets/images/elmad.png';
import taqreeb  from '../../assets/images/taqreeb.png';
import portfoilo  from '../../assets/images/portfoilo.png';
import atlas  from '../../assets/images/atlas.jpg';
import fin  from '../../assets/images/fin.jpg';
import finPlans  from '../../assets/images/fin/plans.jpg';
import finEntity  from '../../assets/images/fin/entity-setup.jpg';
import finDataEntry  from '../../assets/images/fin/data-entry.jpg';
import finResults  from '../../assets/images/fin/results.jpg';
import finBenchmark  from '../../assets/images/fin/benchmark.jpg';
import finCharts  from '../../assets/images/fin/cost-cashflow.jpg';
import finPortfolios  from '../../assets/images/fin/portfolios.jpg';
import finAdmin  from '../../assets/images/fin/admin.jpg';
import systemLogin  from '../../assets/images/system/login.jpg';
import systemAdmin  from '../../assets/images/system/admin-overview.jpg';
import systemAccountant  from '../../assets/images/system/accountant-dashboard.jpg';
import systemWriter  from '../../assets/images/system/writer-dashboard.jpg';
import systemRoleSwitcher  from '../../assets/images/system/role-switcher.jpg';
import { SiCss3 } from "react-icons/si";
import { RiTailwindCssFill } from "react-icons/ri";
import { SiTypescript } from "react-icons/si";
import { FaReact } from "react-icons/fa";
import { SiRedux } from "react-icons/si";
import { FaFigma } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { SiFirebase } from "react-icons/si";
import { IoLogoJavascript } from "react-icons/io";
import { ImHtmlFive } from "react-icons/im";
import { SiReactquery } from "react-icons/si";
import { SiFramer } from "react-icons/si";
import { SiMui } from "react-icons/si";



export const Icons = [
    
    {
        name: "HTML",
        icon: ImHtmlFive,
    },
    {
        name: "CSS",
        icon: SiCss3,
    }, 
    {
        name: "JavaScript",
        icon: IoLogoJavascript,
    },
    {
        name: "TypeScript",
        icon: SiTypescript,
    },
    {
        name: "Tailwind",
        icon: RiTailwindCssFill,
    },
    {
        name: "Framer Motion",
        icon: SiFramer,
    },
    {
        name: "meterial UI",
        icon: SiMui,
    },
  
    {
        name: "React",
        icon: FaReact ,
    },
    {
        name: "ReactQuery",
        icon: SiReactquery,
    },
    {
        name: "Redux",
        icon: SiRedux ,
    },
    {
        name: "Figma",
        icon: FaFigma,
    },
    {
        name: "GitHub",
        icon: FaGithub ,
    },
    {
        name: "Firebase",
        icon: SiFirebase,
    },
   
  
];
  
  
/**
 * كل المشاريع في مصفوفة واحدة.
 *
 * الحقول الأساسية:
 *   priority: رقم أولوية العرض (1 يظهر الأول، 2 الثاني... ولو متكتبش يروح للآخر)
 *   category: 'frontend' | 'fullstack' | 'wordpress'  ← دي اللي بتحدد التاب
 *   link:     لينك الموقع — سيبه "" لو المشروع مالوش demo
 *   gitHub:   لينك الريبو — سيبه "" لو الريبو private
 *
 * الحقول الاختيارية (لو موجودة بيظهر للمشروع صفحة تفاصيل /project/<slug>):
 *   overview: شرح مطوّل للمشروع
 *   features: [] أهم الميزات
 *   gallery:  [] صور المشروع — إما import مباشر أو { src, caption }
 *   role / year / client / status: بيانات بتظهر في جدول جنب الشرح
 *   slug:     اللينك المخصص — لو مكتبتوش بيتولد أوتوماتيك من الـ title
 */
const projectsData = [

       /* ============ Frontend ============ */


    {
        id: 8,
        priority: 5,
        category: "frontend",
        slug: "tracking-system",
        title: "Tadbeer Tracking System",
        img: systemLogin,
        link: "",
        gitHub: "",
        role: "Front-End Developer",
        year: "2025",
        client: "Tadbeer",
        status: "Live — internal access only",
        skills: ["React", "React Query", "React Router", "Tailwind", "REST API", "RTL / Arabic"],
        description: `A work-tracking platform with five role-based dashboards — admin, reviewer, accountant, writer and client — that turns every client engagement into measurable tasks, flags what is running late, and gives owners a live view of how the work is progressing.`,
        overview: `A unified digital platform for managing and auditing client transactions and documents, built around a single question: what is the real state of every client's work right now?

Instead of one generic interface, the system is split into five role-based dashboards — admin, reviewer, accountant, writer and client — and each one only shows the work that belongs to that role. Staff are not locked into a single role either: an employee who works as both an accountant and a reviewer switches between the two from a role picker in the sidebar, and the whole dashboard — tasks, metrics and permissions — reloads for the role they are currently acting in.

Client work is broken down into recurring tasks with owners and due dates. Each task moves through a pipeline: assigned to a writer or accountant, submitted for review, then approved or sent back with a documented reason. Because progress is recorded at every step, tasks that fall behind surface immediately instead of being discovered at the end of the month.

Every dashboard is measured, not just listed. Each staff member sees their own completion rate, delay rate, on-time delivery, average days to finish a task and how long their oldest pending task has been sitting. The admin sees the same picture for the whole company, plus a status matrix that breaks every role down into completed, in progress, awaiting approval and overdue. Clients get their own limited dashboard to follow the progress of their files without having to ask anyone.

I built the entire front end against a REST API: routing and role-based access control, the five dashboards and the role switcher, the task and approval workflows, the file management screens, and a reporting suite that drills down from a company-wide overview to a single staff member or client. The whole interface is Arabic and right-to-left, with a dark mode and global search across clients, tasks and files.`,
        features: [
            "Five role-based dashboards — admin, reviewer, accountant, writer and client — each scoped to what that role is allowed to see",
            "Role switcher for staff who hold more than one role: pick the role you are acting in and the entire dashboard, task list and permissions reload around it",
            "Per-staff performance panel: completion rate, delay rate, on-time delivery, average days to complete and the age of the oldest pending task",
            "Admin status matrix breaking every role down into completed, in progress, awaiting approval and overdue",
            "Overdue tracking that surfaces late tasks and who they are blocked on, rather than leaving them to be discovered at month end",
            "Recurring per-client tasks with owners, due dates, periods and full status tracking",
            "Review pipeline: upload and submit a deliverable, then approve or reject it with a documented reason and a full activity log",
            "Client dashboard so clients can follow the progress of their own files without contacting the team",
            "Reporting suite: monthly tasks, staff performance, visits, outputs and per-client drill-downs",
            "Task calendar view alongside the list view, so deadlines can be read as a month at a glance",
            "Client directory with assignments, contracts, subscriptions and service categories",
            "Fully Arabic right-to-left interface with dark mode and global search across clients, tasks and files",
            "Built-in messaging so staff can start a conversation with any colleague from a searchable directory, without leaving the system",
            "Auto-refreshing data and in-app notifications for assignments, reviews and status changes",
            "Server-side paginated data tables with debounced search and reusable filters",
        ],
        gallery: [
            {
                src: systemLogin,
                caption: "Sign-in — the platform's three pillars stated up front: electronic review and approval, role-based permissions for staff and clients, and archiving with live file tracking.",
            },
            {
                src: systemAdmin,
                caption: "Admin overview — company-wide totals, quick actions, and a status matrix breaking every role down into completed, in progress, awaiting approval and overdue.",
            },
            {
                src: systemRoleSwitcher,
                caption: "Role switcher — a staff member holding both the accountant and reviewer roles picks which one they are acting in, and the whole dashboard reloads around it.",
            },
            {
                src: systemAccountant,
                caption: "Accountant dashboard — personal task counters plus performance indicators: completion rate, delay rate, on-time delivery and the age of the oldest pending task.",
            },
            {
                src: systemWriter,
                caption: "Writer dashboard — same measured view, scoped to writing work, with uploading and submitting a deliverable as the primary action.",
            },
        ],
    },

     {
        id: 9,
        priority: 1,
        category: "fullstack",
        title: "Tadbeer Financial Indicators",
        slug: "financial-indicators",
        img: fin,
        link: "https://fin.tadbeer.sa/",
        gitHub: "",
        role: "Full-Stack Developer",
        year: "2025",
        client: "Tadbeer",
        status: "Live — public sign-up",
        skills: ["React", "Express", "Prisma", "SQL", "Recharts", "shadcn/ui", "Tailwind", "REST API", "RTL / Arabic"],
        description: `A subscription SaaS that turns a company's raw yearly figures into calculated financial indicators, benchmarks them against the sector average, and tracks how they move year over year.`,
        overview: `A financial analytics platform for business owners who have accounting data but no clear read on what it means.

An owner enters one fiscal year of figures — sales, purchases, cost of goods sold, direct wages, administrative salaries, rent, marketing, training, inventory, receivables, payables, equity, loans and fixed assets — through a guided form where the totals that can be derived are computed for them as they type. The backend turns that into a full set of financial indicators, and the platform presents them as an executive summary plus detailed sections for revenue, direct costs, overheads, cash flow, financing, fixed assets, cost structure and return on equity.

The part that makes it useful is the comparison. Every indicator is scored against the sector average for that company's activity, so instead of a number in isolation the owner sees whether they are above the sector, below it, or ahead of the leading company in their field. Add more than one fiscal year and the platform charts how each indicator has moved over time.

Companies on the advanced plans can group several entities into a portfolio and compare their performance side by side, with the strongest performer surfaced automatically.

I built the platform end to end. On the backend, an Express REST API with Prisma on top of a SQL database handles authentication, the indicator calculations, sector benchmarking, plans and subscriptions. On the front end: role-based routing for the owner and admin dashboards, the multi-section data entry forms with their computed fields and validation, all of the charts, the sector-comparison views, the plan and subscription flows with feature gating, and export to Excel, CSV and PDF.`,
        features: [
            "Guided fiscal-year data entry covering revenue, purchases, direct costs, overheads, inventory, receivables, payables, equity, loans and fixed assets",
            "Derived totals computed live as the owner types, so cost structure and overhead figures never have to be worked out by hand",
            "Sector benchmarking that scores every indicator against the market average for the company's activity — above sector, below sector, or ahead of the leading company",
            "Year-over-year tracking that charts how each indicator has moved across fiscal years",
            "Executive summary plus detailed breakdowns for revenue, direct costs, overheads, cash flow, financing, fixed assets, cost structure and return on equity",
            "Investment portfolios that group several entities and rank their performance, with the strongest one surfaced automatically",
            "Separate owner and admin dashboards, with the admin side managing users, companies, activity taxonomy, products and plans",
            "Subscription plans with feature gating — entity limits and per-tab export are unlocked by the active plan, with manual activation after payment",
            "Export to Excel, CSV and PDF",
            "Fully Arabic right-to-left interface built on shadcn/ui and Tailwind",
        ],
        gallery: [
            {
                src: finPlans,
                caption: "Plans — a free tier with 13 indicators, a professional tier with 21, and an advanced tier that unlocks investment-portfolio analysis across several entities.",
            },
            {
                src: finEntity,
                caption: "Entity setup — the company is classified by main activity, sub-activity and product, then by size, city and age. That classification is what the sector benchmark is later measured against.",
            },
            {
                src: finDataEntry,
                caption: "Fiscal-year entry — a full income statement broken into guided fields, each with a plain-language hint. Totals marked \"يُحسب تلقائيًا\" are derived from the fields above instead of being typed.",
            },
            {
                src: finResults,
                caption: "Results — headline figures for revenue, net profit and return on equity, followed by an executive summary that splits the year into strengths and points needing improvement.",
            },
            {
                src: finBenchmark,
                caption: "Sector benchmarking — all 13 indicators side by side against the market average and the best-performing company in the same activity, with the gap on each one shown as a signed delta.",
            },
            {
                src: finCharts,
                caption: "Cost structure and cash flow — a breakdown of where every riyal of cost goes, operating versus year-end cash surplus, and the receivables, inventory and payables turnover ratios.",
            },
            {
                src: finPortfolios,
                caption: "Portfolios — advanced-plan users group several entities under one portfolio and compare their indicators together.",
            },
            {
                src: finAdmin,
                caption: "Admin dashboard — platform-wide counts for users, companies, accounts, products, plans and subscriptions, with pending subscriptions waiting on manual activation.",
            },
        ],
    },

    /* ============ Fullstack ============ */
    {
        id: 1,
        priority: 4,
        category: "fullstack",
        title: "Atlas Jeddah",
        img: atlas,
        link: "https://atlas.tadbeer.sa",
        gitHub: "",
        skills: ["React", "Node.js", "Express", "MongoDB", "MapLibre GL", "Tailwind"],
        description: `An interactive geospatial platform that maps the city of Jeddah in one place. It brings together neighborhood boundaries, public services, development projects and landmarks on a live vector map, with search, category filtering, geolocation and city-wide statistics to give users a clearer view of the city.`,
    },
      {
        id: 10,
        priority: 3,
        category: "frontend",
        title: "Tadbeer Website",
        img: tadbeer,
        link: "https://tadbeer.sa",
        gitHub: "",
        skills: ["Next.js", "TypeScript", "Tailwind", "Framer Motion", 'Server-side Rendering'],
        description: `A professional website for Tadbeer Company, built with Next.js. It features a modern design, showcasing the company's services, team, and contact information to attract potential clients.`,
    },
    {
        id: 13,
        priority: 6,
        category: "frontend",
        title: "Elmad Educational Platform",
        img: elmad,
        link: "https://elmad.sa/",
        gitHub: "",
        skills: ["HTML", "CSS", "JavaScript", "RTL / Arabic", "Responsive UI"],
        description: `An Arabic educational action-research and professional training platform for Elmad Center, built with HTML, CSS, and JavaScript. Features a clean RTL interface, course and consultation search, guided research stage filters, and responsive layouts across all devices.`,
    },
    {
        id: 14,
        priority: 7,
        category: "wordpress",
        title: "Taqrib Platform",
        img: taqreeb,
        link: "https://taqreebye.com/",
        gitHub: "",
        skills: ["WordPress", "RTL / Arabic", "Responsive UI", "CMS"],
        description: `A WordPress portal dedicated to charitable associations and seasonal humanitarian initiatives in Yemen. Features an associations directory, project showcases, association submission workflows, and a full Arabic RTL responsive experience.`,
    },
    {
        id: 2,
        priority: 2,
        category: "fullstack",
        title: "Nabd Alsahal",
        img: napd,
        link: "https://nabd.alsahil.edu.sa",
        gitHub: "",
        skills: ["React", "Supabase", "React Router", "Tailwind", "Framer Motion"],
        description: `A website for Nabd Alsahal, providing comprehensive information about the institution's services, programs, and events. The site features a modern design, easy navigation, and responsive layout to enhance user experience and engagement.`,
    },
    {
        id: 3,
        priority: 9,
        category: "fullstack",
        title: "Book store",
        img: bookStore,
        link: "https://bookstore-22vp.vercel.app",
        gitHub: "https://github.com/hazemsaad231/BookStore",
        skills: ["React", "Supabase", "MUI", "Tailwind", "Framer Motion"],
        description: `An online bookstore with a full authentication system. Admins can add and remove books and manage orders, while customers can create accounts, add books to favorites and cart, and place or manage their orders easily.`,
    },
           {
        id: 4,
        priority: 10,
        category: "fullstack",
        title: "Rent cars",
        img: rentCar,
        link: "https://cars-project-tk9d.vercel.app/",
        gitHub: "https://github.com/hazemsaad231/cars-project",
        skills: ["React", "Firebase", "MUI", "Tailwind", "Framer Motion"],
        description: `A car sales and rental platform where users can browse, search and filter cars, while administrators manage the listings through a dedicated dashboard with full create, update and delete support.`,
    },
        {
        id: 5,
        priority: 8,
        category: "fullstack",
        title: "Platform Portfolio",
        img: portfoilo,
        link: "https://portfoliify-three.vercel.app/",
        gitHub: "https://github.com/hazemsaad231/portfoilo-website",
        skills: ["Next.js", "Supabase", "Tailwind"],
        description: `A platform portfolio website built with Next.js, where users can create and publish their own portfolio. It features a sleek design, easy navigation, and a responsive layout to provide an engaging user experience.`,
    },


 

 
   
  
    {
        id: 11,
        priority: 11,
        category: "frontend",
        title: "family of mohammed ali",
        img: ali,
        link: "https://ali-family22.vercel.app/",
        gitHub: "https://github.com/hazemsaad231/Ali-dynasty-chronicles.git",
        skills: ["React", "Tailwind", "Framer Motion"],
        description: `A captivating website dedicated to the illustrious family of Mohammed Ali, showcasing their rich history and contributions. The site features an elegant design, engaging content, and a user-friendly interface to explore the legacy of this remarkable family.`,
    },
    {
        id: 12,
        priority: 12,
        category: "frontend",
        title: "Bean Scene Coffee",
        img: coffee,
        link: "https://my-coffie.vercel.app/",
        gitHub: "https://github.com/hazemsaad231/my-coffie",
        skills: ["Next.js", "Tailwind", "Framer Motion"],
        description: `A coffee website that offers a unique and visually stunning experience. It features a sleek design, highlighting the coffee's delicate flavors and unique blend.`,
    },

]

/** بيحوّل العنوان للينك: "Tracking System" → "tracking-system" */
const slugify = (text) =>
    String(text)
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');

export const projects = projectsData
    .map((project, index) => ({
        ...project,
        priority: project.priority ?? 999,
        _order: index,
        slug: project.slug || slugify(project.title),
    }))
    .sort((a, b) => a.priority - b.priority || a._order - b._order);

/** المشروع بيبقى ليه صفحة تفاصيل لو فيه شرح مطوّل أو صور */
export const hasDetails = (project) =>
    Boolean(project?.overview || project?.gallery?.length || project?.features?.length);

export const getProjectBySlug = (slug) => projects.find(p => p.slug === slug);

export default projects;



export const experience = [
  {
    "name": "Front-End Developer",
    "title": "Tadbeer Company",
    "text": "built responsive, user-friendly web applications. Using React.js, Tailwind CSS, and JavaScript to develop scalable components, optimize performance, and deliver engaging user experiences. Collaborating with team members to integrate APIs, ensure cross-browser compatibility, and maintain code quality.",
    "date": "2025 – Present"
  },
  {
    "name": "Front-End Developer",
    "title": "Freelance",
    "text": "Built responsive web interfaces using React.js, Tailwind CSS, and JavaScript. Focused on enhancing user experience (UX/UI) and optimizing website performance. Learned state management and reusable components. Integrated API calls to fetch dynamic data. Ensured cross-browser compatibility and mobile responsiveness.",
    "date": "2024 – 2025"
  },
  {
    "name": "Front-End Intern",
    "title": "Web Master",
    "text": "Assisted in React projects, UI development, and API integration. Helped optimize web applications for performance and usability. Participated in testing, debugging, and implementing modern design patterns.",
    "date": "Mar 2024 – May 2024"
  },
  {
    "name": "Courses & Certifications",
    "title": "Upskilling Front-End Development",
    "text": "Completed a course covering React.js, JavaScript, Tailwind CSS, and modern web development practices. Gained hands-on experience in building responsive and dynamic web applications.",
    "date": "2024"
  }
]



export const skills = [
    // Core
    'HTML', 'CSS', 'JavaScript', 'TypeScript',
    // Front-End
    'React', 'Next', 'React-native', 'Redux', 'React Query', 'Tailwind', 'MUI', 'Framer Motion',
    // Back-End
    'Node.js', 'Express', 'MongoDB', 'Firebase', 'Supabase',
    // CMS
    'WordPress',
]
