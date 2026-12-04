// CHANGE BRAND — update this to your site/brand name
export const BRAND_NAME = 'Raphael Dela Cruz';

export const PERSONAL = {
  name: 'Raphael Dela Cruz',
  title: 'Aspiring Frontend Developer and Project Manager',
  tagline: 'ASPIRING FRONTEND DEV · PROJECT MANAGER',
  bio: [
    'Dedicated to building intuitive, high-performing web interfaces and translating creative concepts into pixel-perfect, interactive experiences, while organizing workflows to bring digital projects to life successfully.',
  ],
  aboutBio: [
    'Pursuing my BS in Information Technology at Pamantasan ng Lungsod ng Valenzuela, I bridge technical execution and polished digital products. Inspired by gaming, I bring a strategic, user-centric mindset to both code and collaboration. As a Project Manager, I lead teams, streamline workflows, and drive projects from conception to launch.',
  ],
  profileImg: '/assets/Profile Img.jpg',
  introVideo: '/assets/IntroVid.mp4',
  school: 'Pamantasan ng Lungsod ng Valenzuela',
  subtitle: '3rd Year · Pamantasan ng Lungsod ng Valenzuela',
}

export const TECH_STACK = [
  {
    category: 'Languages',
    iconType: 'languages',
    items: [
      { name: 'HTML',       icon: '/assets/tech/html.png',       color: '#e34c26' },
      { name: 'CSS',        icon: '/assets/tech/css.png',        color: '#264de4' },
      { name: 'C#',         icon: '/assets/tech/csharp.png',     color: '#9b59b6' },
      { name: 'Java',       icon: '/assets/tech/java.png',       color: '#f89820' },
      { name: 'JavaScript', icon: '/assets/tech/javascript.png', color: '#f7df1e' },
      { name: 'TypeScript', icon: '/assets/tech/typescript.png', color: '#3178c6' },
      { name: 'Python',     icon: '/assets/tech/python.png',     color: '#3572A5' },
    ],
  },
  {
    category: 'Tools & Platforms',
    iconType: 'tools',
    items: [
      { name: 'VS Code',   icon: '/assets/tech/vscode.png',   color: '#007acc' },
      { name: 'Git',       icon: '/assets/tech/git.png',       color: '#f05032' },
      { name: 'GitHub',    icon: '/assets/tech/github.png',    color: '#6e5494' },
      { name: 'Figma',     icon: '/assets/tech/figma.png',     color: '#f24e1e' },
      { name: 'Jira',      icon: '/assets/tech/jira.png',      color: '#0052cc' },
      { name: 'Firebase',  icon: '/assets/tech/firebase.png',  color: '#ffca28' },
      { name: 'Appwrite',  icon: '/assets/tech/appwrite.png',  color: '#f02e65' },
    ],
  },
  {
    category: 'Frameworks',
    iconType: 'frameworks',
    items: [
      { name: 'React',        icon: '/assets/tech/react.png',        color: '#61dafb' },
      { name: 'React Native', icon: '/assets/tech/reactnative.png', color: '#61dafb' },
    ],
  },
]

export const EDUCATION = [
  { id: 1, school: 'Pamantasan ng Lungsod ng Valenzuela', detail: 'Bachelor of Science in Information Technology (Currently Enrolled)', period: '2023 – Present', icon: 'graduation'},
  { id: 2, school: 'Punturin Senior High School',         detail: 'STEM Strand',   period: '2021 – 2023', icon: 'pencil'},
  { id: 3, school: 'Lawang Bato National High School',    detail: 'Junior High School', period: '2017 – 2021', icon: 'school'},
  { id: 4, school: 'Lawang Bato Elementary School',       detail: 'Elementary School',  period: '2011 – 2017', icon: 'book' },
]

export const PROJECTS = [
  {
    id: 1,
    image: '/projects/Scia.png',
    name: 'SCIA Admin Platform',
    tech: ['React', 'TypeScript', 'Firebase', 'NativeWind'],
    description: 'A role-based web command center bridging OSCA and local Barangays. This secure digital hub equips OSCA with seamless user and ID management tools, while empowering Barangays to coordinate health services and monitor real-time SOS alerts — all connected through a shared community broadcasting system.',
    repo: 'https://github.com/Nerfernicus/SCIA_Admin_Firebase',
    live: 'https://www.scia-osca.site/',
  },
  {
    id: 2,
    image: '/projects/bulakenyos.png',
    name: 'Bulakenyos Ordering System',
    tech: ['HTML5', 'CSS', 'PHP', 'Vercel', 'JavaScript'],
    description: 'Bulakenyos is a responsive, single-page restaurant web application. It provides customers with an interactive digital menu, multi-branch location details with embedded maps, and direct links to delivery platforms like GrabFood and Foodpanda. Users can browse authentic Filipino dishes, view branch hours across Valenzuela and Caloocan, and submit inquiries through a seamless contact form.',
    repo: 'https://github.com/jbio9090/BulakenyosWebsite',
    live: 'https://bulakenyos.page.gd/',
  },
  {
    id: 3,
    image: '/projects/classrecord.png',
    name: 'Class Record System',
    tech: ['React', 'CSS', 'Appwrite', 'Vercel'],
    description: 'Class Record is a role-based academic platform where administrators maintain complete control over the entire campus ecosystem. Educators can manage their students, update grades, and track daily attendance with ease. The student portal is designed for pure simplicity, allowing learners to quickly log their attendance and stay focused on their studies.',
    repo: 'https://github.com/Nerfernicus/Class_Record',
    live: 'https://class-records.vercel.app/',
  },
]

export const NAV_LINKS = [
  { href: '#home',    label: 'Home'    },
  { href: '#about',   label: 'About'   },
  { href: '#ojt',     label: 'OJT'     },
  { href: '#stack',   label: 'Stack'   },
  { href: '#works',   label: 'Works'   },
  { href: '#contact', label: 'Contact' },
]

export const CONTACT_FORM_ENDPOINT = '/api/contact'