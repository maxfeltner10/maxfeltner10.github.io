// Keep this array in the desired display order. All paths are relative to index.html.
const projects = [
  {
    id: "ncaa-model",
    title: "NCAA Tournament Selection & Seeding Model",
    category: "Predictive Modeling / Sports Analytics",
    description: "Primary model creator for a four-person Butler team: designed a season-weighted GAM ensemble and repeatable data pipeline for the 2026 Men's Final Four Analytics Challenge. The team finished fourth, predicting 67 of 68 selections and 46 exact seed lines.",
    technologies: ["R", "Generalized Additive Models", "Ensemble Modeling", "Tableau"],
    status: "", featured: true,
    pagePath: "projects/ncaa-model.html",
    imagePath: null, githubUrl: null, demoUrl: null
  },
  {
    id: "cfp-forecast-lab",
    title: "CFP Forecast Lab",
    category: "Machine Learning / Sports Analytics",
    description: "Independently designed and implemented a college football forecasting application, from the modeling and data pipeline to the backend and interface. Combines SP+ game predictions, Monte Carlo season simulation, and neural committee rankings with interactive playoff scenarios.",
    technologies: ["Python", "PyTorch", "React", "TypeScript"],
    status: "Ongoing", featured: true,
    pagePath: "projects/cfp-forecast-lab.html",
    imagePath: "assets/images/cfp-forecast-lab-bracket.png", githubUrl: null, demoUrl: "https://cfpforecastlab.com/"
  },
  {
    id: "golf-dispersion",
    title: "College Golf Shot Dispersion Model",
    category: "Statistical Modeling / Golf Analytics",
    description: "Built a tee-shot dispersion model from 35,359 usable Korn Ferry Tour shot observations and a Monte Carlo aiming prototype for Warren Golf Course. Compared modeled hole difficulty with historical college tournament scoring; ongoing research extends the frozen V1 model.",
    technologies: ["Python", "JavaScript", "Statistical Modeling", "Monte Carlo Simulation"],
    status: "Ongoing", featured: true,
    pagePath: "projects/golf-dispersion.html",
    imagePath: null, githubUrl: null, demoUrl: null
  },
  {
    id: "butler-football",
    title: "Butler Football Analytics",
    category: "Sports Analytics / Reporting",
    description: "Collaborated with Butler Football's statistics team on individual player rep tracking, special-teams statistics and timing dashboards, and live game records for coaching review. Used Excel for tracking and sharing, Tableau for dashboards, and Python for internal scripts.",
    technologies: ["Excel", "Tableau", "Python"],
    status: "", featured: true,
    pagePath: "projects/butler-football.html",
    imagePath: null, githubUrl: null, demoUrl: null
  },
  {
    id: "truck-compliance",
    title: "Truck Compliance Optimizer",
    category: "Full-Stack Development / Geospatial Applications",
    description: "Implemented direction-aware rest-stop planning, Google Maps route export, and a React/Flask compliance chatbot for DriveComply during an Infosys InStep internship. Built login and registration interfaces and contributed early dashboard and compliance prototypes within a three-developer team.",
    technologies: ["React", "Python", "Flask", "Google Maps", "OpenAI Assistants API"],
    status: "", featured: true,
    pagePath: "projects/truck-compliance.html",
    imagePath: null, githubUrl: null, demoUrl: null
  }
];
