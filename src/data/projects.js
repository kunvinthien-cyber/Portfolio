import khMaketPreview from '@/assets/IMG/Ecommerce App Development Poster for US_EU Digital Brands.jpg'
import posPreview from '@/assets/IMG/shoping.jpg'
import portfolioPreview from '@/assets/IMG/portfolio-preview.png'
import chillStudyPreview from '@/assets/IMG/study.jpg'

export const projects = [
  {
    name: 'KhMaket',
    preview: khMaketPreview,
    image: khMaketPreview,
    liveUrl: 'https://khmaket.vercel.app',
    githubUrl: 'https://github.com/kunvinthien-cyber/smart-khmer-frontend',
    visual: 'commerce',
    icon: 'fa-bag-shopping',
    skills: ['Vue.js', 'Laravel', 'MySQL', 'Tailwind CSS'],
    link: 'https://khmaket.vercel.app',
    repo: 'https://github.com/kunvinthien-cyber/smart-khmer-frontend',
    description:
      'A responsive Khmer e-commerce storefront for browsing products, viewing product details, and exploring shopping categories through a clean interface. Built with Vue.js and Tailwind CSS for the front end, with Laravel and MySQL supporting the product data and application logic.',
  },
  {
    name: 'Khmer POS System',
    preview: posPreview,
    image: posPreview,
    liveUrl: 'https://pos-system-l7b1.onrender.com',
    githubUrl: 'https://github.com/kunvinthien-cyber/POS-SYSTEM',
    visual: 'pos',
    icon: 'fa-cash-register',
    skills: ['Laravel', 'MySQL', 'REST API', 'Tailwind CSS'],
    link: 'https://pos-system-l7b1.onrender.com',
    repo: 'https://github.com/kunvinthien-cyber/POS-SYSTEM',
    status: 'In progress',
    description:
      'A practical point-of-sale system for businesses to manage products, sales transactions, inventory records, and customer data. The application uses Laravel and REST APIs with a MySQL database and a Tailwind CSS interface designed for everyday store operations.',
  },
  {
    name: 'ChillStudy Cambodia',
    preview: chillStudyPreview,
    image: chillStudyPreview,
    liveUrl: 'https://chill-study-cam-pro.vercel.app',
    githubUrl: 'https://github.com/kunvinthien-cyber/ChillStudyCam_Pro',
    visual: 'study',
    icon: 'fa-book-open',
    skills: ['Vue.js', 'Tailwind CSS'],
    link: 'https://chill-study-cam-pro.vercel.app',
    repo: 'https://github.com/kunvinthien-cyber/ChillStudyCam_Pro',
    status: 'Coming soon',
    description:
      'A study-focused web platform created to help Cambodian students organize learning resources and find a simple, approachable study experience. The responsive Vue.js interface emphasizes clear navigation, accessible content, and practical collaboration features.',
  },
  {
    name: 'Personal Portfolio',
    preview: portfolioPreview,
    image: portfolioPreview,
    liveUrl: 'https://thienweb.vercel.app',
    githubUrl: 'https://github.com/kunvinthien-cyber/Portfolio',
    visual: 'portfolio',
    icon: 'fa-laptop-code',
    skills: ['Vue.js', 'Tailwind CSS', 'Vite'],
    link: 'https://thienweb.vercel.app',
    repo: 'https://github.com/kunvinthien-cyber/Portfolio',
    description:
      'A modern personal portfolio that presents my profile, education, technical skills, experience, and featured projects. Developed with Vue 3, Vite, and Tailwind CSS, it includes responsive layouts, theme controls, project previews, and accessible navigation.',
  },
]
