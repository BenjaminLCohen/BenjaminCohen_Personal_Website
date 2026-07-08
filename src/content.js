export const contact = {
  email: "Bencohen16@icloud.com",
  phone: "312.833.3639",
  linkedin: "https://www.linkedin.com/in/benjamin-l-cohen/",
};

export const highlights = [
  {
    label: "Current focus",
    title: "Confined clean-fuel combustion",
    text: "Studying dilute hydrogen and ammonia-hydrogen flame behavior in Hele-Shaw geometry for lower-carbon propulsion and power applications.",
  },
  {
    label: "Methods",
    title: "Physics-informed machine learning",
    text: "Using PINNs and PDE-preserving neural methods to infer temperature, species concentration, velocity, and flame structure from video data.",
  },
  {
    label: "Systems",
    title: "Research data infrastructure",
    text: "Building searchable workflows for high-speed flame footage, Cantera-based processing, and repeatable experimental analysis.",
  },
];

export const projects = [
  {
    slug: "combustion-physics-lab",
    title: "Ammonia-hydrogen combustion in Hele-Shaw confinement",
    eyebrow: "USC Combustion Physics Laboratory",
    summary:
      "Research program focused on capturing quasi-2D flame data, improving experimental repeatability, and building a public database for confined clean-fuel combustion.",
    image: "/assets/hele-shaw-apparatus.webp",
    imageAlt: "Diagram of the Hele-Shaw combustion apparatus",
    tags: ["Combustion", "Clean fuels", "Cantera", "High-speed video"],
    links: [
      { label: "Read project page", href: "/combustion-physics-lab" },
    ],
    details: [
      "The project investigates NH3-H2 and dilute hydrogen flames in a Hele-Shaw apparatus, where two closely spaced plates make flame instabilities visible and repeatable under controlled confinement.",
      "The experimental workflow emphasizes consistent adiabatic flame temperature, high-speed video capture, and data processing pipelines that can scale to thousands of videos.",
      "Current goals include a searchable flame database, automated Cantera integration, and neural classifiers for flame morphology and experimental indexing.",
    ],
  },
  {
    slug: "pinns-and-combustion",
    title: "PINNs for quasi-2D combustion video data",
    eyebrow: "Western States Section of the Combustion Institute",
    summary:
      "Extracting temperature, concentration, and velocity fields from difficult combustion imagery with physics-informed neural networks.",
    image: "/assets/wssci-presentation.webp",
    imageAlt: "Benjamin Cohen presenting combustion research in Salt Lake City",
    tags: ["PINNs", "Inverse problems", "Reacting flows", "Computer vision"],
    links: [
      {
        label: "Watch presentation",
        href: "https://www.youtube.com/watch?v=qt2CE2ZyEQA",
      },
      { label: "Open PINNs PDF", href: "/assets/pinns-ame508.pdf" },
      { label: "Read project page", href: "/pinns-and-combustion" },
    ],
    details: [
      "The work treats flame video as incomplete measurement data and fuses it with physical constraints to reconstruct continuous fields.",
      "The model targets quasi-2D combustion systems where buoyancy, viscous effects, thermal expansion, and diffusive-thermal instabilities make conventional analysis difficult.",
      "Outputs include reconstructed brightness, temperature profiles, concentration profiles, and velocity estimates that can support lower-cost experimental analysis.",
    ],
  },
  {
    slug: "bean-bag-robot",
    title: "Human-thrown projectile trajectory estimation and interception",
    eyebrow: "AIAA 2023",
    summary:
      "A robotic system for estimating and intercepting a human-thrown non-rigid projectile, published through AIAA.",
    image: "/assets/beanbag-robot-poster.webp",
    imageAlt: "Bean-bag robot project poster",
    tags: ["Robotics", "Controls", "Trajectory estimation", "AIAA"],
    links: [
      {
        label: "Open AIAA DOI",
        href: "https://arc.aiaa.org/doi/abs/10.2514/6.2023-71728",
      },
      { label: "Read project page", href: "/bean-bag-robot" },
    ],
    details: [
      "The project combines perception, trajectory estimation, and mechanical interception in a system designed for human-thrown non-rigid projectiles.",
      "The publication is titled Human-Thrown Non-Rigid Projectile Trajectory Estimation and Interception, DOI 10.2514/6.2023-71728.",
    ],
  },
  {
    slug: "oxidizer-turbine-stage",
    title: "Critical design review: oxidizer turbine stage",
    eyebrow: "Aerospace design",
    summary:
      "A technical design review package for an oxidizer turbine stage, preserved as a professional engineering artifact.",
    image: null,
    imageAlt: "",
    tags: ["Turbomachinery", "Design review", "Aerospace systems"],
    links: [
      {
        label: "Open design review PDF",
        href: "/assets/oxidizer-turbine-stage-cdr.pdf",
      },
    ],
    details: [
      "The retained artifact is a full critical design review deck for an oxidizer turbine stage, included as a representative aerospace engineering project.",
    ],
  },
];

export const education = [
  {
    school: "University of Southern California",
    detail: "Ph.D. in Mechanical Engineering, specializing in combustion",
    meta: "2023-2027 | GPA 4.00",
  },
  {
    school: "University of Southern California",
    detail: "M.S. in Aerospace and Mechanical Engineering",
    meta: "2021-2023 | GPA 4.00",
  },
  {
    school: "University of Southern California",
    detail:
      "B.S. in Aerospace and Mechanical Engineering, specializing in fluid and thermodynamics",
    meta: "2019-2023 | GPA 3.77 | Trustee Scholar",
  },
];

export const experience = [
  {
    role: "Combustion Research Assistant",
    org: "USC Combustion Physics Laboratory",
    dates: "October 2019-March 2020, August 2023-present",
    bullets: [
      "Leads quasi-2D flame data capture with a Hele-Shaw apparatus for advanced combustion research.",
      "Develops cloud-based data workflows for high-speed camera footage, post-processing, and Cantera integration.",
      "Builds PINN and PPNN workflows to infer flame structure, temperature, species concentration, and velocity from video.",
      "Contributes CAD, fabrication, and experimental design work for combustion and respirator-related hardware.",
    ],
  },
  {
    role: "Mathematics Research Assistant",
    org: "USC, SURF award recipient",
    dates: "September 2021-August 2022",
    bullets: [
      "Applied deep learning to graph cut problems using generated adjacency-matrix datasets and MATLAB workflows.",
      "Compared neural-network estimates against Goemans-Williamson algorithmic lower bounds.",
      "Explored Gaussian reverse isoperimetry questions through proof-based and simulation techniques.",
    ],
  },
  {
    role: "Machine Shop Management and Mechanical Engineer",
    org: "Accurate Metal Fabricating",
    dates: "Summer 2021, summer 2022, remote 2023",
    bullets: [
      "Supported manufacturing integration after an acquisition by rebuilding SolidWorks drawings, job travelers, and machine programs.",
      "Corrected quoting and manufacturing-method inconsistencies across more than 100 parts.",
      "Designed and prototyped modular outdoor fence systems for SelectSpace.",
    ],
  },
];

export const skills = [
  {
    group: "Scientific computing",
    items: ["Python", "MATLAB", "Mathematica", "Cantera", "Google Colab"],
  },
  {
    group: "Machine learning",
    items: ["PyTorch", "TensorFlow", "Keras", "PINNs", "Graph neural networks"],
  },
  {
    group: "Engineering tools",
    items: ["SolidWorks", "Fusion 360", "Autodesk Inventor", "STAR-CCM+", "CAM"],
  },
  {
    group: "Data and operations",
    items: ["Google APIs", "Excel", "Sheets", "QuickBooks Online", "EPICOR"],
  },
];

export const awards = [
  "Aerospace and Mechanical Engineering Student Achievement Award for Outstanding Ingenuity and Performance, 2023",
  "William Lowell Putnam Math Competition Honor Roll Finalist, 2022",
  "William Lowell Putnam Math Competition Honor Roll Finalist, 2021",
  "USC Viterbi School of Engineering Fellow Merit Research Award, 2019-2022",
  "Undergraduate Research Associate Program grant for Gaussian reverse isoperimetry and deep learning approaches to graph cut problems, 2022",
];
