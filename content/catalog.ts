import research from "./research.json";
export type Locale = "zh" | "en";
export type Translation = readonly [zh: string, en: string];

export const topics = [
  ["结构工程", "Structural Engineering"],
  ["科学计算", "Scientific Computing"],
  ["软件开发", "Software Development"],
] as const;
export const projects = [
  {
    slug: "finite-elements",
    title: ["有限元仿真", "Finite Element Analysis"],
    intro: [
      "从结构理想化、单元选取到边界条件与荷载设置，建立有限元模型，分析结构在不同工况下的受力与变形。",
      "I choose elements, supports and loads to model how a structure carries forces and deforms under different conditions.",
    ],
    tags: ["MIDAS Civil", "SPACE GASS"],
    cover: "fea",
  },
  {
    slug: "structural-dynamics",
    title: ["结构动力分析", "Structural Dynamics"],
    intro: [
      "从运动方程出发，计算多自由度系统的动力响应，研究刚度和阻尼对结构振动的影响。",
      "I solve the equations of motion for multi-degree-of-freedom systems to study how stiffness and damping affect vibration.",
    ],
    tags: ["MATLAB", "Python"],
    cover: "modes",
  },
  {
    slug: "computation",
    title: ["工程计算与自动化", "Engineering Computation & Automation"],
    intro: [
      "把设计规范和计算方法做成可交互的工具，方便工程师输入设计条件、查看结果并复核计算依据。",
      "I build interactive tools that let engineers enter design conditions, review results and check the calculations behind them.",
    ],
    tags: ["Wen Lab", "TypeScript"],
    cover: "wenlab",
  },
  {
    slug: "management",
    title: ["工程管理系统开发", "Engineering Management Systems"],
    intro: [
      "围绕工程咨询团队的日常工作，开发项目检索、周度台账和现场检查报告编制工具。",
      "I build tools for engineering teams to find past projects, review active work each week and turn inspection notes into reports.",
    ],
    tags: ["React", "Next.js"],
    cover: "ledger",
  },
  {
    slug: "inspection",
    title: ["三维工程可视化", "3D Engineering Visualisation"],
    intro: [
      "把现场草图转为三维结构模型，将裂缝、照片和观察记录关联到具体墙面，方便工程师定位与复查。",
      "I turn site sketches into 3D models and connect each crack, photograph and observation to a wall face for later review.",
    ],
    tags: ["Fieldnotes", "Three.js"],
    cover: "fieldnotes",
  },
  {
    slug: "ai",
    title: ["人工智能应用探索", "Exploring AI Applications"],
    intro: [
      "在软件开发中使用 AI 辅助编程，探索如何检索工程资料、整理信息，并核对生成内容的来源。",
      "I use AI when developing software and explore ways to find engineering records, organise information and check sources.",
    ],
    tags: ["AI", "实验中"],
    cover: "network",
  },
] as const;

export const roles = [
  {
    date: "2026.05",
    org: "WML",
    role: ["结构工程师 · Graduate Structural Engineer", "Graduate Structural Engineer"],
    description: [[research.wml.zh,research.wml.en]],
  },
  {
    date: "2025.02",
    org: "Curtin University",
    role: ["研究助理", "Research Assistant"],
    description: [
      [
        "参与科廷大学与 Main Roads WA 的智能桥梁监测项目，开展现场测试、数据采集与动态位移测量分析。",
        "I work on smart bridge monitoring with Main Roads WA, supporting field tests, data collection and the analysis of displacement under dynamic loading.",
      ],
      [
        "延续博士研究，探索惯容器与局部共振结构的结合，通过理论建模与数值仿真研究低频减振性能。",
        "Building on my PhD, I model how inerters combined with locally resonant structures can attenuate low-frequency vibration.",
      ],
    ],
  },
  {
    date: "2020.05 – 2025.05",
    org: "Curtin University",
    role: ["博士研究 · 结构动力学", "Doctoral Research · Structural Dynamics"],
    description: [
      [
        "研究局部共振型地下结构对高层建筑地震响应的影响。推导运动方程，在 MATLAB 中仿真，并用 ANSYS 和 COMSOL 有限元模型检验理论预测。",
        "I studied how locally resonant meta-basements affect the seismic response of high-rise buildings. I derived equations of motion, simulated them in MATLAB and checked the predictions against ANSYS and COMSOL models.",
      ],
    ],
  },
  {
    date: "2019.10 – 2020.05",
    org: "Country Garden",
    role: ["经理助理 · 工程管理实习", "Assistant to the Manager · Internship"],
    description: [
      [
        "参与项目前期可行性评估和跨部门协调，跟踪施工进度与关键节点。",
        "I supported feasibility reviews, coordinated work across departments and tracked construction milestones.",
      ],
    ],
  },
  {
    date: "2016.12 – 2018.05",
    org: "Sichuan Jiaoda Engineering Detection Consulting",
    role: ["工程师 · 桥梁施工监测", "Engineer · Bridge Construction Monitoring"],
    description: [
      [
        "参与主跨 490 米的钢桁拱桥施工监测。在约一年的驻场工作中，使用全站仪和应变计采集数据，更新 MIDAS 模型，为施工决策提供依据。",
        "I monitored construction of a steel truss arch bridge with a 490 m main span. During a year on site, I used total station and strain gauge readings to update a MIDAS model and inform construction decisions.",
      ],
    ],
    metrics: [
      ["1,066", "节点", "Nodes"],
      ["1,993", "单元", "Elements"],
      ["269", "施工阶段", "Stages"],
    ],
  },
] as const;

export const education = [
  [
    "2020 – 2025",
    "科廷大学",
    "Curtin University",
    "土木工程博士",
    "PhD in Civil Engineering",
    "博士研究校长表彰",
    "Chancellor’s Commendation",
  ],
  [
    "2016 – 2019",
    "西南交通大学",
    "Southwest Jiaotong University",
    "桥梁与隧道工程硕士",
    "MSc in Bridge and Tunnel Engineering",
    "GPA 前 5%",
    "Top 5% by GPA",
  ],
  [
    "2012 – 2016",
    "西南交通大学",
    "Southwest Jiaotong University",
    "土木工程学士",
    "BSc in Civil Engineering",
    "GPA 前 5%",
    "Top 5% by GPA",
  ],
] as const;
export const honours = [
  [
    "2025",
    "科廷大学杰出博士研究校长表彰",
    "Chancellor’s Commendation for Outstanding Doctoral Research, Curtin University",
  ],
  ["2017", "首届大学生桥梁设计竞赛优秀奖", "Excellence Award, College Students Bridge Design Competition"],
  [
    "2016",
    "全国研究生数学建模竞赛二等奖",
    "National Second Prize, Postgraduate Mathematical Contest in Modelling",
  ],
  ["2016", "西南交通大学优秀毕业生", "Outstanding Graduate, Southwest Jiaotong University"],
  [
    "2015",
    "全国大学生节能减排社会实践与科技竞赛二等奖",
    "National Second Prize, Energy Saving and Emission Reduction Competition",
  ],
] as const;
export const skills = [
  {
    methods: [
      "有限元分析、结构动力学、施工阶段分析、振动控制、结构健康监测",
      "Finite element analysis, structural dynamics, construction stage analysis, vibration control and structural health monitoring",
    ],
    tools: [["ANSYS", "Ansys"], ["MIDAS Civil"], ["COMSOL"], ["SPACE GASS"], ["AutoCAD", "Autocad"]],
  },
  {
    methods: [
      "数学建模、运动方程推导、数值求解、模型验证、数据分析与可视化",
      "Mathematical modelling, equations of motion, numerical methods, model validation, data analysis and visualisation",
    ],
    tools: [["MATLAB"], ["Python", "Python"]],
  },
  {
    methods: [
      "工程应用开发、数据管理、三维可视化、AI 辅助开发",
      "Engineering applications, data management, 3D visualisation and AI-assisted development",
    ],
    tools: [
      ["TypeScript", "Typescript"],
      ["React", "React"],
      ["Next.js"],
      ["Three.js", "Threedotjs"],
      ["PostgreSQL", "Postgresql"],
      ["Git"],
    ],
  },
] as const;
export const email = "zw963222744@gmail.com";
export const github = "https://github.com/knightwen";
export const urls = {
  wenlab: "https://wens-tools-platform.vercel.app/",
  finder: "https://wenlab-project-search-demo.vercel.app/",
  ledger: "https://wenlab-project-ledger-demo.vercel.app/",
  fieldnotes: "https://fieldnotes-mvp.vercel.app/",
};
