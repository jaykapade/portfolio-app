export const siteConfig = {
  name: "Jay Kapade",
  title: "Jay Kapade — Portfolio",
  description:
    "Portfolio of Jay Kapade — Full Stack Web Developer, UI/UX Designer, and 3D Artist.",
  roles: [
    { label: "FullStack Web Developer", emoji: "💻" },
    { label: "ML / AI Developer", emoji: "🤖" },
    { label: "UI/UX Designer", emoji: "✏️" },
    { label: "3D Artist and Illustrator", emoji: "🎨" },
  ],
  nav: [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "work", label: "Work" },
    { id: "skills", label: "Skills" },
    { id: "contact", label: "Contact" },
  ],
  contact: {
    email: "jaykapade@gmail.com",
    phone: "+91 7768098624",
    phoneHref: "tel:+917768098624",
  },
  links: {
    resume:
      "https://drive.google.com/file/d/1-_6ISEGLOIZQgAJyGsS9aEhdn5mJZdpu/view?usp=sharing",
    github: "https://github.com/jaykapade",
    instagram: "https://www.instagram.com/i_create_some_stuff",
  },
  workFilters: ["All", "React JS", "Next JS", "Web App", "Mobile App", "UI/UX", "Go", "AI"],
} as const;

export type NavItem = (typeof siteConfig.nav)[number];
