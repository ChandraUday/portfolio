import type { Metadata } from 'next'

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://chandrauday.vercel.app'

const description =
  'Chandra Uday Prakash Mishra — MERN Stack / Full-Stack Developer based in Vadodara, India. I build scalable, type-safe web applications with React, Next.js, Node.js and PostgreSQL, with a strong foundation in DSA, REST APIs, JWT auth and role-based access control.'

export const baseMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Chandra Uday Mishra — MERN Stack Developer',
  description,
  keywords: [
    'MERN Stack Developer',
    'Full Stack Developer',
    'React Developer',
    'Next.js',
    'Node.js',
    'TypeScript',
    'PostgreSQL',
    'Supabase',
    'Vadodara',
    'India',
    'Chandra Uday Mishra',
    'Chandra Uday Prakash Mishra',
  ],
  authors: [{ name: 'Chandra Uday Prakash Mishra' }],
  openGraph: {
    title: 'Chandra Uday Mishra — MERN Stack Developer',
    description,
    url: siteUrl,
    type: 'website',
    siteName: 'Chandra Uday Mishra Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Chandra Uday Mishra — MERN Stack Developer',
    description,
  },
}
