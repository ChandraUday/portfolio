// Single source of truth for personal / contact details.
export const profile = {
  name: 'Chandra Uday Mishra',
  fullName: 'Chandra Uday Prakash Mishra',
  initials: 'CM',
  title: 'MERN Stack Developer',
  longTitle: 'MERN Stack / Full-Stack Developer',
  location: 'Vadodara, India',
  email: 'chandrauday222333@gmail.com',
  phone: '+91 82082 15903',
  phoneHref: '+918208215903',
  linkedin: 'https://www.linkedin.com/in/chandrauday77',
  linkedinLabel: 'linkedin.com/in/chandrauday77',
  resume: '/resume.pdf',
} as const

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
] as const
