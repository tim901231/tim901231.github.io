export const siteConfig = {
  name: "Chung-Ting Tsai",
  title: "M.S. in Computer Vision",
  affiliation: "Carnegie Mellon University",
  location: "Pittsburgh, PA",
  description: "Portfolio website of Chung-Ting Tsai",
  accentColor: "#1f3a5f",
  // Put a square headshot in /public (e.g. public/profile.jpg) and set its file name here.
  // Leave empty to show your initials instead.
  photo: "profile.jpg",
  social: {
    email: "ct.tim.tsai@gmail.com",
    linkedin: "https://www.linkedin.com/in/chungtingt/",
    resume: "https://drive.google.com/file/d/1rnQVSARjmtMx63pRnFFrEJozABC0A9bs/view?usp=sharing",
    github: "https://github.com/tim901231",
  },
  aboutMe:
    "I’m 蔡仲廷, a Master of Science student in Computer Vision at Carnegie Mellon University. I work on 3D vision, physics-based rendering and generative models, and have interned at Google (Silicon Imaging and Vision Algorithm Team) and the IBM Thomas J. Watson Research Center. I received my B.S. in Electrical Engineering from National Taiwan University, where I did research in the Vision and Learning Lab and co-authored a paper at ECCV 2024. I also have a background in RTL design, electronic design automation (EDA) and quantum computing.",
  news: [
    { date: "Jun 2026", text: "Joined Google as a Silicon Engineer Intern on the Silicon Imaging and Vision Algorithm Team." },
    { date: "Jan 2026", text: "Started my MSCV capstone project, a computer vision digital twin for an insect bioreactor." },
    { date: "2025", text: "Started the M.S. in Computer Vision program at Carnegie Mellon University." },
    { date: "Nov 2024", text: "Preprint on training-free AI-generated image detection released on arXiv." },
    { date: "2024", text: "Receler accepted at ECCV 2024." },
    { date: "Jun 2024", text: "Joined the IBM Thomas J. Watson Research Center as a Machine Learning Research Intern." },
  ],
  skills: [
    "Python",
    "C/C++",
    "PyTorch",
    "PyTorch DDP",
    "JAX",
    "Hugging Face",
    "OpenCV",
    "Distributed Training",
    "3D Vision / Gaussians",
    "Diffusion Models",
  ],
  projects: [
    {
      name: "Bioreactor Digital Twin (MSCV Capstone Project)",
      venue: "Carnegie Mellon University · Jan 2026 – Present",
      description:
        "Developing the computer vision core of a digital twin for a multispecies insect bioreactor for real-time behavior monitoring, and evaluating state-of-the-art perception models for video-based worm segmentation that balance efficiency with high-fidelity tracking.",
      links: [],
      skills: ["Video Segmentation", "Tracking", "Digital Twin"],
    },
    {
      name: "Langevin Monte Carlo Rendering",
      venue: "Carnegie Mellon University · Apr 2026 – May 2026",
      description:
        "Implemented Langevin Monte Carlo rendering in DIRT, a CPU-based rendering engine, to support gradient-based Metropolis light transport for complex light paths. Integrated Enzyme AD for LLVM IR gradient compilation, cutting backpropagation overhead in gradient descent from 10x to 0.2x.",
      links: [],
      skills: ["Physics-Based Rendering", "MCMC", "Automatic Differentiation", "C++"],
    },
    {
      name: "ManipulateGaussian: 3D Gaussian Manipulation from Observed Vibrations",
      venue: "Carnegie Mellon University · Nov 2025 – Dec 2025",
      description:
        "Built a framework that learns and visualizes physically plausible vibration behaviors directly from monocular video, producing animatable 3D Gaussians by simulating physics-based responses and modeling the response for each frequency basis.",
      links: [{ label: "Code", url: "https://github.com/astonishingwolf/Gaussian-Manipulation" }],
      skills: ["3D Gaussian Splatting", "Modal Analysis", "Physics Simulation"],
    },
    {
      name: "Receler: Reliable Concept Erasing of Text-to-Image Diffusion Models via Lightweight Erasers",
      venue: "ECCV 2024 · NTU Vision and Learning Lab",
      description:
        "A robust machine unlearning algorithm using LoRA for diffusion models, improving accuracy by 2.2% and robustness by 24.8% (3rd author).",
      links: [{ label: "Code", url: "https://github.com/jasper0314-huang/Receler" }],
      skills: ["Diffusion Models", "Machine Unlearning", "LoRA"],
    },
    {
      name: "Understanding and Improving Training-Free AI-Generated Image Detections with Vision Foundation Models",
      venue: "arXiv 2024 · IBM Research",
      description:
        "Analyzed embeddings of AI-generated images under perturbations and proposed a training-free detection method based on embedding responses to Gaussian blur, improving AUROC by 15.3% over prior training-free methods.",
      links: [{ label: "arXiv", url: "https://arxiv.org/abs/2411.19117" }],
      skills: ["Vision Foundation Models", "Robustness Analysis", "Deepfake Detection"],
    },
    {
      name: "Clearance-Constrained PCB Global Placement with Heterogeneous Components",
      venue: "IEEE",
      description:
        "Evaluated PCB routing performance by integrating the lab’s placement algorithm with the commercial tool Allegro and adapting it to the open-source tool KiCad for routing feasibility testing.",
      links: [{ label: "Paper", url: "https://ieeexplore.ieee.org/document/11133056" }],
      skills: ["VLSI", "C++", "Routing"],
    },
  ],
  experience: [
    {
      company: "Google",
      title: "Silicon Engineer Intern, Silicon Imaging and Vision Algorithm Team",
      location: "New Taipei, Taiwan",
      dateRange: "Jun 2026 – Aug 2026",
      bullets: [
        "Investigated machine learning methods for keyframe selection in mobile videos, collecting targeted datasets and establishing performance baselines to address algorithmic limitations and validate a proof of concept",
        "Engineered a multi-modal input selection system and ran comprehensive experiments to evaluate design trade-offs and optimize the system architecture",
      ],
    },
    {
      company: "IBM Thomas J. Watson Research Center",
      title: "Machine Learning Research Intern",
      location: "Yorktown Heights, NY",
      dateRange: "Jun 2024 – Sep 2024",
      bullets: [
        "Analyzed statistical properties of embeddings from AI-generated images under perturbations, providing deeper insight for leveraging foundation vision models in deepfake detection",
        "Formulated a training-free detection method based on embedding responses to Gaussian blur, achieving a 15.3% AUROC improvement over prior state-of-the-art training-free methods",
      ],
    },
    {
      company: "NTU Vision and Learning Lab",
      title: "Undergraduate Researcher",
      location: "Taipei, Taiwan",
      dateRange: "Jul 2022 – Jun 2025",
      bullets: [
        "Implemented baselines for domain-specific image captioning, contributing to performance evaluation",
        "Pioneered a robust machine unlearning algorithm using LoRA for diffusion models, improving accuracy by 2.2% and robustness by 24.8%; co-authored a paper (3rd author) accepted at ECCV 2024",
      ],
    },
    {
      company: "National Taiwan University",
      title: "Teaching Assistant",
      location: "Taipei, Taiwan",
      dateRange: "Feb 2023 – Jun 2023 & Sep 2024 – Dec 2024",
      bullets: [
        "Graded Signals and Systems assignments and exams for 200+ students and held office hours",
        "Designed homework and the final project for Deep Learning for Computer Vision",
      ],
    },
  ],
  education: [
    {
      school: "Carnegie Mellon University",
      degree: "Master of Science in Computer Vision",
      location: "Pittsburgh, PA",
      dateRange: "2025 – Dec 2026",
      achievements: [
        "GPA: 4.28/4.0",
        "Selected coursework: Learning for 3D Vision, Simultaneous Localization and Mapping, Physics-Based Rendering",
      ],
    },
    {
      school: "National Taiwan University",
      degree: "Bachelor of Science in Electrical Engineering",
      location: "Taipei, Taiwan",
      dateRange: "2020 – Jun 2024",
      achievements: [
        "GPA: 4.18/4.3",
        "Honors: Fu Bell Scholarship, Dean’s List (2 semesters)",
        "Certificate: Quantum Computation and Information Program",
        "Selected coursework: Deep Learning for Computer Vision, Reinforcement Learning",
      ],
    },
  ],
};
