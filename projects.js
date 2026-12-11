// The array order determines display order within each section.
const projects = [
  {
    id: "806ology",
    title: "806ology",
    category: "Statistical Modeling & Data Engineering",
    description: "The invitation-only beta uses 10,000 simulated seasons to forecast NCAA tournament selection, seeding, and advancement for 365 Division I teams. An offline research engine simulates all 32 conference tournaments.",
    technologies: ["Python","Generalized additive models","Monte Carlo simulation"],
    featured: true,
    pagePath: "projects/806ology.html"
  },
  {
    id: "cfp-forecast-lab",
    title: "CFP Projection Lab",
    category: "Forecasting & Scenario Analysis",
    description: "I built an app to forecast the 12-team College Football Playoff and show how changing a game result can reshape the field. It simulates the remaining season, resolves conference tiebreakers, and estimates the selection committee’s rankings.",
    technologies: ["Python","PyTorch","Monte Carlo"],
    featured: true,
    pagePath: "projects/cfp-forecast-lab.html"
  },
  {
    id: "golf-dispersion",
    title: "College Golf Intelligence",
    category: "Golf Analytics",
    description: "I hand-traced and measured all 18 holes at Warren Golf Course, built a tee-shot strategy simulator from professional shot data and published scoring benchmarks, and turned two years of college tournament scores into a scouting dashboard.",
    technologies: ["JavaScript","Scoring distributions","Simulation"],
    featured: true,
    pagePath: "projects/golf-dispersion.html"
  },
  {
    id: "ncaa-model",
    title: "2026 NCAA Men’s Final Four Analytics Challenge",
    category: "Tournament Selection & Seeding",
    description: "Our Butler team finished fourth in the undergraduate division. Our model correctly picked 67 of 68 teams in the NCAA men’s tournament and projected the overall seed order.",
    technologies: ["R","Generalized additive models","Ensembles"],
    featured: true,
    pagePath: "projects/ncaa-model.html"
  },
  {
    id: "pga-tour-putting",
    title: "Regression to the Mean in Professional Golf",
    category: "Statistical Research",
    description: "I analyzed 23 years of PGA Tour data to test whether golfers putt above their historical average after a poor round. In the development sample, after first rounds more than three strokes below baseline, 97.3% of second rounds improved and 46.8% exceeded baseline.",
    technologies: ["Python","Regression","Forecast validation"],
    featured: true,
    pagePath: "projects/pga-tour-putting.html"
  },
  {
    id: "truck-compliance",
    title: "DriveComply",
    category: "Infosys InStep",
    description: "I built a planner that finds rest stops along a truck route and exports them to Google Maps. I also built the compliance chatbot for our team’s app.",
    technologies: ["React","Flask","Google Maps"],
    featured: false,
    pagePath: "projects/truck-compliance.html"
  },
  {
    id: "butler-football",
    title: "Butler Football Analytics",
    category: "Student Statistician",
    description: "I logged plays at fall and spring practices, tracked live games, built special-teams timing dashboards, and analyzed Butler Football’s roster by home geography and academic program.",
    technologies: ["Excel","Tableau","Python"],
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
    description: "I led the team and integrated the Flask chatbot. It answered questions about Indiana high school athletics rules and cited the handbook.",
    technologies: ["Python","Flask","Source citations"],
    featured: false,
    pagePath: "projects/ihsaa-handbook-chatbot.html"
  }
];
