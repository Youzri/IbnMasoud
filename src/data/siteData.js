export const NAV_ITEMS = [
  {
    label: 'Home',
    to: '/',
    children: [
      { label: 'Home Slider', to: '/' },
      { label: 'Home Banner', to: '/index-2' },
      { label: 'Charity Home', to: '/index-3' },
    ],
  },
  { label: 'About', to: '/about' },
  {
    label: 'Courses',
    to: '/courses',
    children: [
      { label: 'Courses Style 1', to: '/courses' },
      { label: 'Courses Style 2', to: '/courses-2' },
      { label: 'Course Details', to: '/course-details' },
    ],
  },
  {
    label: 'Pages',
    to: '/',
    children: [
      { label: 'About', to: '/about' },
      { label: 'FAQ', to: '/faq' },
      { label: 'Instructors', to: '/instructors' },
      { label: 'Instructor Details', to: '/instructor-details' },
      { label: 'Campaigns', to: '/campaigns' },
      { label: 'Campaign Details', to: '/campaign-details' },
      { label: 'Service Details', to: '/service-details' },
      { label: 'Donation', to: '/donation' },
      { label: 'Blog', to: '/blog' },
      { label: 'Blog Details', to: '/blog-details' },
      { label: 'Cart', to: '/cart' },
      { label: 'Checkout', to: '/checkout' },
      { label: 'Login', to: '/login' },
      { label: 'Register', to: '/register' },
      { label: '404', to: '/404' },
    ],
  },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contact' },
];

export const HERO_SLIDES = [
  {
    id: 1,
    badge: 'Compassion brings divine help',
    title: 'Allah Help Those Who Help The Helpless',
    subtitle:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur facilisis sed odio at scelerisque.',
    ctaLabel: 'DISCOVER MORE',
    ctaTo: '/about',
    bgImage: '/assets/img/slider/slide1.jpg',
    personImage: '/assets/img/slider/1.png',
    shapeImage: '/assets/img/slider/shape.png',
  },
  {
    id: 2,
    badge: 'Mercy invites Allah’s Help',
    title: 'Stay Good Stay Close to Allah',
    subtitle:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur facilisis sed odio at scelerisque.',
    ctaLabel: 'DISCOVER MORE',
    ctaTo: '/about',
    bgImage: '/assets/img/slider/slide2.jpg',
    personImage: '/assets/img/slider/1.png',
    shapeImage: '/assets/img/slider/shape.png',
  },
];

export const QURAN_TRACKS = [
  {
    id: 1,
    title: 'Surah - Al - Fatiha (1:1)',
    duration: 42,
    durationLabel: '00:42',
    reciter: 'Mishary Rashid Alafasy',
  },
  {
    id: 2,
    title: 'Surah - Al - Ikhlas (112:1)',
    duration: 28,
    durationLabel: '00:28',
    reciter: 'Mishary Rashid Alafasy',
  },
];

export const PILLARS = [
  {
    id: 1,
    name: 'Shahada',
    subtitle: 'is the First Pillar of Islam',
    image: '/assets/img/pillars/1.png',
  },
  {
    id: 2,
    name: 'Salah',
    subtitle: 'is the Second Pillar of Islam',
    image: '/assets/img/pillars/2.png',
  },
  {
    id: 3,
    name: 'Zakat',
    subtitle: 'is the Third Pillar of Islam',
    image: '/assets/img/pillars/4.png',
  },
  {
    id: 4,
    name: 'Sawm',
    subtitle: 'is the Fourth Pillar of Islam',
    image: '/assets/img/pillars/3.png',
  },
  {
    id: 5,
    name: 'Hajj',
    subtitle: 'is the Fifth Pillar of Islam',
    image: '/assets/img/pillars/5.png',
  },
];

export const SERVICES = [
  {
    id: 1,
    title: 'Online Courses',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur facilisis sed odio at scelerisque.',
    icon: '/assets/img/services/online-learning.svg',
  },
  {
    id: 2,
    title: 'Live Classes',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur facilisis sed odio at scelerisque.',
    icon: '/assets/img/services/elearning.svg',
  },
  {
    id: 3,
    title: 'Online Library',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur facilisis sed odio at scelerisque.',
    icon: '/assets/img/services/book.svg',
  },
  {
    id: 4,
    title: 'Quran Learning',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur facilisis sed odio at scelerisque.',
    icon: '/assets/img/services/quran.svg',
  },
  {
    id: 5,
    title: 'Islamic History',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur facilisis sed odio at scelerisque.',
    icon: '/assets/img/services/islamic.svg',
  },
  {
    id: 6,
    title: 'Islamic Culture',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur facilisis sed odio at scelerisque.',
    icon: '/assets/img/services/praying.svg',
  },
];

export const COURSES = [
  {
    id: 1,
    title: "Qur'an Recitation & Tajweed for Beginners",
    price: '$40.00',
    category: 'QURAN',
    students: '1.2k Students',
    duration: '8 Hours',
    author: 'Kari. Abdul Hakim',
    image: '/assets/img/courses/1.jpg',
    avatar: '/assets/img/author/1.png',
    rating: 5,
  },
  {
    id: 2,
    title: 'Tafseer of Surah Al-Fatiha Short Course',
    price: '$49.00',
    category: 'ARABIC',
    students: '1.2k Students',
    duration: '8 Hours',
    author: 'Kari. Abdul Hakim',
    image: '/assets/img/courses/2.jpg',
    avatar: '/assets/img/author/1.png',
    rating: 5,
  },
  {
    id: 3,
    title: 'Online Islamic Classes With Expert Tutors',
    price: '$80.00',
    category: 'TAFSIR',
    students: '1.2k Students',
    duration: '8 Hours',
    author: 'Kari. Abdul Hakim',
    image: '/assets/img/courses/3.jpg',
    avatar: '/assets/img/author/1.png',
    rating: 5,
  },
  {
    id: 4,
    title: 'Best Noorani Qaida For Adults Course',
    price: '$39.00',
    category: 'QURAN',
    students: '1.2k Students',
    duration: '8 Hours',
    author: 'Kari. Abdul Hakim',
    image: '/assets/img/courses/4.jpg',
    avatar: '/assets/img/author/1.png',
    rating: 5,
  },
  {
    id: 5,
    title: 'Islamic Philosophy and Quranic Studies',
    price: '$35.00',
    category: 'ARABIC',
    students: '1.2k Students',
    duration: '8 Hours',
    author: 'Kari. Abdul Hakim',
    image: '/assets/img/courses/5.jpg',
    avatar: '/assets/img/author/1.png',
    rating: 5,
  },
  {
    id: 6,
    title: 'Online Quran Classes For your Kids',
    price: '$45.00',
    category: 'QURAN',
    students: '1.2k Students',
    duration: '8 Hours',
    author: 'Kari. Abdul Hakim',
    image: '/assets/img/courses/6.jpg',
    avatar: '/assets/img/author/1.png',
    rating: 5,
  },
  {
    id: 7,
    title: 'Online Tajweed Rules Course for Beginners',
    price: '$65.00',
    category: 'FIQAH',
    students: '1.2k Students',
    duration: '8 Hours',
    author: 'Kari. Abdul Hakim',
    image: '/assets/img/courses/7.jpg',
    avatar: '/assets/img/author/1.png',
    rating: 5,
  },
  {
    id: 8,
    title: 'Best Online Hifz Course Structured Hifz Program',
    price: '$75.00',
    category: 'HADITH',
    students: '1.2k Students',
    duration: '8 Hours',
    author: 'Kari. Abdul Hakim',
    image: '/assets/img/courses/8.jpg',
    avatar: '/assets/img/author/1.png',
    rating: 5,
  },
];

export const PRAYER_TIMES = [
  { salat: 'Fajr', azan: '4:30 AM', iqamah: '4:45 AM' },
  { salat: 'Dhuhr', azan: '12:30 PM', iqamah: '12:45 PM' },
  { salat: 'Asr', azan: '4:15 PM', iqamah: '4:30 PM' },
  { salat: 'Maghrib', azan: '6:10 PM', iqamah: '6:15 PM' },
  { salat: 'Isha', azan: '7:30 PM', iqamah: '7:45 PM' },
];

export const SCHOLARS = [
  {
    id: 1,
    name: 'Tariq Ismail',
    role: 'QURAN TEACHER',
    image: '/assets/img/scholars/1.png',
  },
  {
    id: 2,
    name: 'Abdullah Al-Masud',
    role: 'QURAN TEACHER',
    image: '/assets/img/scholars/2.png',
  },
  {
    id: 3,
    name: 'Faruq Hasan',
    role: 'QURAN TEACHER',
    image: '/assets/img/scholars/3.png',
  },
  {
    id: 4,
    name: 'Yahya Rahman',
    role: 'QURAN TEACHER',
    image: '/assets/img/scholars/4.png',
  },
];

export const STATS = [
  { id: 1, value: '120+', label: 'Online Courses', icon: '/assets/img/counter/online-learning.svg' },
  { id: 2, value: '50+', label: 'Expert Tutors', icon: '/assets/img/counter/trainers.svg' },
  { id: 3, value: '10k+', label: 'Happy Students', icon: '/assets/img/counter/graduated.svg' },
];

export const TESTIMONIALS = [
  {
    id: 1,
    quote:
      "Honestly I don't have enough good words to write about Resala Academy. Everyone in Resala Academy are very nice, very calm. They are also flexible about your schedules.",
    name: 'Ali Hammam',
    role: 'CEO of ABC Ltd',
    rating: 4,
    avatar: '/assets/img/review/1.png',
    photo: '/assets/img/review/review.png',
  },
  {
    id: 2,
    quote:
      'The structured Tajweed and Hifz lessons transformed my family’s daily Quran recitation. Our teachers are patient, knowledgeable, and deeply encouraging.',
    name: 'Fatima Zahra',
    role: 'Parent & Student',
    rating: 5,
    avatar: '/assets/img/review/1.png',
    photo: '/assets/img/review/review.png',
  },
];

export const BLOG_POSTS = [
  {
    id: 1,
    category: 'Quran Learning',
    date: '18 August, 2026',
    comments: '25 Comments',
    title: 'What Are The Conditions Of The Shahadah In Islam',
    image: '/assets/img/blog/1.jpg',
  },
  {
    id: 2,
    category: 'Prayer',
    date: '18 August, 2026',
    comments: '25 Comments',
    title: 'Abandoning Prayer – Why To Avoid At All Costs?',
    image: '/assets/img/blog/2.jpg',
  },
  {
    id: 3,
    category: 'Islamic',
    date: '18 August, 2026',
    comments: '25 Comments',
    title: 'The Purpose Of Revelation Of The Holy Quran',
    image: '/assets/img/blog/3.jpg',
  },
];
