import { motion } from 'framer-motion'
import logoCsi from '../assets/logo-csi.png'
import logoZ from '../assets/logo-z.png'
import logoUct from '../assets/logo-uct.jpg'
import projPlant from '../assets/proj-plant.jpg'
import projDark from '../assets/proj-darkblend.jpg'
import { SOCIAL_ICONS } from './SocialIcons'

const SOCIAL_LINKS = [
  {
    id: 'douyin',
    label: '抖音',
    href: 'https://www.douyin.com/user/MS4wLjABAAAAlmQDgHf0NlbsjrfWENm8LyrIikxSRRq7mzlzQSIStQJkV7Ju52B6A55zw5TUDU5d',
  },
  {
    id: 'bilibili',
    label: 'B站',
    href: 'https://space.bilibili.com/275344092?spm_id_from=333.937.0.0',
  },
  {
    id: 'xiaohongshu',
    label: '小红书',
    href: 'https://www.xiaohongshu.com/user/profile/5ceba8c8000000000502fd69',
  },
]

// 履历数据（双语）。英文为译稿，可按需润色。
interface ResumeGroup {
  heading?: string
  logo?: string
  logoImg?: string
  sub?: string
  link?: string
  items?: string[]
  img?: string
  imgAlt?: string
  links?: { id: string; label: string; href: string }[]
}
interface ResumeEntry {
  anchor?: string
  img?: string
  imgAlt?: string
  text?: string
  period?: string
  place?: string
  role?: string
  logo?: { src: string; alt: string }
  points?: string[]
  groups?: ResumeGroup[]
}
interface ResumeSection {
  title: string
  entries: ResumeEntry[]
}
const SECTIONS: ResumeSection[] = [
  { title: 'About me', entries: [{ anchor: 'about', text: "I am a final-year B.E. student specialising in Artificial Intelligence and Data Science, with Honours in Cyber Security. I enjoy exploring cybersecurity, identifying vulnerabilities, analysing data and developing technology-driven solutions. Through internships, research and hands-on projects, I have gained practical exposure to vulnerability scanning, network security, Python, machine learning and data analytics. Beyond technology, I enjoy playing volleyball, which helps me develop teamwork, discipline and a competitive mindset. I believe in continuous learning, experimenting with new technologies and turning ideas into practical solutions." }] },
  { title: 'Education', entries: [
      {
        anchor: 'edu1',
        period: "2023 \u2013 2027",
        place: "A. C. Patil College of Engineering",
        role: "8.43 CGPA \u00b7 B.E. in Artificial Intelligence & Data Science (Honours in Cyber Security)",
        points: ["Pursuing engineering with a focus on Artificial Intelligence, Data Science and Cybersecurity fundamentals.", "Developing technical knowledge through academic projects, practical learning and research in emerging technologies."],
      },
      {
        anchor: 'edu2',
        period: "2021 \u2013 2023",
        place: "People\u2019s Educational Society",
        role: "65.33% \u00b7 Higher Secondary Certificate (HSC)",
        points: ["Completed higher secondary education with a focus on foundational academic subjects.", "Built analytical, problem-solving and logical reasoning skills for higher education."],
      },
      {
        anchor: 'edu3',
        period: "2020 \u2013 2021",
        place: "Saraswati Secondary School",
        role: "89.60% \u00b7 Secondary School Certificate (SSC)",
        points: ["Completed secondary education with strong academic performance.", "Developed a foundation in mathematics, science and core academic subjects."],
      },
  ] },
  { title: 'Skills', entries: [{ anchor: 'skills', points: ["SQL", "Power BI", "Python (Pandas, NumPy, Scikit-Learn)", "Data Analysis and Predictive Modeling", "Machine Learning and Data Visualization", "Network Scanning (Nmap, Wireshark)", "Password Auditing (Hashcat)", "OSINT Basics and Information Gathering"] }] },
  { title: 'Internships', entries: [
      {
        anchor: 'uct',
        period: 'Dec 2025 – Jan 2026',
        place: 'UniConverge Technologies Pvt. Ltd. | Remote',
        role: 'Data Science & Machine Learning Intern',
        logo: { src: logoUct, alt: 'UniConverge Technologies' },
        points: [
          'Performed EDA and statistical analysis on traffic and crop datasets using Python, Pandas, NumPy, and Scikit-learn.',
          'Built ML models for traffic forecasting and crop production prediction, achieving ~90% accuracy.',
          'Applied feature selection, data preprocessing, and model evaluation to generate actionable insights.',
        ],
      },
      {
        anchor: 'z',
        period: 'May 2026 – Jun 2026',
        place: 'Zetheta Algorithms Private Limited | Remote',
        role: 'Data Analytics Intern',
        logo: { src: logoZ, alt: 'Zetheta Algorithms' },
        points: [
          'Developed Power BI dashboards and Python analytics solutions for loan, fixed-income, forex, and commodity markets.',
          'Performed risk analysis covering ECL, portfolio metrics, VaR/CVaR, DV01, and yield curves.',
          'Built ML/time-series models (XGBoost, LSTM, ARIMA, Prophet) achieving 0.49% MAPE, 80.88% directional accuracy, and 96.5% R², using data preprocessing, feature selection, and model evaluation.',
        ],
      },
      {
        anchor: 'csi',
        period: 'Sep 2026 – Nov 2026',
        place: 'Cyber Secured India, SafeSkillz Ltd & Cyber Security Africa',
        role: 'Cybersecurity Intern',
        logo: { src: logoCsi, alt: 'Cyber Secured India' },
        points: [
          'Completed the Global Cybersecurity Training & Internship Program (19 Sep - 15 Nov 2026), jointly organized by Cyber Secured India, SafeSkillz Ltd, and Cyber Security Africa.',
          'Undertook comprehensive cybersecurity training delivered by program trainers, strengthening understanding of core security concepts and the wider cybersecurity domain.',
          'Completed practical assignments that applied the training to hands-on tasks, building technical skills for real-world security environments.',
        ],
      },
  ] },
  { title: 'Projects', entries: [
      {
        anchor: 'projects',
        period: '2026',
        place: 'DarkBlend: Integrated Automated Vulnerability Scanner with AI-Powered Reporting',
        role: 'Python, PostgreSQL, Requests, BeautifulSoup',
        points: [
          'Developed a Python-based automated scanner using Requests and BeautifulSoup to detect and report security weaknesses across websites, networks, and local systems.',
          'Implemented configurable scanning workflows that reduced manual security assessment time by 40% and generated structured JSON reports.',
          'Built a centralized dashboard with AI-powered security reporting; research paper published in IJRASET and presented at the 6th National Conference on Innovation in Engineering and Technology (NCIET 2026), AISSMS College of Engineering, Pune.',
        ],
        img: projDark,
        imgAlt: 'DarkBlend: Cyber Security Scanning & Analysis Platform architecture',
      },
      {
        anchor: 'projects2',
        period: '2025',
        place: 'Automated Plant Watering System',
        role: 'Arduino, C++, Soil Moisture Sensor, Relay, Water Pump',
        points: [
          'Designed an Arduino-based irrigation system that monitors soil moisture levels in real time using a soil moisture sensor.',
          'Triggers a water pump through a relay when moisture falls below a set threshold, using C++/Arduino IDE control logic.',
          'Automated watering cycles, reducing manual monitoring and preventing over- and under-watering of plants.',
        ],
        img: projPlant,
        imgAlt: 'Automated plant watering system circuit diagram',
      },
  ] },
]


// 履历条目依次对应 glb 里的聚焦锚点（相机停靠点），顺序须与 entries 一致。
// 名单是唯一真源，见 data/focusPoints.ts（Scene.tsx 也从那里取）。

const EASE = [0.22, 1, 0.36, 1]
const containerV = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.04 } },
}
const itemV = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
}

function Group({ group }: { group: ResumeGroup }) {
  const heading =
    group.link ? (
      <a className="about-link" href={group.link} target="_blank" rel="noopener noreferrer">
        {group.heading}
      </a>
    ) : (
      <span>{group.heading}</span>
    )

  return (
    <motion.div className="tl-group" variants={itemV}>
      <div className="tl-group-head">
        {group.logoImg && (
          <span className="tl-group-logo">
            <img src={group.logoImg} alt={group.heading || ''} loading="lazy" />
          </span>
        )}
        {heading}
        {group.sub && <span className="tl-group-sub">{group.sub}</span>}
      </div>
      {group.items && (
        <ul className="tl-points">
          {group.items.map((it, i) => (
            <li key={i}>{it}</li>
          ))}
        </ul>
      )}
      {group.img && <img className="tl-proj-img" src={group.img} alt={group.imgAlt || ''} loading="lazy" />}
      {group.links && (
        <div className="tl-logos">
          {group.links.map((l) => {
            const Icon = SOCIAL_ICONS[l.id as keyof typeof SOCIAL_ICONS]
            return (
              <a
                key={l.id}
                className="tl-logo"
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={l.label}
                title={l.label}
              >
                <Icon />
              </a>
            )
          })}
        </div>
      )}
    </motion.div>
  )
}

function Entry({ entry, index }: { entry: ResumeEntry; index: number }) {
  return (
    <motion.div
      className="tl-entry"
      data-anchor={entry.anchor}
      variants={containerV}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-12% 0px -12% 0px' }}
    >
      <motion.span className="tl-dot" variants={itemV} aria-hidden="true" />
      {/* tl-body 包住文字内容（点保持在外做时间轴标记）：移动端可给它加卡片衬底，
          且它紧贴内容高度，不含 tl-entry 用于排布的大 padding。
          用普通 div（非 motion）：framer 变体经 React context 穿透它，叶子元素仍是
          tl-entry 的直接 stagger 子级，入场动画与包裹前完全一致。 */}
      <div className="tl-body">
        {entry.period && (
          <motion.div className="tl-period" variants={itemV}>
            {entry.period}
          </motion.div>
        )}
        {entry.place && <motion.div className="tl-head" variants={itemV}>
          {entry.logo && (
            <span className="tl-logo-chip">
              <img src={entry.logo.src} alt={entry.logo.alt} loading="lazy" />
            </span>
          )}
          <h3 className="tl-place">{entry.place}</h3>
        </motion.div>}
        {entry.role && (
          <motion.div className="tl-role" variants={itemV}>
            {entry.role}
          </motion.div>
        )}
        {entry.text && (
          <motion.p className="tl-text" variants={itemV}>
            {entry.text}
          </motion.p>
        )}
        {entry.points && (
          <motion.ul className="tl-points" variants={itemV}>
            {entry.points.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </motion.ul>
        )}
        {entry.img && (
          <motion.img className="tl-proj-img" variants={itemV} src={entry.img} alt={entry.imgAlt || ''} loading="lazy" />
        )}
        {entry.groups && entry.groups.map((g, i) => <Group key={i} group={g} />)}
      </div>
    </motion.div>
  )
}

export default function Resume({ lang }: { lang: 'en' | 'zh' }) {
  return (
    <section className="resume" lang={lang}>
      {SECTIONS.map((s) => (
        <div key={s.title} className="resume-block">
          <motion.h2
            className="resume-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            {s.title}
          </motion.h2>
          <div className="timeline">
            {s.entries.map((e, i) => (
              <Entry key={i} entry={e} index={i} />
            ))}
          </div>
        </div>
      ))}
    </section>
  )
}
