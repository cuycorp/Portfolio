/**
 * Who Francesca is: the About page. Her history
 * (Experience, Education, Honors) is left to her CV (her decision, 2026-12-11). Never add
 * her phone number.
 */

export type About = {
  /** One sentence, shown large: how the page opens. */
  opening: string
  /** One paragraph, which goes on from the opening. */
  summary: string
  /** As on her CV: names of programming languages and tools. */
  skills: string[]
  languages: { name: string; level: string }[]
}

export const ABOUT: About = {
  // Condensed from Francesca's text (ticket 09, 2026-12-09) into one paragraph, as she
  // asked; its first sentence opens the page.
  opening: 'I’m a mechatronics engineer in Paris, building at the intersection of robotics, software and AI.',
  summary: 'My background in automation, consulting and innovation projects taught me to approach complex systems from both a technical and a user-centered perspective. Today I’m building a modern robot learning platform, and a collaborative platform that helps engineering teams understand and optimize their LLM spending. I’m particularly interested in robot learning, sim-to-real deployment, and systems that move from experimentation to reliable execution in the real world.',
  // The CV's "Programming" list.
  skills: ['Python', 'C++', 'C', 'TypeScript', 'Nest.js', 'Bash', 'Linux', 'Docker', 'ROS', 'Path planning', 'SLAM', 'Signal processing'],
  languages: [
    { name: 'Spanish', level: 'Native' },
    { name: 'English', level: 'Bilingual' },
    { name: 'French', level: 'Proficient' },
  ],
}

/** How the About page introduces itself in search results and link previews. */
export const ABOUT_META = {
  title: 'About · Francesca Camarena',
  description: 'Francesca Camarena is a mechatronics engineer in Paris, interested in robot learning, sim-to-real deployment and systems that work in the real world.',
}
