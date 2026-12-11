/**
 * Everything about Mike that isn't a project. Edit this file to update the
 * About, Experience, Skills and Contact sections.
 */

export interface Link {
  label: string;
  url: string;
}

export interface Role {
  role: string;
  org: string;
  period: string;
  meta: string;
  description: string;
}

export interface Profile {
  name: string;
  headline: string;
  intro: string;
  location: string;
  email: string;
  links: Link[];
  /** Path to a PDF in /public, e.g. "/cv.pdf". Leave undefined to hide the CV link. */
  cv: string | undefined;
  about: string[];
  education: { degree: string; status: string }[];
  experience: Role[];
  earlierExperience: Role[];
  skills: { title: string; items: string[] }[];
}

export const profile: Profile = {
  name: 'Mike Hakmann Holmberg',
  headline: 'Software engineering master’s student',
  intro:
    'I build games, AR and VR tools, and learning experiences. Currently studying for an MSc in Software Engineering in Denmark.',
  location: 'Denmark',
  email: 'mikehakholm@gmail.com',
  links: [
    { label: 'GitHub', url: 'https://github.com/mikehakmann' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/mike-hakmann-holmberg-441172221/' },
  ],
  cv: undefined,
  about: [
    'I’m Mike, a software engineering master’s student based in Denmark. I graduated in game design and learning technology in 2025.',
    'My projects include games, AR and VR prototypes, and learning experiences. I’ve also worked as an XR developer at ErhvervsTanken and mentored at the XR Future Lab hackathon.',
  ],
  education: [
    { degree: 'MSc Software Engineering', status: 'Expected June 2027' },
    { degree: 'BSc Game Design & Learning Technology', status: 'Graduated 2025' },
  ],
  experience: [
    {
      role: 'XR Developer',
      org: 'ErhvervsTanken',
      period: 'Aug 2025 – Mar 2026',
      meta: 'Part-time, Region of Southern Denmark',
      description:
        'Built virtual and augmented reality experiences that bring vocational education to life for 7th and 8th grade students.',
    },
    {
      role: 'Event Coordinator',
      org: 'University of Southern Denmark (SDU)',
      period: 'Nov 2023 – Aug 2025',
      meta: 'Part-time',
      description:
        'Created social and academic events for SDU’s Game Development and Learning Technology programme.',
    },
  ],
  earlierExperience: [
    {
      role: 'Customer Service Representative',
      org: 'DSB',
      period: 'Apr 2022 – Jun 2025',
      meta: 'Full-time, then part-time and remote',
      description:
        'Supported customers by phone with travel information, schedules, refunds, app and website guidance, and ticket sales.',
    },
    {
      role: 'Staff Member',
      org: 'STP Bakken',
      period: 'Mar 2018 – Jan 2019',
      meta: 'Part-time',
      description: 'Served customers across various stalls in a busy environment.',
    },
  ],
  skills: [
    { title: 'Languages', items: ['C#', 'Python', 'JavaScript', 'TypeScript', 'C++'] },
    { title: 'Engines and frameworks', items: ['Unity', 'React', 'Node.js', 'Three.js'] },
    { title: 'Domains', items: ['XR / VR / AR', 'Game design', 'Learning technology', 'UX'] },
    { title: 'Ways of working', items: ['Git', 'Agile', 'Prototyping', 'User testing'] },
  ],
};
