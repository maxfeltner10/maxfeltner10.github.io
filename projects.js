// The array order determines display order within each section.
const projects = [
  {
    id: "ncaa-model",
    title: "NCAA Tournament Selection & Seeding Model",
    category: "Predictive Modeling",
    description: "Which teams will make the 68-team field? I designed the model and data pipeline for our four-person Butler team. We predicted 67 of 68 selections and finished fourth in the 2026 Men’s Final Four Analytics Challenge.",
    technologies: ["R","Generalized additive models","Ensembles"],
    featured: true,
    pagePath: "projects/ncaa-model.html"
  },
  {
    id: "golf-dispersion",
    title: "College Golf Intelligence",
    category: "Decision Support",
    description: "Where should a coach spend limited practice time? I built a Warren Golf Course scouting dashboard using 504 player-rounds and 9,072 hole scores to help coaches decide which holes to practice and what to rehearse.",
    technologies: ["JavaScript","Scoring distributions","Simulation"],
    featured: true,
    pagePath: "projects/golf-dispersion.html"
  },
  {
    id: "cfp-forecast-lab",
    title: "CFP Forecast Lab",
    category: "Forecasting & Scenario Analysis",
    description: "How does one conference championship change the playoff field? I built a simulator and neural ranking model that let readers compare outcomes while holding the other games’ random draws fixed.",
    technologies: ["Python","PyTorch","Monte Carlo"],
    featured: true,
    pagePath: "projects/cfp-forecast-lab.html"
  },
  {
    id: "pga-tour-putting",
    title: "PGA Tour Putting Research",
    category: "Statistical Research",
    description: "Do golfers rebound above their usual level after a poor putting round? I compared consecutive rounds against each golfer’s historical baseline and found no systematic overshoot.",
    technologies: ["Python","Regression","Forecast validation"],
    featured: true,
    pagePath: "projects/pga-tour-putting.html"
  },
  {
    id: "truck-compliance",
    title: "DriveComply",
    category: "Infosys InStep",
    description: "How can drivers plan rest stops along a route? I built direction-aware stop planning, Google Maps export, and a compliance chatbot for our team’s trucking application.",
    technologies: ["React","Flask","Google Maps"],
    featured: false,
    pagePath: "projects/truck-compliance.html"
  },
  {
    id: "butler-football",
    title: "Butler Football Analytics",
    category: "Coaching Reports",
    description: "I tracked and shared snap counts with coaches, built special-teams timing dashboards, and maintained a running practice-play log.",
    technologies: ["Excel","Tableau","Live statistics"],
    featured: false,
    pagePath: "projects/butler-football.html"
  },
  {
    id: "gigachat",
    title: "GigaChat",
    category: "Backend Development",
    description: "I built ASP.NET Core API endpoints, set up SQL Server, and worked with Entity Framework Core for our team’s messaging application. I completed 22 of our 36 user stories.",
    technologies: ["C#","ASP.NET Core","Entity Framework Core"],
    featured: false,
    pagePath: "projects/gigachat.html"
  },
  {
    id: "ihsaa-handbook-chatbot",
    title: "IHSAA Handbook Chatbot",
    category: "Butler EPICS Team Project",
    description: "I led the team and integrated components for a Flask chatbot that answered Indiana high school athletics rules questions with citations to the handbook.",
    technologies: ["Python","Flask","Source citations"],
    featured: false,
    pagePath: "projects/ihsaa-handbook-chatbot.html"
  },
  {
    id: "806ology",
    title: "806ology",
    category: "NCAA Basketball Rankings · Invitation-only Beta",
    description: "I built scheduled data refreshes and snapshot validation for an in-season basketball rankings and bracket projection site that keeps serving its last valid forecast when incoming data fails checks.",
    technologies: ["Python","Data validation","Versioned snapshots"],
    featured: false,
    pagePath: "projects/806ology.html"
  }
];
