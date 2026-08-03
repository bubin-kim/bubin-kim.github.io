export const profile = {
  name: 'bubin',
  fullName: 'Bubin Kim',
  school: 'Hannam University, Bigdata Application',
  email: 'bubin304@gmail.com',
  github: 'https://github.com/bubin-kim',
  heroSubtext:
    'a bigdata & audio-signal student driven by turning noisy data into meaningful insight',
  aboutText:
    "I'm a junior in Bigdata Application at Hannam University, focused on making sense of noisy real-world data -- from pedestrian safety records to respiratory sound recordings. I'm currently a research assistant at AURA LAB, exploring how better data, not bigger models, can make audio AI more reliable. Let's build something insightful together!",
}

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export const marqueeRow1 = [
  'PYTHON',
  'R',
  'PANDAS',
  'NUMPY',
  'MATPLOTLIB',
  'QGIS',
  'GITHUB',
  'NOTION',
  'DATA-CENTRIC AI',
  'AUDIO SIGNAL PROCESSING',
  'RESEARCH',
]

export const marqueeRow2 = [
  'BIOSIGNALS',
  'ICBHI 2017',
  'CLASS IMBALANCE',
  'LABEL UNCERTAINTY',
  'GEOSPATIAL ANALYSIS',
  'TKINTER',
  'SERVICE LEARNING',
  'AURA LAB',
  'HANNAM UNIVERSITY',
  'BIGDATA APPLICATION',
]

export const skills = [
  {
    number: '01',
    name: 'Data Analysis',
    description:
      'Cleaning, exploring, and visualizing real-world datasets with pandas, numpy, and matplotlib -- turning raw tables into readable stories.',
  },
  {
    number: '02',
    name: 'Audio & Signal Processing',
    description:
      'Preprocessing, augmenting, and classifying audio -- from vehicle alarm detection to respiratory sound research at AURA LAB.',
  },
  {
    number: '03',
    name: 'Geospatial Analysis',
    description:
      'Combining public datasets in QGIS to map risk and identify vulnerable areas at the city scale.',
  },
  {
    number: '04',
    name: 'Programming',
    description:
      'Building small tools and analysis pipelines in Python and R, from GUI programs to research scripts.',
  },
  {
    number: '05',
    name: 'Research & Documentation',
    description:
      'Reading papers, tracking experiments, and organizing findings with Notion and GitHub.',
  },
]

export type ProjectImageSlot = {
  label: string
  icon: 'waveform' | 'map' | 'ticket' | 'route' | 'stethoscope' | 'code'
  gradient: string
}

export type Project = {
  number: string
  category: string
  name: string
  period: string
  description: string
  highlights: string[]
  images: [ProjectImageSlot, ProjectImageSlot, ProjectImageSlot]
  link?: { label: string; href: string }
  status?: string
}

export const projects: Project[] = [
  {
    number: '01',
    category: 'Research -- AURA LAB',
    name: 'Data-Centric Respiratory Sound Classification',
    period: '2026.04 -- Present',
    description:
      'Recent AI research is shifting from making models bigger to making data better. Medical audio -- especially respiratory sound -- is heavy with noise and label errors, which makes a Data-Centric approach effective. Using the ICBHI 2017 respiratory sound dataset, this personal research project tackles class imbalance and label uncertainty.',
    highlights: [
      '개인 연구: ICBHI 2017 데이터셋 기반 클래스 불균형 및 라벨 불확실성 연구',
      '팀 프로젝트: 지하주차장 차량 경보음 탐지 -- 오디오 전처리 담당',
      '현재 선행 논문을 읽으며 이론을 다지는 단계',
    ],
    images: [
      { label: 'Signal', icon: 'waveform', gradient: 'linear-gradient(135deg, #142B3D 0%, #1F6F78 100%)' },
      { label: 'Research', icon: 'stethoscope', gradient: 'linear-gradient(135deg, #16323F 0%, #1B5E63 100%)' },
      { label: 'Audio', icon: 'waveform', gradient: 'linear-gradient(135deg, #0F2027 0%, #2C5364 100%)' },
    ],
    status: 'In Progress',
  },
  {
    number: '02',
    category: 'Service Learning',
    name: 'Pedestrian Risk-Zone & Elderly Protection Zone Study',
    period: '2026-1',
    description:
      "A service-learning project analyzing elderly pedestrian accident risk in Seoul, using public data combined with data collected by another lab, to help identify where elderly protection zones should be designated.",
    highlights: [
      '서울 전역 대상 보행취약구역 도출',
      '공공데이터 + 타 연구실 수집 데이터 결합 분석',
      'Python 데이터 분석 + QGIS 공간 분석',
    ],
    images: [
      { label: 'Map', icon: 'map', gradient: 'linear-gradient(135deg, #2B2410 0%, #7A5B12 100%)' },
      { label: 'Route', icon: 'route', gradient: 'linear-gradient(135deg, #332912 0%, #8C6A1A 100%)' },
      { label: 'Analysis', icon: 'map', gradient: 'linear-gradient(135deg, #241D0C 0%, #6B4E10 100%)' },
    ],
    status: '결과물 정리 중',
  },
  {
    number: '03',
    category: 'Python Basics Project',
    name: 'Cinema Ticket Vending Machine',
    period: '2025-2',
    description:
      'A simplified GUI program that mimics a real cinema self-ticketing kiosk -- enter a movie title and headcount, and it calculates the total price from a built-in price table, built with tkinter.',
    highlights: [
      '팀 프로젝트, 조장으로서 대부분의 구현을 직접 담당',
      'tkinter 기반 GUI 프로그램',
      '팀 작업 분담을 이끄는 것의 어려움을 배움',
    ],
    images: [
      { label: 'GUI', icon: 'ticket', gradient: 'linear-gradient(135deg, #1F1430 0%, #5B2E8C 100%)' },
      { label: 'Code', icon: 'code', gradient: 'linear-gradient(135deg, #241834 0%, #6B3499 100%)' },
      { label: 'tkinter', icon: 'ticket', gradient: 'linear-gradient(135deg, #180F26 0%, #4A2470 100%)' },
    ],
    link: {
      label: 'View Code',
      href: 'https://github.com/bubin-kim/Cinema-Ticket-Vending-Machine/blob/main/2)%20code',
    },
  },
]
