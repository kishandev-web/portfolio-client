/**
 * Centralized profile configuration.
 * Update your contact details, social URLs, employment info, or portrait paths here.
 * (No separate admin panel is required — editing this file updates the whole portfolio.)
 */
export const profileConfig = {
  name: 'Kishan Gupta',
  monogram: 'KG',
  title: 'Software Engineer',
  roleHeadline: 'Full-Stack / MERN Stack Developer (Software Engineer) — Proficient in Backend',
  experienceBadge: '1.6+ Years Experience',
  resumePath: '/Kishan_Gupta_Resume.pdf',
  resumeFileName: 'Kishan_Gupta_Resume.pdf',

  // Real photos selected from the images you uploaded
  heroAvatarPath: '/images/kishan-portrait.jpeg',
  aboutPortraitPath: '/images/kishan-about.jpeg',

  // Live contact details
  email: 'kishanguptaayodhya123@gmail.com',
  emailPlaceholder: 'kishanguptaayodhya123@gmail.com',

  githubUrl: 'https://github.com/kishandev-web',
  githubPlaceholder: 'github.com/kishandev-web',

  linkedinUrl: 'https://www.linkedin.com/in/kishan-gupta-31a9a9340',
  linkedinPlaceholder: 'linkedin.com/in/kishan-gupta-31a9a9340',

  // Current employment & job location
  currentCompany: 'Live Deftsoft Informatics',
  employmentDates: '24 Sept 2025 – Present',
  internshipDates: '23 July 2025 – Sept 2025',
  location: 'Mohali, Chandigarh, Punjab',
  locationLabel: 'Mohali, Chandigarh, Punjab',

  // Education
  education: {
    degree: 'Master of Computer Applications (MCA)',
    university: 'Mangalayatan University',
    location: 'Beswan (Aligarh), Uttar Pradesh',
  },
} as const;
