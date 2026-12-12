export const profile = {
  name: "Ozgur Altug",
  role: "Computer Science",
  summary:
    "Building software across the web, systems, and developer tooling with a strong bias toward clarity, speed, and maintainable design.",
  detail:
    "I care about technical writing, product-minded engineering, and interfaces that feel simple without feeling empty.",
  education: {
    institution: "Istanbul University",
    degree: "B.S. Computer Science",
    period: "2023-2027"
  },
  links: [
    {
      id: "github",
      label: "GitHub",
      href: "https://github.com/ozguragain",
      external: true
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/raltug",
      external: true
    },
    {
      id: "email",
      label: "Email",
      href: "mailto:reach@ozguraltug.dev",
      external: false
    }
  ] as const
};
