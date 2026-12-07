// Edit this one file to personalise the whole portfolio.
export const profile = {
  name: "Abhishek",
  initials: "Abhishek Kadam",
  roles: ["Devops Engineer", 1800, "Full Stack Developer", 1800, "Cloud & DevOps", 1800],
  tagline: "I build web apps from database to deployment, and automate how they ship.",
  about:
  "I'm an aspiring DevOps engineer who enjoys automating how software gets built, tested and shipped. I build CI/CD pipelines with GitLab, deploy applications on AWS and work comfortably in Linux. My background in Python, Java, SQL and React helps me understand the code I'm deploying, so I can work well with both developers and operations teams. I'm looking for a DevOps or cloud role where I can keep building reliable, automated systems.",
  photo: "/profile.png", // put your photo in /public/profile.jpg
  resume: "/resume.pdf", // put your resume in /public/resume.pdf
  email: "abhishekkadam1436@gmail.com",
  github: "https://github.com/Abhishek-812008",
  linkedin: "https://www.linkedin.com/in/abhishek-kadam-0020a2378/",
  formspree: "https://formspree.io/f/your_form_id", // create a free form at formspree.io
};

export const stats = [
  { value: 4, label: "Projects built" },
  { value: 10, label: "Technologies used" },
  { value: 2, label: "Certifications" },
];

export const skills = [
  { group: "Languages", items: ["Python", "Core Java", "JavaScript"] },
  { group: "Frontend", items: ["HTML", "CSS", "React JS", "Tailwind CSS"] },
  { group: "Backend and data", items: ["Advanced Java (JDBC)", "SQL", "DBMS"] },
  { group: "Cloud and DevOps", items: ["AWS", "GitLab CI/CD", "Git"] },
  { group: "Systems", items: ["Linux / OS commands", "Shell basics"] },
];

export const projects = [
  {
    title: "EquipEase",
    subtitle: "Campus Equipment Lending & Maintenance System",
    category: "Advanced Java",
    desc: "Manages lending and returns of campus equipment and tracks maintenance requests, with all records stored in a SQL database through JDBC.",
    tags: ["Advanced Java", "JDBC", "SQL"],
    image: "/projects/equipease.png",
    live: "",
    video: "",
    repo: "https://github.com/yourname/equipease",
  },
  {
    title: "Smart Ambulance Dispatch System",
    subtitle: "Emergency response automation",
    category: "Python",
    desc: "Python system that receives emergency requests and dispatches the most suitable available ambulance.",
    tags: ["Python"],
    image: "/projects/ambulance.png",
    live: "",
    video: "",
    repo: "https://github.com/yourname/smart-ambulance-dispatch",
  },
  {
    title: "BagEase",
    subtitle: "Bag Shop Sales, Repair & Customer Management System",
    category: "React JS",
    desc: "React application for a bag shop to record sales, track repair jobs and manage customer details in one place.",
    tags: ["React JS", "JavaScript", "CSS"],
    image: "/projects/bagease.png",
    live: "https://bag-ease.vercel.app",
    video: "",
    repo: "https://github.com/yourname/bagease",
  },
];

export const timeline = [
  {
    tag: "Start",
    when: "2022 - 2023",
    title: "Secondary Education",
    org: "Abhudaya Education Society High School, Mumbai",
    badges: ["SSC Board - 79.80%"],
    note: "Completed SSC with 79.80%, building a strong foundation in mathematics and logical thinking.",
    current: false,
  },
  {
    tag: "Level up",
    when: "2023 - 2025",
    title: "Higher Secondary",
    org: "S.I.W.S College, Wadala",
    badges: ["HSC Board - 62.59%"],
    note: "Completed HSC at S.I.W.S College, Wadala, and used this phase to move toward computers and programming, which led me to B-CS.",
    current: false,
  },
  {
    tag: "Current",
    when: "2025 - Present",
    title: "Bachelor of Computer Science",
    org: "Pillai Collage Of Arts,Commerce And Science / New Panvel",
    badges: ["Sem 1: 9.59", "Sem 2: 9.27", "Sem 3: 8.86"],
    note: "Scored above 8.8 SGPA in every semester so far while building real projects: BagEase (React), EquipEase (Advanced Java) and a Smart Ambulance Dispatch System (Python).",
    current: true,
  },
];
