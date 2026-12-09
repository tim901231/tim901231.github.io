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
    { date: "2026", text: "Paper on DNN quantization for vehicular edge computing published in IEEE Embedded Systems Letters." },
    { date: "Jun 2026", text: "Joined Google as a Silicon Engineer Intern on the Silicon Imaging and Vision Algorithm Team." },
    { date: "Jan 2026", text: "Started my MSCV capstone project, a computer vision digital twin for an insect bioreactor." },
    { date: "2025", text: "PCB global placement paper accepted at DAC 2025." },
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
    "TensorFlow",
    "Hugging Face",
    "OpenCV",
    "Distributed Training",
    "3D Vision / Gaussians",
    "Diffusion Models",
    "Vision-Language Models",
  ],
  projects: [
    {
      name: "Bioreactor Digital Twin (MSCV Capstone Project)",
      venue: "Carnegie Mellon University · Advisor: Laszlo Jeni · Jan 2026 – Present",
      bullets: [
        "Developing the computer vision core of a digital twin for a multispecies insect bioreactor, enabling real-time behavior monitoring",
        "Evaluated state-of-the-art perception models for video-based worm segmentation, balancing computational efficiency with high-fidelity tracking performance",
        "Project scope covers segmentation, tracking and 3D reconstruction of non-human deformable organisms",
      ],
      links: [{ label: "Project Page", url: "https://mscvprojects.ri.cmu.edu/2026teamf15/" }],
      skills: ["Video Segmentation", "Tracking", "3D Reconstruction", "Digital Twin"],
    },
    {
      name: "Langevin Monte Carlo Rendering",
      venue: "Carnegie Mellon University · Apr 2026 – May 2026",
      bullets: [
        "Implemented Langevin Monte Carlo rendering in DIRT, a custom CPU-based rendering engine, bringing gradient-based optimization into Metropolis light transport to render complex light paths",
        "Integrated Enzyme automatic differentiation to compile gradients at the LLVM IR level, cutting backpropagation overhead in gradient descent from 10x to 0.2x",
      ],
      links: [{ label: "Slides", url: "https://docs.google.com/presentation/d/1anll7e8kZgJxGWpSmX5uOkofIVEeMG4sI8K6yylXkAE/edit?usp=sharing" }],
      skills: ["Physics-Based Rendering", "MCMC", "Automatic Differentiation", "C++"],
    },
    {
      name: "ManipulateGaussian: 3D Gaussian Manipulation from Observed Vibrations",
      venue: "Carnegie Mellon University · Nov 2025 – Dec 2025",
      bullets: [
        "Architected a framework that learns and visualizes physically plausible vibration behaviors directly from monocular video, producing re-animatable 3D Gaussians",
        "Extracted frequency modality features and ran physics-based simulations to model the response for each frequency basis",
      ],
      links: [{ label: "Code", url: "https://github.com/astonishingwolf/Gaussian-Manipulation" }],
      skills: ["3D Gaussian Splatting", "Modal Analysis", "Physics Simulation"],
    },
    {
      name: "Receler: Reliable Concept Erasing of Text-to-Image Diffusion Models via Lightweight Erasers",
      venue: "ECCV 2024 · NTU Vision and Learning Lab · 3rd author",
      description:
        "A robust machine unlearning algorithm that erases concepts from diffusion models with lightweight LoRA erasers, improving accuracy by 2.2% and robustness by 24.8%.",
      links: [
        { label: "Project Page", url: "https://jasper0314-huang.github.io/receler-concept-erasing/" },
        { label: "Code", url: "https://github.com/jasper0314-huang/Receler" },
      ],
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
      venue: "DAC 2025 · NTU EDA Lab · 3rd author",
      description:
        "Evaluated PCB routing performance by integrating the lab’s algorithm with the commercial tool Allegro and adapting it to the open-source tool KiCad for routing feasibility testing.",
      links: [{ label: "Paper", url: "https://ieeexplore.ieee.org/document/11133056" }],
      skills: ["PCB Placement", "Routing", "C++"],
    },
    {
      name: "A Quantization Strategy for Communication-Efficient DNN Inference in Vehicular Edge Computing",
      venue: "IEEE Embedded Systems Letters 2026 · 2nd author",
      description:
        "A design-time deep reinforcement learning strategy for DNN quantization in vehicular edge computing that adapts to changing communication and computing conditions at runtime while meeting accuracy-drop constraints, saving up to 21% latency and 44% channel occupancy versus greedy strategies in a two-vehicle setting.",
      links: [{ label: "Paper", url: "https://ieeexplore.ieee.org/abstract/document/11655880" }],
      skills: ["Deep Reinforcement Learning", "DNN Quantization", "Edge Computing"],
    },
    {
      name: "Visual Query 2D Localization",
      venue: "National Taiwan University · Nov 2023 – Dec 2023",
      bullets: [
        "Added a super-resolution module and an IoU-based loss to a trained network to better detect tiny objects",
        "Incorporated textual information with CLIP, improving stAP25 by 0.6%",
      ],
      links: [],
      skills: ["Object Localization", "Super-Resolution", "CLIP"],
    },
    {
      name: "3D Reconstruction from Road Marker Feature Points",
      venue: "National Taiwan University · May 2023 – Jun 2023",
      bullets: [
        "Built a car localization system from LiDAR point clouds and camera data",
        "Handled shadowed and overexposed regions in HSV space to extract road markers reliably",
        "Applied the pinhole camera model with point cloud matching, improving the localization score by 23% through adaptive frame-to-frame data merging",
      ],
      links: [],
      skills: ["LiDAR", "Localization", "Point Cloud Registration"],
    },
  ],
  experience: [
    {
      company: "Google",
      title: "Silicon Engineer Intern, Silicon Imaging and Vision Algorithm Team",
      location: "New Taipei, Taiwan",
      dateRange: "Jun 2026 – Aug 2026",
      bullets: [
        "Applied machine learning to image processing algorithms in the Pixel Image Signal Processor (ISP) pipeline",
        "Investigated machine learning methods for keyframe selection in mobile videos, collecting targeted datasets and establishing performance baselines to expose the limitations of the existing algorithm and validate a proof of concept",
        "Engineered a multi-modal input selection system and ran comprehensive experiments to evaluate design trade-offs and optimize the system architecture",
      ],
    },
    {
      company: "IBM Thomas J. Watson Research Center",
      title: "Machine Learning Research Intern",
      advisor: "Pin-Yu Chen",
      location: "Yorktown Heights, NY",
      dateRange: "Jun 2024 – Sep 2024",
      bullets: [
        "Analyzed the statistical properties of vision foundation model embeddings for AI-generated images under perturbations, giving deeper insight into how these models can be leveraged for deepfake detection",
        "Formulated a training-free detection method based on how embeddings respond to Gaussian blur, achieving a 15.3% AUROC improvement over prior state-of-the-art training-free methods",
        "Released the work as an arXiv preprint",
      ],
    },
    {
      company: "NTU Vision and Learning Lab",
      title: "Undergraduate Researcher",
      advisor: "Yu-Chiang Frank Wang",
      location: "Taipei, Taiwan",
      dateRange: "Jul 2022 – Jun 2025",
      bullets: [
        "Implemented baselines for domain-specific image captioning, contributing to performance evaluation",
        "Pioneered Receler, a robust machine unlearning algorithm that erases concepts from text-to-image diffusion models using lightweight LoRA erasers, improving accuracy by 2.2% and robustness by 24.8%",
        "Co-authored the resulting paper (3rd author), accepted at ECCV 2024",
      ],
    },
    {
      company: "NTU EDA Lab",
      title: "Undergraduate Researcher",
      advisor: "Yao-Wen Chang",
      location: "Taipei, Taiwan",
      dateRange: "Sep 2024 – Dec 2024",
      bullets: [
        "Evaluated PCB routing performance by integrating the lab’s algorithm with the commercial tool Allegro",
        "Adapted the flow to the open-source tool KiCad for routing feasibility testing",
        "Co-authored the paper (3rd author), accepted at DAC 2025",
      ],
    },
    {
      company: "National Taiwan University",
      title: "Teaching Assistant",
      location: "Taipei, Taiwan",
      dateRange: "Feb 2023 – Jun 2023 & Sep 2024 – Dec 2024",
      bullets: [
        "Graded Signals and Systems assignments and exams for 200+ students and hosted office hours to deliver timely feedback",
        "Designed homework and the final project for Deep Learning for Computer Vision, preparing students for research",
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
        "Selected coursework: Learning for 3D Vision, Simultaneous Localization and Mapping, Physics-Based Rendering, Advanced Computer Vision, Introduction to Machine Learning",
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
