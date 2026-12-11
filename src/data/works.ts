import cover_internships from '../assets/cover-internships.jpg'
import cover_certs from '../assets/cover-certs.jpg'
import cover_achievements from '../assets/cover-achievements.jpg'
// 作品集数据（双语）。5 大板块 → 点击展开作品详情。
// 纯数据驱动：增删板块 / 作品只改本文件，Works.jsx 仅负责渲染。
//
// 板块字段：
//   id        唯一标识（用于 framer layoutId 共享元素动画）
//   no        编号 '01'…'05'
//   title     板块标题
//   tagline   索引行右侧一句话
//   items[]   扁平作品列表：{ name, meta?, tags?, link? }
//             点击 item 弹出全屏详情，可补充可选媒体/文案字段：
//             { image?, video?, year?, desc? }（缺省时媒体用占位、简介回退 meta/标签）
//   groups[]  分组作品（与 items 二选一）：{ heading, items: string[] }
//   awards[]  奖项 chip（可选）
//   footer    底部技术/备注一行（可选）

export interface WorkListItem {
  name: string
  meta?: string
  tags?: string[]
  link?: string
  slug?: string
}

export interface WorkGroup {
  heading: string
  items: string[]
}

export interface WorkSection {
  id: string
  no: string
  title: string
  tagline: string
  items?: WorkListItem[]
  groups?: WorkGroup[]
  awards?: string[]
  footer?: string
}

export interface WorksLang {
  title: string
  closeLabel: string
  openLabel: string
  hint: string
  awardsLabel: string
  visitLabel: string
  detailPlaceholder: string
  phImageLabel: string
  phButtonLabel: string
  countLabel: (n: number) => string
  sections: WorkSection[]
}

export const WORKS: Record<'zh' | 'en', WorksLang> = {
  en: {
    title: '',
    closeLabel: 'Back',
    openLabel: 'Explore',
    hint: 'Keep scrolling',
    awardsLabel: 'Published',
    visitLabel: 'Visit',
    detailPlaceholder: '',
    phImageLabel: '',
    phButtonLabel: '',
    countLabel: (n) => `${n} items`,
    sections: [
      { id: 'internships', no: '01', title: "Internships", tagline: "Logo stickers", items: [
        { name: "Cyber Secured India, SafeSkillz Ltd & Cyber Security Africa", meta: "Cybersecurity Intern \u00b7 Sep \u2013 Nov 2026", tags: ["Internship"], slug: "csi" },
        { name: "Zetheta Algorithms Private Limited", meta: "Data Analytics Intern · May – Jun 2026", tags: ["Internship", "Remote"], slug: "zetheta" },
        { name: "UniConverge Technologies", meta: "Data Science & ML Intern · Dec 2025 – Jan 2026", tags: ["Internship", "Remote"], slug: "uct" },
      ] },
      { id: 'certs', no: '02', title: "Certifications", tagline: "Courses & credentials", items: [
        { name: "Cryptography and Network Security", meta: "Elevify", tags: ["Certification"], slug: "crypto" },
        { name: "Data Visualization with Power BI", meta: "Great Learning", tags: ["Certification"], slug: "powerbi" },
        { name: "Google Analytics Certification", meta: "Google", tags: ["Certification"], slug: "google" },
      ] },
      { id: 'achievements', no: '03', title: "Achievements", tagline: "Published \u00b7 Presented", items: [
        { name: "Research Paper – DarkBlend", meta: "Published in IJRASET, NCET 2026", tags: ["Achievement", "Research"], slug: "ijraset" },
        { name: "Research Paper Presentation – NCIET 2026", meta: "29–30 April 2026", tags: ["Achievement", "Conference"], slug: "ncit" },
        { name: "State-Level Technical Quiz – Top 20", meta: "Top 20", tags: ["Achievement", "Competition"], slug: "quiz" },
        { name: "Avishkar Project Competition", meta: "Advanced to Zonal Round", tags: ["Achievement"], slug: "avishkar" },
        { name: "NxtWave Gen AI Workshop", meta: "Completed", tags: ["Workshop"], slug: "nxtwave" },
      ] }
    ],
  },
  zh: undefined as unknown as WorksLang,
}
;WORKS.zh = WORKS.en

export const SECTION_COVERS: Record<string, string> = {
  internships: cover_internships,
  certs: cover_certs,
  achievements: cover_achievements,
}

// 统计一个板块的作品数（items 或 groups 求和），用于索引行 hover 显示
export function sectionCount(section: WorkSection): number {
  if (section.items) return section.items.length
  if (section.groups) return section.groups.reduce((n, g) => n + g.items.length, 0)
  return 0
}
