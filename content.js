// ===== YOUR WORDS: edit the text between the quotes =====
// Keep the quotes and commas. A missing one stops the page from loading.
window.CONTENT = {
  name: "Andrew Chen",
  greeting: "Hi, I’m Andrew!",
  intro: "Project manager who is interested in a career in",
  interests: [ // [emoji, word]
    ["💳", "consumer finance"],
    ["🌱", "sustainability"],
    ["📱", "fintech"],
    ["🌾", "agriculture"],
    ["🏭", "manufacturing"],
  ],
  chat: "Curious about my background, or have an opportunity I should hear about? Reach out! I love sharing advice and connecting with new individuals, so don’t be a stranger!",

  about: "I am currently a project manager at Capital One, based in the DMV, where I help manage the integration of Legacy Discover Financial customer data into the enterprise. Previously, I was at Bank of America and Ameren.\n\nIn my free time, you can find me golfing in the amazing Virginia weather, staying active in sports leagues with my friends, and exploring new cafes in every city I am in.",
  aboutLinks: [ // [phrase in the paragraph, page it opens]; shown bold and gold
    ["Capital One", "https://www.capitalone.com/about/newsroom/"],
    ["Bank of America", "https://newsroom.bankofamerica.com/"],
    ["Ameren", "https://ameren.mediaroom.com/news-releases"],
  ],

  work: [ // one block per box on the left, newest role first
    { tab: "Capital One", sub: "Full-Time", roles: [
      { title: "Card Central Integration", date: "Aug. 2026 to Present",
        bullets: [
          "Planning and overseeing the ongoing migration of millions of Legacy Discover customer accounts to Capital One, following the acquisition of Discover Financial",
        ],
        linkText: "acquisition of Discover Financial",
        linkUrl: "https://www.capitalone.com/about/newsroom/capital-one-completes-acquisition-of-discover/" },
      { title: "AI Program Management Office", date: "July 2025 to July 2026",
        bullets: ["Managed the enterprise AI Use Case lifecycle, the governance process that reviews and tracks AI projects from build to production to mitigate risk"] },
          ] },
    { tab: "Bank of America · Ameren", sub: "Internships", roles: [
      // to add bullets: bullets: ["What you did"],
      { title: "Bank of America", type: "Data Management Analyst", date: "June 2024 to Aug. 2024",
        bullets: ["Created Tableau dashboards that tracked IT tickets to internal support groups, supporting operational excellence within Employee Experience Technology"] },
      { title: "Ameren", type: "Business Analyst", date: "May 2023 to May 2024",
        bullets: ["Supported the team’s transition into Agile and researched and implemented opportunities for data visualization and automation"] },
    ] },
  ],

  school: "University of Illinois Urbana-Champaign",
  degree: "Bachelor of Science in Information Sciences",
  concentration: "Major Concentration in Data Analytics",
  schoolDates: "Aug. 2021 - May 2025",

  skills: ["Stakeholder Management", "Jira", "Process Automation", "SQL", "Snowflake", "Tableau"],
  certificates: [], // example: ["Certificate name, issuer, 2027"]

  linkedin: "https://www.linkedin.com/in/andrewc2025/",
  medium: "https://medium.com/@andrewc427",
  lastUpdated: "2027",
};
