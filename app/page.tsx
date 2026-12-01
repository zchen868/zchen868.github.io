"use client"

import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type PointerEvent as ReactPointerEvent } from "react"

const navItems = [
  ["About", "#about"],
  ["Education", "#education"],
  ["Research", "#research"],
  ["Experience", "#experience"],
  ["Projects", "#projects"],
  ["CV", "#resume"],
  ["Contact", "#contact"],
]

type Project = {
  name: string
  repo?: string
  summary: string
  tags: string[]
  image: string
  caption: string
  finding?: string
  gallery?: { src: string; caption: string }[]
  source?: string
  report?: string
  visual?: "policy" | "segmentation"
}

const projects: Project[] = [
  {
    name: "Semantic Segmentation for Urban Scenes",
    repo: "https://github.com/zchen868/Computer-Vision",
    summary: "Compared a simple segmentation network and PSPNet on CamVid's 11 semantic classes. Investigated ImageNet pretraining, data augmentation, pyramid pooling, and auxiliary loss, with qualitative inspection of street-scene predictions.",
    tags: ["Computer Vision", "PyTorch", "PSPNet", "CamVid"],
    image: "cv-segmentation-6-0.png",
    caption: "PSPNet qualitative predictions and reference labels for street scenes.",
    finding: "Validation mIoU increased from 0.4154 for the unpretrained baseline to 0.5676 with pretraining and augmentation. The reported no-PPM configuration reached 0.5858; adding PPM did not improve that result. Small classes such as signs and poles remained difficult.",
    gallery: [{ src: "cv-segmentation-5-0.png", caption: "Baseline segmentation: street image, predicted classes, and reference labels." }],
    visual: "segmentation",
  },
  {
    name: "Scene Recognition with CNNs & Transfer Learning",
    repo: "https://github.com/zchen868/Computer-Vision",
    summary: "Trained a convolutional scene classifier and evaluated data augmentation, normalization, dropout, network depth, and batch normalization. Compared the resulting SimpleNet with a fine-tuned pretrained ResNet and inspected class-level confusion.",
    tags: ["Computer Vision", "CNN", "ResNet", "Transfer Learning"],
    image: "cv-scene-7-1.png",
    caption: "Training and validation accuracy for the fine-tuned ResNet scene classifier.",
    finding: "The reported final validation accuracy was 0.57 for SimpleNetFinal and 0.8513 for ResNet. Confusion-matrix inspection helped identify visually similar scene classes and ambiguous indoor examples.",
    gallery: [{ src: "cv-scene-4-1.png", caption: "SimpleNetFinal accuracy history." }, { src: "cv-scene-8-0.png", caption: "Scene-classification confusion matrix for the final ResNet model." }],
  },
  {
    name: "Camera Calibration, Epipolar Geometry & RANSAC",
    repo: "https://github.com/zchen868/Computer-Vision",
    summary: "Estimated camera projection matrices and camera centers from 3D-to-2D correspondences. Computed fundamental matrices and used RANSAC to estimate geometry in the presence of outliers, visualizing inlier correspondences and epipolar constraints.",
    tags: ["Computer Vision", "Camera Calibration", "RANSAC", "Multi-view Geometry"],
    image: "cv-geometry-5-0.png",
    caption: "Epipolar lines across a calibrated image pair.",
    gallery: [{ src: "cv-geometry-2-1.png", caption: "Actual image points compared with projected 3D points." }, { src: "cv-geometry-8-0.png", caption: "Notre Dame feature correspondences retained after RANSAC estimation." }],
  },
  {
    name: "Local Feature Detection & SIFT-style Matching",
    repo: "https://github.com/zchen868/Computer-Vision",
    summary: "Implemented Harris interest-point detection, non-maximum suppression, normalized patch descriptors, SIFT-style gradient histograms, and distance-ratio matching. Compared matches across Notre Dame, Mount Rushmore, and a challenging Gaudí image pair.",
    tags: ["Computer Vision", "Harris Corners", "SIFT", "Feature Matching"],
    image: "cv-matching-12-0.png",
    caption: "SIFT-style feature matches on the Mount Rushmore image pair.",
    finding: "The report records 0.960265 matching accuracy for the Mount Rushmore SIFT configuration. Performance varied across image pairs, with the large viewpoint and scale differences in the Gaudí pair remaining challenging.",
    gallery: [{ src: "cv-matching-11-1.png", caption: "SIFT-style matching on Notre Dame." }, { src: "cv-matching-9-0.png", caption: "Normalized-patch matching for comparison." }],
  },
  {
    name: "Image Filtering & Multi-scale Hybrid Images",
    repo: "https://github.com/zchen868/Computer-Vision",
    summary: "Implemented spatial convolution and Gaussian filtering in NumPy, then combined low-frequency content from one image with high-frequency content from another. Compared NumPy and PyTorch implementations and explored how cutoff frequency changes perception across viewing scales.",
    tags: ["Computer Vision", "NumPy", "PyTorch", "Image Processing"],
    image: "cv-hybrid-6-0.png",
    caption: "Motorcycle/bicycle hybrid viewed at progressively smaller scales.",
    gallery: [{ src: "cv-hybrid-6-1.png", caption: "Plane/bird hybrid across viewing scales." }, { src: "cv-hybrid-7-0.png", caption: "Portrait hybrid showing the contribution of low and high spatial frequencies." }],
  },
  {
    name: "Neural Networks from Scratch: Learning & Capacity",
    summary: "Implemented perceptron computations, sigmoid activation derivatives, and neural-network learning in Python. Evaluated handwritten pen-digit and car-evaluation datasets with repeated restarts and hidden-layer width sweeps, reporting means and variability rather than a single run.",
    tags: ["AI Foundations", "Python", "Neural Networks", "Experimental Analysis"],
    image: "ai-neural-4.jpg",
    caption: "Pen-digit classification accuracy versus hidden-layer width.",
    finding: "The repeated-restart experiment reports mean accuracy of approximately 0.9041 on pen data and 0.986 on car data. Width-sweep results showed diminishing gains as the hidden layer grew.",
    gallery: [{ src: "ai-neural-7.jpg", caption: "Car-evaluation classification accuracy across hidden-layer widths." }],
  },
  {
    name: "Search & Tabular Reinforcement Learning Agents",
    summary: "Implemented depth-first search, breadth-first search, uniform-cost search, and A* in a Pacman environment. Explored value iteration and tabular Q-learning with epsilon-greedy action selection, reward updates, and terminal-state handling in the accompanying reinforcement-learning tasks.",
    tags: ["AI Foundations", "Search", "A*", "Q-learning", "MDP"],
    image: "ai-search-maze.png",
    caption: "Pacman maze and explored search states (environment illustration).",
    gallery: [{ src: "ai-q-learning-environment.png", caption: "Gridworld state-action values for tabular reinforcement learning (environment illustration)." }],
  },
  {
    name: "ActiveRec: Interactive Movie Recommendation",
    repo: "https://github.com/zchen868/data-visual-analytics-projects",
    summary: "Team project combining an attention-enhanced NeuMF recommender with a D3.js interface and Flask backend. Users filter by genre and adjust eight PCA component weights to explore how latent preferences change their top-10 movie recommendations. Evaluated on MovieLens 1M.",
    tags: ["Neural Collaborative Filtering", "D3.js", "Flask", "PCA"],
    image: "activerec-interface.png",
    caption: "Preference controls and dynamically ranked movie recommendations.",
    finding: "Reported Hit Ratio: 0.8075; NDCG: 0.55. Eight principal components retained about 90% of variance. In a five-participant study, usability and perceived control each averaged 4.8/5; this small study is exploratory.",
    gallery: [
      { src: "activerec-training.png", caption: "NDCG and Hit Ratio during recommender training." },
    ],
    source: "CSE 6242 team poster and final report; Ruiqi Xie, Yu Zheng, Yelu Wang, Zhenyu Chen, Annie Yang.",
    report: "/research/activerec-report.pdf",
  },
  {
    name: "PolicyMind: A Multi-task LLM for Policy Documents",
    repo: "https://github.com/zchen868/deep-learning-projects",
    summary: "Team project combining policy classification and retrieval-augmented question answering. Adapted Llama-3.2-3B-Instruct with 4-bit quantization and LoRA, using 10,822 policy observations with 50 binary labels. A retrieval workflow over 314 national strategy documents provides context for long-document questions.",
    tags: ["LLM", "LoRA", "4-bit Quantization", "RAG", "Multi-label Classification"],
    image: "policymind-metrics.png",
    caption: "Micro-averaged precision, recall, and F1 before and after adaptation.",
    finding: "Fine-tuning increased micro-F1 from 0.1686 to 0.6010, with micro-precision 0.6998 and micro-recall 0.5267. Retrieval-augmented Q&A complements the classification model.",
    visual: "policy",
    source: "CS 7643 final presentation; Huanzhong Jia, Linhao Bai, Zhenyu Chen, Liming Liu.",
  },
  {
    name: "Epidemic Spread Modeling: Behavior, Climate & Policy",
    summary: "Team simulation project combining agent-based, network, and environmental models. Agents move between two regions in susceptible, infected, recovered, and vaccinated states. The model incorporates temperature, humidity, virus mutation, vaccination, and infection-triggered lockdowns to explore what-if scenarios.",
    tags: ["Python", "Agent-based Modeling", "SIRV", "Visual Analytics"],
    image: "epidemic-lockdown.png",
    caption: "Spatial agent states and strain counts during a lockdown scenario.",
    finding: "Visualized regional epidemic curves and new infections per frame alongside spatial agent dynamics. The results illustrate the model's behavior under its assumptions; they are not a calibrated forecast of real-world infections.",
    gallery: [
      { src: "epidemic-concept.png", caption: "Conceptual model connecting movement, infection, recovery, vaccination, and environmental effects." },
      { src: "epidemic-start.png", caption: "Early simulation state before substantial transmission." },
      { src: "epidemic-later.png", caption: "Later simulation state after the lockdown phase." },
      { src: "epidemic-comparison.jpg", caption: "Susceptible, infected, and recovered trajectories in the two regions." },
      { src: "epidemic-incidence.jpg", caption: "New infections per frame in the illustrated simulation run." },
    ],
    source: "CSE 6730 final presentation; Haochen Yang, Huanzhong Jia, Jiatong Ren, Wenxi Hu, Zhenyu Chen, Zhongyu Zhou.",
  },
  {
    name: "Adversarial Attacks and Training for ResNet-50",
    repo: "https://github.com/zchen868/machine-learning-security-projects",
    summary: "Studied geometric perturbation bounds and PGD attacks on pretrained ResNet-50. Built an adversarial fine-tuning pipeline with 1,000 ImageNet images and a 1:1 mix of clean and adversarial examples.",
    tags: ["PyTorch", "Adversarial ML", "ImageNet"],
    image: "resnet-adversarial-sweep.png",
    caption: "Adversarial-image accuracy across perturbation budgets (20 iterations, batch size 100).",
  },
  {
    name: "Embedding Poisoning Backdoor Attacks on BERT",
    repo: "https://github.com/zchen868/machine-learning-security-projects",
    summary: "Implanted a sentiment-classification backdoor by updating only the trigger embedding with gradient masking and L2 norm preservation. Retained 91.59% clean accuracy, compared with a 93.35% baseline.",
    tags: ["BERT", "SST-2", "Hugging Face"],
    image: "bert-results.png",
    caption: "Target-label prediction on triggered inputs and retained clean accuracy.",
  },
  {
    name: "Vocabulary-Aware Prefix Jailbreaks for Aligned LLMs",
    repo: "https://github.com/zchen868/machine-learning-security-projects",
    summary: "Evaluated 20 response prefixes on 100 harmful-text examples per configuration, combining selected prefixes with GCG-optimized suffixes. Found that prefix perplexity did not reliably predict target-text reproduction.",
    tags: ["LLM Safety", "GCG", "Robustness Evaluation"],
    image: "jailbreak-slide17-0.png",
    caption: "Best target-text reproduction rates across three language models.",
    gallery: [
      { src: "jailbreak-slide11-0.png", caption: "Prefix-only repetition rates for Llama-2." },
      { src: "jailbreak-slide12-0.png", caption: "Llama-2 prefix and optimized-suffix effectiveness across candidate prefixes." },
      { src: "jailbreak-slide14-0.png", caption: "Prefix perplexity versus prefix-suffix repetition rate for Llama-2." },
      { src: "jailbreak-slide15-0.png", caption: "Qwen: prefix effectiveness across the evaluated configurations." },
      { src: "jailbreak-slide16-0.png", caption: "Llama-3: prefix effectiveness across the evaluated configurations." },
    ],
  },
  {
    name: "Textbook MCQ Generation and LLM Evaluation",
    repo: "https://github.com/zchen868/finance-textbook-llm-evaluation",
    summary: "Built a Scrapy and GPT-4o-mini pipeline to generate four-option questions through keypoint distortion. Evaluated 338 questions; accuracy was 53.2% on the 263 questions meeting completeness and task-type criteria.",
    tags: ["NLP", "LLM Evaluation", "Benchmark Design"],
    image: "mcq-feature-branching.png",
    caption: "Feature branching generates a reference answer and misleading alternatives by modifying selected answer features.",
  },
].filter((project) => !["Scene Recognition with CNNs & Transfer Learning", "Local Feature Detection & SIFT-style Matching", "Image Filtering & Multi-scale Hybrid Images"].includes(project.name)) as Project[]

const research = [
  {
    title: "Natural Ventilation & Airborne Particle Dispersion",
    subtitle: "CFD Modeling to Reduce COVID-19 Risk",
    methods: ["Rhino 3D", "Grasshopper", "Butterfly", "OpenFOAM"],
    summary: "Compared airflow and cough-particle trajectories across 54 scenarios varying room dimensions, cough direction, and window configurations.",
    approach: "Varied three room sizes, three cough directions, and six window layouts, then compared additional inlet-velocity settings to examine how geometry and airflow changed particle transport.",
    finding: "Simulated dispersion was broader when outlet openings outnumbered inlet openings. Larger rooms showed weaker ventilation effects on particle motion; higher inlet velocity strengthened those effects.",
    metric: "54 simulation scenarios",
    images: [
      { src: "ventilation-scenarios.png", caption: "Window configurations and simulated cough-particle trajectories." },
      { src: "ventilation-velocity.png", caption: "Higher-inlet-velocity simulations across window layouts." },
    ],
    source: "Ventilation report, pp. 6 and 10",
  },
  {
    title: "Workplace Acoustics & Material Selection",
    subtitle: "Effects of Building Finishings on Noise Levels",
    methods: ["Rhino 3D", "Grasshopper", "Pachyderm"],
    summary: "Modeled nine floor and wall/ceiling material combinations to compare reverberation time in an open-plan workplace with focus and conference rooms.",
    approach: "Built the office geometry from a GTRI reference layout and used literature-derived absorption, scattering, and transparency coefficients. Positioned the sound source and receiver diagonally across the open office, separated by partitions.",
    finding: "Linoleum flooring with plaster finishes produced the lowest average modeled reverberation time, approximately 10% below the wood/brick combination.",
    metric: "9 material combinations",
    images: [
      { src: "acoustics-model.png", caption: "Workplace geometry and simulated acoustic paths." },
      { src: "acoustics-results.png", caption: "Reverberation-time comparison across frequencies and materials." },
      { src: "acoustics-grasshopper.png", caption: "Parametric workflow for acoustic simulation." },
      { src: "acoustics-carpet-brick.png", caption: "Frequency-dependent reverberation with carpet and brick finishes." },
      { src: "acoustics-wood-brick.png", caption: "Frequency-dependent reverberation with wood and brick finishes." },
    ],
    source: "Acoustics final paper, pp. 4 and 8; final presentation, slides 11 and 16. Material-selection findings follow the final paper and CV.",
  },
  {
    title: "Surface Transmission in Shared Meeting Spaces",
    subtitle: "COVID-19 Fomite Spread on a Conference Table",
    methods: ["Python", "Pygame", "Stochastic Simulation", "Data Analysis"],
    summary: "Built an 11-seat conference-table simulation with randomized touch frequencies. Evaluated eight combinations of table material, meeting duration, and meeting frequency across 240 simulation runs.",
    approach: "Randomized the initially infected agent's seat and modeled 25-35 surface contacts per hour. Only the first meeting included an infected agent; later meetings modeled contact with residual contamination on the shared table.",
    finding: "Mean modeled infection counts ranged from 3.53 to 6.73. Wood tables with 30-minute meetings twice per day had the lowest mean in the tested scenarios.",
    metric: "240 simulation runs",
    images: [
      { src: "fomite-model.png", caption: "First-meeting simulation with an infected agent at the shared table." },
      { src: "fomite-workflow.jpg", caption: "Scenario design linking meeting schedules and surface materials to modeled exposure." },
    ],
    source: "Fomite final paper, pp. 5 and 6; final presentation, slides 6 and 11",
  },
]

const experience = [
  {
    role: "AI Evaluation Engineer Intern",
    company: "Powabase.ai",
    logo: "/powabase-logo.png",
    logoShape: "square",
    location: "Remote",
    date: "Mar 2026 - Aug 2026",
    points: [
      "Built an Agentic AI evaluation platform for knowledge-base integration, agent orchestration, benchmark execution, and LLM-as-a-Judge evaluation.",
      "Created knowledge-ingestion pipelines using Powabase APIs to support external knowledge retrieval for AI agents.",
      "Designed multi-agent workflows for retrieval, reasoning, and response generation; automated benchmarking reduced manual evaluation effort by approximately 90%.",
      "Improved agent answer accuracy by 30% through benchmark-driven prompt engineering.",
    ],
  },
  {
    role: "AI Engineer Intern",
    company: "Georgia Tech Infrastructure and Sustainability Department",
    logo: "/georgia-tech-is-logo.png",
    logoShape: "department",
    location: "Atlanta, GA",
    date: "Aug 2025 - Dec 2025",
    points: [
      "Deployed a Microsoft Copilot Studio chatbot for more than 1,000 monthly operational inquiries across 50+ university service processes.",
      "Built Power Automate and SharePoint workflows for structured form submission, centralized request tracking, and automated service routing.",
      "Connected more than 50 university service processes, reducing time spent on repetitive tasks by more than 25%.",
    ],
  },
  {
    role: "Software Developer Intern",
    company: "Amazon Robotics LLC",
    logo: "/amazon-robotics-logo.png",
    logoShape: "amazon",
    location: "Boston, MA",
    date: "Jul 2023 - Dec 2023",
    points: [
      "Developed a fulfillment lane-assignment recommendation system, reducing processing latency by approximately 40%.",
      "Built event-driven pipelines with AWS Lambda, EventBridge, SQS, and DynamoDB to process operational data, synchronize forecasts, and automate recommendations.",
      "Optimized data access through DynamoDB caching and developed Cypress UI regression tests for core application workflows.",
      "Developed CI/CD test integration and reduced regression-testing time by approximately 70%, as reported in my CV. Expanded unit tests across seven files and authored 10 Cypress tests for navigation, search, filters, and core application workflows.",
    ],
  },
  {
    role: "Software Developer Intern",
    company: "Boke Technology",
    logo: "/boke-logo.png",
    logoShape: "square",
    location: "Shanghai, China",
    date: "Jun 2024 - Aug 2024",
    points: [
      "Built React and TypeScript frontend modules for player management, leaderboards, and match results in a poker tournament management platform.",
      "Implemented REST API integrations for tournament creation, player-profile editing, and real-time scoreboards.",
      "Created Recharts dashboards for tournament participation, player rankings, prize distribution, and performance metrics.",
      "Implemented search, filtering, sorting, pagination, and responsive layouts throughout the administrative dashboards.",
    ],
  },
  {
    role: "Product Management Intern",
    company: "MessageGears",
    logo: "/messagegears-logo.png",
    logoShape: "message",
    location: "Atlanta, GA",
    date: "Jan 2023 - May 2023",
    points: [
      "Authored 15+ product requirement documents and user stories in Jira, defining functional and non-functional requirements from business workflows.",
      "Worked with UI/UX designers on dozens of Figma wireframes and interactive prototypes for requirement reviews and engineering delivery.",
      "Coordinated product, design, and engineering work across two to three Agile sprints, tracking release timelines and end-to-end delivery.",
      "Conducted functional testing and user acceptance testing, tracked defects in Jira, and worked with engineers to validate fixes.",
    ],
  },
]

const education = [
  {
    degree: "Master of Science in Computer Science",
    focus: "Machine Learning",
    school: "Georgia Institute of Technology",
    location: "Atlanta, GA",
    date: "Jan 2025 - Dec 2025",
    details: [
      "GPA 4.0",
      "BS/MS Pathway; Selected Coursework: Deep Learning, Natural Language Processing, Machine Learning, Computer Vision",
    ],
  },
  {
    degree: "Bachelor of Science in Computer Science",
    school: "Georgia Institute of Technology",
    location: "Atlanta, GA",
    date: "Aug 2021 - Dec 2024",
    details: [
      "GPA 3.60/4.00",
      "Selected Coursework: Computer Organization & Program, Computer Vision, Design & Analysis of Algorithms",
    ],
  },
  {
    degree: "Studies in Statistics & Computational Modeling and Data Analytics",
    school: "Virginia Polytechnic Institute and State University",
    location: "Blacksburg, VA",
    date: "Sep 2019 - May 2021",
    details: ["Double major coursework; GPA 3.83/4.00"],
  },
]

type ContactStatus = "idle" | "loading" | "success"

function HighlightedContribution({ text }: { text: string }) {
  const pattern = /(approximately \d+%|more than \d+[\d,]*|\d+[\d,]*(?:\.\d+)?%|15\+|10 Cypress tests|seven files|two to three Agile sprints|Agentic AI evaluation platform|multi-agent workflows|knowledge-ingestion pipelines|benchmark-driven prompt engineering|Microsoft Copilot Studio|Power Automate|SharePoint|AWS Lambda|EventBridge|SQS|DynamoDB|Cypress|CI\/CD|React|TypeScript|REST API integrations|Recharts|Figma|Jira|user acceptance testing)/gi
  return <>{text.split(pattern).map((part, index) => index % 2 ? <strong className={/\d|seven|two to three/i.test(part) ? "experience-metric" : "experience-tech"} key={index}>{part}</strong> : part)}</>
}

const floatingPetals = [
  { x: 5, y: 8, size: 0.86, tint: "pink" },
  { x: 23, y: 14, size: 0.7, tint: "mint" },
  { x: 40, y: 11, size: 0.64, tint: "white" },
  { x: 67, y: 8, size: 0.68, tint: "mint" },
  { x: 86, y: 19, size: 0.58, tint: "pink" },
  { x: 12, y: 35, size: 0.72, tint: "white" },
  { x: 34, y: 40, size: 0.82, tint: "mint" },
  { x: 73, y: 37, size: 0.62, tint: "pink" },
  { x: 91, y: 48, size: 0.78, tint: "white" },
  { x: 7, y: 64, size: 0.74, tint: "pink" },
  { x: 27, y: 72, size: 0.7, tint: "white" },
  { x: 55, y: 68, size: 0.82, tint: "mint" },
  { x: 78, y: 76, size: 0.66, tint: "white" },
  { x: 94, y: 83, size: 0.72, tint: "pink" },
  { x: 17, y: 90, size: 0.86, tint: "mint" },
  { x: 63, y: 92, size: 0.62, tint: "white" },
]

function usePortfolioEffects() {
  useEffect(() => {
    const revealItems = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"))
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible")
            observer.unobserve(entry.target)
          }
        })
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.12 },
    )

    revealItems.forEach((item) => observer.observe(item))

    const glowItems = Array.from(document.querySelectorAll<HTMLElement>(".skill-card, .project-card, .timeline-item, .resume-band, .contact-form"))
    const onPointerMove = (event: PointerEvent) => {
      const target = event.currentTarget as HTMLElement
      const rect = target.getBoundingClientRect()
      target.style.setProperty("--pointer-x", `${event.clientX - rect.left}px`)
      target.style.setProperty("--pointer-y", `${event.clientY - rect.top}px`)
    }

    glowItems.forEach((item) => item.addEventListener("pointermove", onPointerMove))

    return () => {
      observer.disconnect()
      glowItems.forEach((item) => item.removeEventListener("pointermove", onPointerMove))
    }
  }, [])
}

function LegacyWaterRefraction() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const layerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    let active = true
    let frame = 0
    let time = 0
    const pointer = { x: 0.5, y: 0.5, strength: 0 }
    const sim = {
      width: 300,
      height: 180,
      current: new Float32Array(300 * 180),
      previous: new Float32Array(300 * 180),
    }
    const ripples: Array<{ x: number; y: number; age: number; life: number; radius: number; strength: number }> = []
    const sparkles: Array<{ x: number; y: number; size: number; phase: number; speed: number }> = []
    const petals: Array<{
      x: number
      y: number
      size: number
      angle: number
      spin: number
      vx: number
      vy: number
      alpha: number
      phase: number
      tint: string
    }> = []
    const context = canvas.getContext("2d", { alpha: true })
    const image = new Image()
    image.src = "/spring-water-ripples.png?v=5"

    if (!context) return

    const resize = () => {
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2)
      const width = window.innerWidth
      const height = window.innerHeight
      canvas.width = Math.round(width * pixelRatio)
      canvas.height = Math.round(height * pixelRatio)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
      context.imageSmoothingEnabled = true
      context.imageSmoothingQuality = "high"
      resizeSim(width, height)
      if (petals.length === 0) seedPetals(width, height)
      if (sparkles.length === 0) seedSparkles(width, height)
    }

    const resizeSim = (width: number, height: number) => {
      const nextHeight = Math.max(130, Math.min(360, Math.round(sim.width * height / width)))
      if (nextHeight === sim.height) return
      sim.height = nextHeight
      sim.current = new Float32Array(sim.width * sim.height)
      sim.previous = new Float32Array(sim.width * sim.height)
    }

    const dropWater = (x: number, y: number, radius: number, strength: number) => {
      const gridX = (x / window.innerWidth) * sim.width
      const gridY = (y / window.innerHeight) * sim.height
      const radiusSquared = radius * radius
      const x0 = Math.max(1, Math.floor(gridX - radius))
      const x1 = Math.min(sim.width - 2, Math.ceil(gridX + radius))
      const y0 = Math.max(1, Math.floor(gridY - radius))
      const y1 = Math.min(sim.height - 2, Math.ceil(gridY + radius))

      for (let gy = y0; gy <= y1; gy += 1) {
        for (let gx = x0; gx <= x1; gx += 1) {
          const dx = gx - gridX
          const dy = gy - gridY
          const distanceSquared = dx * dx + dy * dy
          if (distanceSquared < radiusSquared) {
            const falloff = Math.cos((Math.sqrt(distanceSquared) / radius) * Math.PI * 0.5)
            sim.current[gy * sim.width + gx] += strength * falloff * falloff
          }
        }
      }
    }

    const stepWater = () => {
      const damping = 0.979
      const { width, height, current, previous } = sim
      for (let y = 1; y < height - 1; y += 1) {
        const row = y * width
        for (let x = 1; x < width - 1; x += 1) {
          const index = row + x
          const value = (current[index - 1] + current[index + 1] + current[index - width] + current[index + width]) * 0.5 - previous[index]
          previous[index] = value * damping
        }
      }
      const next = sim.current
      sim.current = sim.previous
      sim.previous = next
    }

    const waterGradientAt = (normalizedX: number, normalizedY: number) => {
      const x = Math.max(1, Math.min(sim.width - 2, Math.floor(normalizedX * sim.width)))
      const y = Math.max(1, Math.min(sim.height - 2, Math.floor(normalizedY * sim.height)))
      const index = y * sim.width + x
      return {
        dx: sim.current[index + 1] - sim.current[index - 1],
        dy: sim.current[index + sim.width] - sim.current[index - sim.width],
        h: sim.current[index],
      }
    }

    const seedPetals = (width: number, height: number) => {
      const tints = ["rgba(255, 196, 228,", "rgba(255, 255, 255,", "rgba(201, 246, 239,", "rgba(231, 214, 255,"]
      const count = Math.max(16, Math.min(28, Math.round(width / 58)))
      for (let i = 0; i < count; i += 1) {
        petals.push({
          x: Math.random() * width,
          y: Math.random() * height,
          size: 20 + Math.random() * 44,
          angle: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.012,
          vx: 0.12 + Math.random() * 0.28,
          vy: -0.05 + Math.random() * 0.12,
          alpha: 0.38 + Math.random() * 0.42,
          phase: Math.random() * Math.PI * 2,
          tint: tints[i % tints.length],
        })
      }
    }

    const seedSparkles = (width: number, height: number) => {
      const count = Math.max(22, Math.min(54, Math.round(width / 32)))
      for (let i = 0; i < count; i += 1) {
        sparkles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          size: 1.4 + Math.random() * 3.8,
          phase: Math.random() * Math.PI * 2,
          speed: 0.7 + Math.random() * 1.6,
        })
      }
    }

    let prevX = 0
    let prevY = 0
    let lastRippleX = -1000
    let lastRippleY = -1000
    let lastRippleTime = 0
    let lastExternalRippleX = -1000
    let lastExternalRippleY = -1000
    let lastExternalRippleTime = 0
    let ambientDropTime = 0.8
    const onPointerMove = (event: MouseEvent | PointerEvent) => {
      canvas.dataset.moveCount = String(Number(canvas.dataset.moveCount || "0") + 1)
      const speed = Math.hypot(event.clientX - prevX, event.clientY - prevY)
      pointer.x = event.clientX / window.innerWidth
      pointer.y = event.clientY / window.innerHeight
      pointer.strength = Math.min(pointer.strength + speed * 0.001, 0.5)

      const now = performance.now()
      const distanceFromLastRipple = Math.hypot(event.clientX - lastRippleX, event.clientY - lastRippleY)
      if (speed > 1.15 && distanceFromLastRipple > 18 && now - lastRippleTime > 62) {
        const strength = Math.min(0.34, 0.13 + speed * 0.0024)
        addRipple(event.clientX, event.clientY, strength, false)
        dropWater(event.clientX, event.clientY, 2.8, strength * 0.92)
        lastRippleX = event.clientX
        lastRippleY = event.clientY
        lastRippleTime = now
      }

      prevX = event.clientX
      prevY = event.clientY
    }

    const addRipple = (x: number, y: number, strength = 0.35, showDomRipple = true) => {
      ripples.push({ x, y, age: 0, life: 3.2, radius: 8, strength })
      window.__portfolioWaterDebug = { initialized: true, rippleCount: ripples.length }
      if (showDomRipple) {
        const rippleNode = document.createElement("span")
        rippleNode.className = "water-ripple"
        rippleNode.style.left = `${x}px`
        rippleNode.style.top = `${y}px`
        layerRef.current?.appendChild(rippleNode)
        window.setTimeout(() => rippleNode.remove(), 2200)
      }
      pointer.x = x / window.innerWidth
      pointer.y = y / window.innerHeight
      pointer.strength = Math.max(pointer.strength, strength)
      dropWater(x, y, 5.2, strength * 1.45)
      if (ripples.length > 34) ripples.shift()
    }

    window.__portfolioWaterTouch = (x: number, y: number, strength = 0.32, showDomRipple = false) => {
      const now = performance.now()
      const distance = Math.hypot(x - lastExternalRippleX, y - lastExternalRippleY)
      if (!showDomRipple && distance < 34 && now - lastExternalRippleTime < 110) return
      lastExternalRippleX = x
      lastExternalRippleY = y
      lastExternalRippleTime = now
      addRipple(x, y, strength, showDomRipple)
    }

    const onPointerDown = (event: PointerEvent) => {
      addRipple(event.clientX, event.clientY, 0.48)
    }

    const drawPastelBase = (width: number, height: number) => {
      const base = context.createLinearGradient(0, 0, width, height)
      base.addColorStop(0, "rgba(248, 252, 255, 0.1)")
      base.addColorStop(0.28, "rgba(223, 247, 251, 0.08)")
      base.addColorStop(0.52, "rgba(246, 232, 247, 0.08)")
      base.addColorStop(0.78, "rgba(215, 245, 242, 0.08)")
      base.addColorStop(1, "rgba(255, 248, 240, 0.12)")
      context.fillStyle = base
      context.fillRect(0, 0, width, height)

      const blooms = [
        [width * 0.2, height * 0.18, width * 0.52, "rgba(125, 225, 240, 0.16)"],
        [width * 0.74, height * 0.22, width * 0.46, "rgba(246, 176, 219, 0.14)"],
        [width * 0.42, height * 0.72, width * 0.62, "rgba(255, 244, 182, 0.12)"],
        [width * 0.86, height * 0.78, width * 0.44, "rgba(174, 213, 255, 0.14)"],
      ]

      blooms.forEach(([x, y, radius, color]) => {
        const glow = context.createRadialGradient(Number(x), Number(y), 0, Number(x), Number(y), Number(radius))
        glow.addColorStop(0, String(color))
        glow.addColorStop(1, "rgba(255, 255, 255, 0)")
        context.fillStyle = glow
        context.fillRect(0, 0, width, height)
      })
    }

    const getCoverSource = (canvasWidth: number, canvasHeight: number) => {
      const imageRatio = image.width / image.height
      const canvasRatio = canvasWidth / canvasHeight
      const sourceWidth = imageRatio > canvasRatio ? image.height * canvasRatio : image.width
      const sourceHeight = imageRatio > canvasRatio ? image.height : image.width / canvasRatio
      return {
        sourceWidth,
        sourceHeight,
        sourceX: (image.width - sourceWidth) / 2,
        sourceY: (image.height - sourceHeight) / 2,
      }
    }

    const drawCoverImage = (offset: number, y: number, height: number, alpha: number) => {
      const canvasWidth = window.innerWidth
      const canvasHeight = window.innerHeight
      const { sourceX, sourceY, sourceWidth, sourceHeight } = getCoverSource(canvasWidth, canvasHeight)
      const stripSourceY = sourceY + (y / canvasHeight) * sourceHeight
      const sourceStripHeight = (height / canvasHeight) * sourceHeight

      context.globalAlpha = alpha
      context.drawImage(
        image,
        sourceX,
        stripSourceY,
        sourceWidth,
        sourceStripHeight,
        offset,
        y,
        canvasWidth,
        height + 1,
      )
      context.globalAlpha = 1
    }

    const drawCrispBackground = (width: number, height: number) => {
      if (!image.complete || image.naturalWidth === 0) return
      const { sourceX, sourceY, sourceWidth, sourceHeight } = getCoverSource(width, height)
      context.globalAlpha = 1
      context.drawImage(image, sourceX, sourceY, sourceWidth, sourceHeight, 0, 0, width, height)
    }

    const drawRippleRefraction = (width: number, height: number) => {
      if (!image.complete || image.naturalWidth === 0) return
      const { sourceX, sourceY, sourceWidth, sourceHeight } = getCoverSource(width, height)
      const cellWidth = width / sim.width
      const cellHeight = height / sim.height
      const sampleStep = 1

      context.save()
      for (let gy = 1; gy < sim.height - 1; gy += sampleStep) {
        for (let gx = 1; gx < sim.width - 1; gx += sampleStep) {
          const index = gy * sim.width + gx
          const gradX = sim.current[index + 1] - sim.current[index - 1]
          const gradY = sim.current[index + sim.width] - sim.current[index - sim.width]
          const heightValue = sim.current[index]
          const energy = Math.min(1, Math.abs(gradX) + Math.abs(gradY) + Math.abs(heightValue) * 0.2)
          if (energy < 0.014) continue

          const dx = gradX * 58
          const dy = gradY * 58
          const destX = gx * cellWidth
          const destY = gy * cellHeight
          const destW = cellWidth * sampleStep + 2
          const destH = cellHeight * sampleStep + 2
          const sx = sourceX + ((destX - dx * 0.42) / width) * sourceWidth
          const sy = sourceY + ((destY - dy * 0.42) / height) * sourceHeight
          const sw = (destW / width) * sourceWidth
          const sh = (destH / height) * sourceHeight

          context.globalAlpha = Math.min(0.34, energy * 0.58)
          context.drawImage(image, sx, sy, sw, sh, destX + dx - 1, destY + dy - 1, destW, destH)
        }
      }
      context.restore()
      context.globalAlpha = 1
    }

    const drawWaterLighting = (width: number, height: number) => {
      const cellWidth = width / sim.width
      const cellHeight = height / sim.height
      const sampleStep = width > 900 ? 2 : 1

      context.save()
      for (let gy = 1; gy < sim.height - 1; gy += sampleStep) {
        for (let gx = 1; gx < sim.width - 1; gx += sampleStep) {
          const index = gy * sim.width + gx
          const gradX = sim.current[index + 1] - sim.current[index - 1]
          const gradY = sim.current[index + sim.width] - sim.current[index - sim.width]
          const crest = gradX * 0.72 + gradY * 0.48 + sim.current[index] * 0.04
          const energy = Math.min(1, Math.abs(gradX) + Math.abs(gradY) + Math.abs(sim.current[index]) * 0.18)
          if (energy < 0.018) continue

          const destX = gx * cellWidth
          const destY = gy * cellHeight
          const destW = cellWidth * sampleStep + 1
          const destH = cellHeight * sampleStep + 1

          if (crest > 0) {
            context.globalCompositeOperation = "screen"
            context.fillStyle = `rgba(255, 255, 248, ${Math.min(0.18, crest * 0.85)})`
          } else {
            context.globalCompositeOperation = "multiply"
            context.fillStyle = `rgba(87, 151, 176, ${Math.min(0.08, -crest * 0.32)})`
          }
          context.fillRect(destX, destY, destW, destH)

          const spec = Math.max(0, crest - 0.05) * energy
          if (spec > 0.002) {
            context.globalCompositeOperation = "screen"
            context.fillStyle = `rgba(255, 255, 255, ${Math.min(0.16, spec * 2.6)})`
            context.fillRect(destX, destY, destW, destH)
          }
        }
      }
      context.restore()
      context.globalAlpha = 1
      context.globalCompositeOperation = "source-over"
    }

    const drawRipples = (width: number, height: number) => {
      context.save()
      context.globalCompositeOperation = "screen"

      ripples.forEach((ripple) => {
        const progress = ripple.age / ripple.life
        const opacity = Math.max(0, 1 - progress)
        const radius = ripple.radius

        for (let i = 0; i < 2; i += 1) {
          context.beginPath()
          context.arc(ripple.x, ripple.y, radius + i * 26, 0, Math.PI * 2)
          context.strokeStyle = `rgba(255, 255, 255, ${0.16 * opacity * ripple.strength})`
          context.lineWidth = 1.2 - i * 0.25
          context.shadowColor = "rgba(156, 232, 244, 0.22)"
          context.shadowBlur = 8
          context.stroke()
        }

        const highlight = context.createRadialGradient(ripple.x, ripple.y, radius * 0.1, ripple.x, ripple.y, radius * 1.08)
        highlight.addColorStop(0, `rgba(255, 255, 255, ${0.025 * opacity * ripple.strength})`)
        highlight.addColorStop(0.68, `rgba(133, 228, 244, ${0.035 * opacity * ripple.strength})`)
        highlight.addColorStop(1, "rgba(255, 255, 255, 0)")
        context.fillStyle = highlight
        context.beginPath()
        context.arc(ripple.x, ripple.y, radius * 1.08, 0, Math.PI * 2)
        context.fill()
      })

      context.restore()

      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        ripples[i].age += 0.016
        ripples[i].radius += Math.max(width, height) * 0.0027
        if (ripples[i].age >= ripples[i].life) ripples.splice(i, 1)
      }
    }

    const drawPetal = (petal: (typeof petals)[number]) => {
      const size = petal.size
      context.save()
      context.translate(petal.x, petal.y)
      context.rotate(petal.angle)
      context.scale(1, 0.56)

      const gradient = context.createRadialGradient(-size * 0.18, -size * 0.12, 0, 0, 0, size)
      gradient.addColorStop(0, `${petal.tint}${Math.min(petal.alpha + 0.18, 0.78)})`)
      gradient.addColorStop(0.72, `${petal.tint}${petal.alpha})`)
      gradient.addColorStop(1, "rgba(255, 255, 255, 0)")

      context.fillStyle = gradient
      context.strokeStyle = "rgba(255, 255, 255, 0.36)"
      context.lineWidth = 0.8
      context.shadowColor = "rgba(255, 255, 255, 0.42)"
      context.shadowBlur = 8

      context.beginPath()
      context.moveTo(0, -size * 0.58)
      context.bezierCurveTo(size * 0.68, -size * 0.38, size * 0.72, size * 0.32, 0, size * 0.58)
      context.bezierCurveTo(-size * 0.72, size * 0.32, -size * 0.68, -size * 0.38, 0, -size * 0.58)
      context.fill()
      context.stroke()

      context.globalAlpha = petal.alpha * 0.45
      context.beginPath()
      context.moveTo(0, -size * 0.38)
      context.quadraticCurveTo(size * 0.1, 0, 0, size * 0.38)
      context.strokeStyle = "rgba(255, 255, 255, 0.62)"
      context.stroke()
      context.restore()
    }

    const drawPetals = (width: number, height: number) => {
      context.save()
      context.globalCompositeOperation = "source-over"

      petals.forEach((petal) => {
        petal.x += petal.vx + Math.sin(time * 0.9 + petal.phase) * 0.15
        petal.y += petal.vy + Math.cos(time * 1.1 + petal.phase) * 0.1
        petal.angle += petal.spin + Math.sin(time * 0.7 + petal.phase) * 0.0018

        ripples.forEach((ripple) => {
          const progress = ripple.age / ripple.life
          const dx = petal.x - ripple.x
          const dy = petal.y - ripple.y
          const distance = Math.hypot(dx, dy) || 1
          const ringInfluence = Math.exp(-((distance - ripple.radius) ** 2) / 3600) * (1 - progress) * ripple.strength
          petal.x += (dx / distance) * ringInfluence * 0.8
          petal.y += (dy / distance) * ringInfluence * 0.45
          petal.angle += ringInfluence * 0.01
        })

        const water = waterGradientAt(petal.x / width, petal.y / height)
        petal.x += water.dx * 1.3
        petal.y += water.dy * 1.1
        petal.angle += water.dx * 0.01

        const margin = petal.size * 2
        if (petal.x > width + margin) petal.x = -margin
        if (petal.x < -margin) petal.x = width + margin
        if (petal.y > height + margin) petal.y = -margin
        if (petal.y < -margin) petal.y = height + margin

        drawPetal(petal)
      })

      context.restore()
    }

    const drawSparkles = () => {
      context.save()
      context.globalCompositeOperation = "screen"
      sparkles.forEach((sparkle) => {
        const twinkle = (Math.sin(time * sparkle.speed + sparkle.phase) + 1) / 2
        const alpha = 0.04 + twinkle * 0.18
        const size = sparkle.size * (0.65 + twinkle * 0.55)

        context.strokeStyle = `rgba(255, 255, 255, ${alpha})`
        context.lineWidth = 0.8
        context.shadowColor = "rgba(255, 255, 255, 0.8)"
        context.shadowBlur = 4 + twinkle * 5

        context.beginPath()
        context.moveTo(sparkle.x - size * 2.4, sparkle.y)
        context.lineTo(sparkle.x + size * 2.4, sparkle.y)
        context.moveTo(sparkle.x, sparkle.y - size * 2.4)
        context.lineTo(sparkle.x, sparkle.y + size * 2.4)
        context.stroke()

        context.beginPath()
        context.arc(sparkle.x, sparkle.y, size * 0.62, 0, Math.PI * 2)
        context.fillStyle = `rgba(255, 255, 255, ${alpha * 0.45})`
        context.fill()
      })
      context.restore()
    }

    const rippleOffsetForStrip = (y: number) => {
      let shift = 0
      ripples.forEach((ripple) => {
        const progress = ripple.age / ripple.life
        const ring = ripple.radius
        const distance = Math.abs(y - ripple.y)
        const wave = Math.exp(-((distance - ring) ** 2) / 2400)
        const direction = y < ripple.y ? -1 : 1
          shift += direction * wave * (1 - progress) * ripple.strength * 9
      })
      return shift
    }

    const render = () => {
      if (!active) return
      time += 0.016
      window.__portfolioWaterDebug = { initialized: true, rippleCount: ripples.length }
      canvas.dataset.rippleCount = String(ripples.length)
      const width = window.innerWidth
      const height = window.innerHeight
      ambientDropTime -= 0.016
      if (ambientDropTime <= 0) {
        ambientDropTime = 0.75 + Math.random() * 1.7
        dropWater(Math.random() * width, Math.random() * height, 2.1, 0.075)
      }
      stepWater()

      context.clearRect(0, 0, width, height)
      drawCrispBackground(width, height)
      drawRippleRefraction(width, height)

      const sheen = context.createLinearGradient(0, 0, width, height)
      sheen.addColorStop(0, "rgba(255, 255, 255, 0.01)")
      sheen.addColorStop(0.3, "rgba(139, 231, 244, 0.012)")
      sheen.addColorStop(0.62, "rgba(247, 181, 224, 0.012)")
      sheen.addColorStop(1, "rgba(255, 255, 255, 0.014)")
      context.fillStyle = sheen
      context.fillRect(0, 0, width, height)

      drawSparkles()
      drawRipples(width, height)
      drawPetals(width, height)
      pointer.strength *= 0.94
      document.getElementById("ca-red")?.setAttribute("dx", String(-1.2 - pointer.strength * 4))
      document.getElementById("ca-blue")?.setAttribute("dx", String(1.2 + pointer.strength * 4))
      frame = requestAnimationFrame(render)
    }

    image.onload = render
    resize()
    if (image.complete) render()
    window.__portfolioWaterApp = { dispose: () => { active = false } }
    window.__portfolioWaterDebug = { initialized: true, rippleCount: ripples.length }
    window.addEventListener("mousemove", onPointerMove)
    window.addEventListener("pointermove", onPointerMove)
    document.addEventListener("mousemove", onPointerMove)
    document.addEventListener("pointermove", onPointerMove)
    canvas.addEventListener("mousemove", onPointerMove)
    canvas.addEventListener("pointermove", onPointerMove)
    window.addEventListener("pointerdown", onPointerDown)
    window.addEventListener("resize", resize)

    return () => {
      active = false
      window.__portfolioWaterApp?.dispose?.()
      window.__portfolioWaterApp = undefined
      window.__portfolioWaterTouch = undefined
      window.removeEventListener("mousemove", onPointerMove)
      window.removeEventListener("pointermove", onPointerMove)
      document.removeEventListener("mousemove", onPointerMove)
      document.removeEventListener("pointermove", onPointerMove)
      canvas.removeEventListener("mousemove", onPointerMove)
      canvas.removeEventListener("pointermove", onPointerMove)
      window.removeEventListener("pointerdown", onPointerDown)
      window.removeEventListener("resize", resize)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div className="water-stage" aria-hidden="true">
      <svg className="filter-defs">
        <defs>
          <filter id="chromatic-water" x="-4%" y="-4%" width="108%" height="108%">
            <feColorMatrix in="SourceGraphic" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="red" />
            <feOffset id="ca-red" dx="-1.4" dy="0" in="red" result="red-out" />
            <feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="green" />
            <feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="blue" />
            <feOffset id="ca-blue" dx="1.4" dy="0" in="blue" result="blue-out" />
            <feBlend in="red-out" in2="green" mode="screen" result="rg" />
            <feBlend in="rg" in2="blue-out" mode="screen" />
          </filter>
        </defs>
      </svg>
      <canvas ref={canvasRef} id="water-refraction-canvas" />
      <div ref={layerRef} className="ripple-layer" />
      <div className="water-vignette" />
    </div>
  )
}

function WaterRefraction() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const petalRefs = useRef<Array<HTMLSpanElement | null>>([])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const imagePath = "/pastel-reference-water-soft-highlights.jpg?v=1"
    let animationFrame = 0
    let lastFrameTime = performance.now()
    const ripples: Array<{ x: number; y: number; age: number; life: number; strength: number }> = []
    const petalState = floatingPetals.map((petal, index) => ({
      x: petal.x / 100,
      y: petal.y / 100,
      vx: 0,
      vy: 0,
      rotation: -18 + (index % 7) * 7,
      spin: (index % 2 === 0 ? 1 : -1) * (0.018 + index * 0.001),
      phase: index * 0.73,
    }))
    let lastTouchX = -1000
    let lastTouchY = -1000
    let lastTouchTime = 0
    window.__portfolioWaterTouch = (x: number, y: number, strength = 0.28) => {
      const target = canvasRef.current
      if (!target) return
      const now = performance.now()
      const distance = Math.hypot(x - lastTouchX, y - lastTouchY)
      if (strength < 0.36 && distance < 26 && now - lastTouchTime < 80) return
      lastTouchX = x
      lastTouchY = y
      lastTouchTime = now
      ripples.push({ x, y, age: 0, life: strength > 0.36 ? 1.8 : 1.25, strength })
      if (ripples.length > 18) ripples.shift()
      const event = new PointerEvent("pointermove", {
        bubbles: true,
        cancelable: true,
        clientX: x,
        clientY: y,
        pointerId: 1,
        pointerType: "mouse",
        pressure: Math.min(1, Math.max(0.12, strength)),
      })
      target.dispatchEvent(event)
      window.dispatchEvent(new MouseEvent("mousemove", { bubbles: true, clientX: x, clientY: y }))
    }

    const script = document.createElement("script")
    script.type = "module"
    script.textContent = `
      import LiquidBackground from 'https://cdn.jsdelivr.net/npm/threejs-components@0.0.30/build/backgrounds/liquid1.min.js';
      const canvas = document.getElementById('liquid-refraction-canvas');
      if (canvas) {
        const app = LiquidBackground(canvas);
        app.loadImage('${imagePath}');
        app.liquidPlane.material.metalness = 0.0;
        app.liquidPlane.material.roughness = 1.0;
        app.liquidPlane.uniforms.displacementScale.value = 0.82;
        app.setRain(false);
        window.__portfolioLiquidApp = app;
      }
    `
    document.body.appendChild(script)

    const animatePetals = (now: number) => {
      const width = window.innerWidth || 1
      const height = window.innerHeight || 1
      const dt = Math.min(0.04, (now - lastFrameTime) / 1000 || 0.016)
      lastFrameTime = now

      petalState.forEach((petal, index) => {
        const px = petal.x * width
        const py = petal.y * height

        ripples.forEach((ripple) => {
          const progress = ripple.age / ripple.life
          const ringRadius = progress * Math.max(width, height) * 0.34
          const dx = px - ripple.x
          const dy = py - ripple.y
          const distance = Math.hypot(dx, dy) || 1
          const ringForce = Math.exp(-((distance - ringRadius) ** 2) / 7200)
          const push = ringForce * (1 - progress) * ripple.strength * 0.0065
          petal.vx += (dx / distance) * push
          petal.vy += (dy / distance) * push * 0.68
          petal.rotation += push * 210 * (index % 2 === 0 ? 1 : -1)
        })

        petal.vx += Math.sin(now * 0.00022 + petal.phase) * 0.000012
        petal.vy += Math.cos(now * 0.00018 + petal.phase * 1.7) * 0.00001

        const edgePadding = 0.045
        if (petal.x < edgePadding) petal.vx += (edgePadding - petal.x) * 0.0009
        if (petal.x > 1 - edgePadding) petal.vx -= (petal.x - (1 - edgePadding)) * 0.0009
        if (petal.y < edgePadding) petal.vy += (edgePadding - petal.y) * 0.0009
        if (petal.y > 1 - edgePadding) petal.vy -= (petal.y - (1 - edgePadding)) * 0.0009

        petal.vx *= 0.952
        petal.vy *= 0.952
        petal.x += petal.vx * dt * 60
        petal.y += petal.vy * dt * 60
        petal.rotation += petal.spin * dt * 60 + Math.sin(now * 0.001 + petal.phase) * 0.01

        const node = petalRefs.current[index]
        if (node) {
          const bob = Math.sin(now * 0.0011 + petal.phase) * 4
          node.style.left = `${petal.x * 100}%`
          node.style.top = `${petal.y * 100}%`
          node.style.transform = `translate3d(-50%, calc(-50% + ${bob}px), 0) rotate(${petal.rotation}deg) scale(${floatingPetals[index].size})`
        }
      })

      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        ripples[i].age += dt
        if (ripples[i].age >= ripples[i].life) ripples.splice(i, 1)
      }

      animationFrame = requestAnimationFrame(animatePetals)
    }
    animationFrame = requestAnimationFrame(animatePetals)

    return () => {
      window.__portfolioWaterTouch = undefined
      if (window.__portfolioLiquidApp?.dispose) window.__portfolioLiquidApp.dispose()
      window.__portfolioLiquidApp = undefined
      script.parentNode?.removeChild(script)
      cancelAnimationFrame(animationFrame)
    }
  }, [])

  return (
    <div className="water-stage water-stage--webgl" aria-hidden="true">
      <canvas ref={canvasRef} id="liquid-refraction-canvas" />
      <div className="floating-petal-layer">
        {Array.from({ length: 16 }, (_, index) => (
          <span
            // eslint-disable-next-line react/no-array-index-key
            key={index}
            ref={(node) => {
              petalRefs.current[index] = node
            }}
            className={`floating-petal floating-petal--${floatingPetals[index].tint}`}
            style={{
              "--i": index,
              "--petal-rotate": `${-18 + (index % 7) * 7}deg`,
              "--petal-scale": floatingPetals[index].size,
            } as CSSProperties & Record<"--i" | "--petal-rotate" | "--petal-scale", number | string>}
          >
            <svg className="floating-petal-svg" viewBox="0 0 64 92" aria-hidden="true">
              <path
                className="floating-petal-shadow"
                d="M31 7 C14 21 9 48 17 68 C24 86 43 92 53 73 C62 54 55 24 31 7 Z"
              />
              <path
                className="floating-petal-shape"
                d="M30 6 C13 20 9 47 16 67 C23 86 43 91 53 73 C62 54 55 24 30 6 Z"
              />
              <path
                className="floating-petal-vein"
                d="M31 16 C34 32 38 50 45 75"
              />
            </svg>
          </span>
        ))}
      </div>
      <div className="water-vignette" />
    </div>
  )
}

export default function Home() {
  usePortfolioEffects()
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" })
  const [contactStatus, setContactStatus] = useState<ContactStatus>("idle")

  const handleWaterMove = (event: ReactPointerEvent<HTMLElement>) => {
    window.__portfolioWaterTouch?.(event.clientX, event.clientY, 0.22, false)
  }

  const handleWaterPress = (event: ReactPointerEvent<HTMLElement>) => {
    window.__portfolioWaterTouch?.(event.clientX, event.clientY, 0.42, true)
  }

  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setContactStatus("loading")

    const sender = contactForm.name.trim() || "Portfolio visitor"
    const email = contactForm.email.trim()
    const message = contactForm.message.trim()
    const subject = encodeURIComponent(`Portfolio message from ${sender}`)
    const body = encodeURIComponent(
      [`Name: ${sender}`, `Email: ${email}`, "", message].join("\n"),
    )

    window.location.href = `mailto:bella2026chen@gmail.com?subject=${subject}&body=${body}`
    setContactStatus("success")
    setContactForm({ name: "", email: "", message: "" })
  }

  return (
    <main className="academic-home" onPointerMoveCapture={handleWaterMove} onPointerDownCapture={handleWaterPress}>
      <WaterRefraction />

      <nav className="nav-shell" aria-label="Primary navigation">
        <a className="brand" href="#top">Home</a>
        <div className="nav-links">
          {navItems.map(([label, href]) => (
            <a key={label} href={href}>{label}</a>
          ))}
        </div>
      </nav>

      <div id="top" className="academic-layout">
        <aside className="academic-profile" aria-label="Personal profile">
          <div className="profile-orb">
            <img src="/zhenyu-portrait.jpg" alt="Portrait of Zhenyu Chen" />
          </div>
          <h1>Zhenyu Chen</h1>
          <p className="profile-name">Bella Chen</p>
          <p className="profile-affiliation">M.S. Computer Science<br />Georgia Institute of Technology</p>
          <a className="profile-email" href="mailto:bella2026chen@gmail.com">bella2026chen@gmail.com</a>
          <div className="profile-links">
            <a href="https://github.com/zchen868">GitHub</a>
            <a href="https://www.linkedin.com/in/zhenyu-chen-53955823b/">LinkedIn</a>
            <a href="/Zhenyu_Chen_CV_2026-11-30.pdf">CV</a>
          </div>
          <div className="profile-interests">
            <h2>Research Interests</h2>
            <ul><li>Machine Learning</li><li>Trustworthy AI</li><li>LLMs and AI Agents</li><li>Computational Modeling</li><li>AI for Science and Engineering</li></ul>
          </div>
        </aside>
        <div className="academic-content">

      <section id="about" className="section-pad split-section">
        <div className="body-copy" data-reveal>
          <p>
            Hello! I am <strong>Zhenyu (Bella) Chen</strong>. I received my <strong>M.S. in Computer Science, specializing in Machine Learning</strong>, and B.S. in Computer Science from <a className="intro-highlight" href="#education">Georgia Tech</a>. My research interests span <strong className="intro-highlight">Machine Learning, Computational Modeling, and AI for Science and Engineering</strong>, with a focus on <strong className="intro-pink">Trustworthy AI, LLMs and AI Agents</strong>.
          </p>
          <p className="science-statement">I care about <strong className="intro-pink">AI4Science</strong>, where coding meets a good cause.</p>
          <p>As an undergraduate researcher in Georgia Tech's <strong>Vertically Integrated Projects</strong> program, I studied <strong>indoor airflow, workplace acoustics, and surface transmission</strong> under the supervision of <strong className="intro-highlight">Dr. Paula Gómez</strong> at the Georgia Tech Research Institute. My work combines simulation, programming, and data analysis to investigate indoor environmental health and comfort.</p>
          <p>I also explore <strong className="intro-pink">adversarial robustness and language-model evaluation</strong>, and bring industry experience building agentic AI platforms, enterprise assistants, and cloud systems.</p>
          <a className="academic-cv-link" href="/Zhenyu_Chen_CV_2026-11-30.pdf">Download my CV</a>
          <div className="collaboration-note">I am open to <strong>research collaborations</strong> and conversations about <strong>computational modeling and trustworthy AI</strong>. Please feel free to <a href="mailto:bella2026chen@gmail.com">get in touch</a><span aria-hidden="true"> : )</span></div>
        </div>
      </section>

      <div className="section-divider" />

      <section id="education" className="section-pad education-section">
        <h2 data-reveal>Education</h2>
        <div className="timeline">
          {education.map((item) => (
            <article className="timeline-item education-item" key={`${item.school}-${item.degree}`} data-reveal>
              <div className="timeline-meta"><span>{item.date}</span><span>{item.location}</span></div>
              <div className="education-school">
                <img className="school-logo" src={item.school === "Georgia Institute of Technology" ? "/georgia-tech-logo.png" : "/virginia-tech-logo.png"} alt={item.school === "Georgia Institute of Technology" ? "Georgia Tech logo" : "Virginia Tech logo"} width="64" height="44" />
                <h3>{item.school}</h3>
              </div>
              <p className="company">{item.degree}{"focus" in item && item.focus ? `, ${item.focus}` : ""}</p>
              <ul>{item.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>

      <section id="research" className="section-pad research-section">
        <div className="research-intro" data-reveal>
          <h2>Research Experience</h2>
          <p>Undergraduate Researcher · Georgia Tech Vertically Integrated Projects<br />Jan 2022 - May 2024 · Three semesters · Advisor: Dr. Paula Gómez, GTRI</p>
        </div>
        <div className="research-list">
          {research.map((item) => (
            <article className="research-study" key={item.title} data-reveal>
              <div className="research-study-copy">
              <div className="research-study-heading">
                <div className="research-label-row"><span className="research-type">Research Project</span><span>{item.metric}</span></div>
                <h3>{item.subtitle}</h3>
              </div>
              <div className="tag-list research-tags">{item.methods.map((method) => <span key={method}>{method}</span>)}</div>
              <div className="research-description">
                <h4>Short Summary</h4>
                <p>{item.summary}</p>
                <p><strong>Model &amp; Method:</strong> {item.approach}</p>
                <p><strong>Key Findings:</strong> {item.finding}</p>
              </div>
              <div className="research-evidence">
                {item.images.map((image) => (
                  <figure key={image.src}>
                    <a href={`/research/${image.src}`} target="_blank" rel="noreferrer"><img src={`/research/${image.src}`} alt={image.caption} width="1000" height="650" loading="lazy" /></a>
                    <figcaption>{image.caption}</figcaption>
                  </figure>
                ))}
              </div>
              </div>
            </article>
          ))}
        </div>
        <p className="research-note">Results describe the simulated scenarios and modeling assumptions, rather than measured real-world health outcomes.</p>
      </section>

      <section id="experience" className="section-pad experience-section">
        <h2 data-reveal>Experience</h2>
        <div className="timeline">
          {experience.map((item) => (
            <article className="timeline-item" key={`${item.company}-${item.role}`} data-reveal>
              <div className="timeline-meta"><span>{item.date}</span><span>{item.location}</span></div>
              <div className="experience-company">
                <div className="company-logo-frame"><img className={`company-logo ${item.logoShape}`} src={item.logo} alt={`${item.company} logo`} width="112" height="64" /></div>
                <div className="experience-company-copy">
                  <h3>{item.company}</h3>
                  <p className="company">{item.role}</p>
                  <ul className="experience-contributions">{item.points.map((point) => <li key={point}><HighlightedContribution text={point} /></li>)}</ul>
                  {item.company === "Amazon Robotics LLC" && (
                    <figure className="amazon-outcomes">
                      <figcaption>UI testing outcomes</figcaption>
                      <div className="outcome-stats">
                        <div><strong>84.78%</strong><span>Unit-test coverage</span></div>
                        <div><strong>10</strong><span>Cypress tests</span></div>
                        <div><strong>7</strong><span>Test files expanded</span></div>
                      </div>
                      <div className="test-workflow" aria-label="High-level test workflow"><span>Code changes</span><span aria-hidden="true">→</span><span>UI regression tests</span><span aria-hidden="true">→</span><span>Test reports</span></div>
                    </figure>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className="section-divider" />

      <section id="projects" className="section-pad">
        <div className="section-heading-row" data-reveal>
          <div>
            <h2>Selected Academic Projects</h2>
          </div>
          <a className="text-link" href="https://github.com/zchen868">All repositories</a>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.name} data-reveal>
              <div>
                <h3>{project.name}</h3>
                <p>{project.summary}</p>
                {project.finding && <p className="project-finding"><strong>Results &amp; Evaluation.</strong> {project.finding}</p>}
              </div>
              <div className="tag-list compact">
                {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
              <div className="project-resource-links">
                {project.repo && <a className="project-link" href={project.repo}>Repository</a>}
                {project.report && <a className="project-link" href={project.report}>Final report</a>}
              </div>
                <div className="project-evidence">
                  <div className="evidence-gallery">
                    {[{ src: project.image, caption: project.caption }, ...(project.gallery ?? [])].map((image) => (
                      <figure key={image.src}><a href={`/research/${image.src}`} target="_blank" rel="noreferrer"><img src={`/research/${image.src}`} alt={image.caption} loading="lazy" width="1000" height="650" /></a><figcaption>{image.caption}</figcaption></figure>
                    ))}
                    {project.visual === "policy" && <figure className="policy-visual"><div className="policy-flow"><h4>PolicyMind</h4><p className="flow-input">Policy documents</p><div className="flow-branches"><div><span>Classification</span><strong>4-bit Llama + LoRA</strong><p>50 policy labels</p></div><div><span>Question answering</span><strong>Document retrieval</strong><p>Context → Llama → Answer</p></div></div></div><figcaption>Parameter-efficient adaptation and retrieval support complementary policy-analysis tasks.</figcaption></figure>}
                  </div>
                  {project.visual === "segmentation" && <figure className="segmentation-selection"><div><span>Selected configuration</span><strong>Pretrained backbone + augmentation</strong><p>Without pyramid pooling · Highest validation mIoU among the tested configurations</p></div><div className="selection-score"><strong>0.5858</strong><span>Validation mIoU</span></div></figure>}
                </div>
            </article>
          ))}
        </div>
      </section>

      <div className="section-divider" />

      <section id="resume" className="section-pad resume-band" data-reveal>
        <div>
          <h2>Curriculum Vitae</h2>
          <p>Research experience, academic projects, education, and industry experience.</p>
        </div>
        <a className="button primary" href="/Zhenyu_Chen_CV_2026-11-30.pdf">Download CV</a>
      </section>

      <div className="section-divider" />

      <section id="contact" className="section-pad contact-section">
        <div className="contact-copy" data-reveal>
          <p className="section-kicker">Contact</p>
          <h2>Get in Touch</h2>
          <p className="contact-intro">
            Have a question, collaboration idea, or role that fits my work? Send a note and I will get back to you soon.
          </p>
          <div className="contact-links">
            <a href="mailto:bella2026chen@gmail.com">Email</a>
            <a href="https://www.linkedin.com/in/zhenyu-chen-53955823b/">LinkedIn</a>
            <a href="https://github.com/zchen868">GitHub</a>
          </div>
        </div>

        {contactStatus === "success" ? (
          <div className="contact-success" data-reveal>
            <p className="contact-success-title">Message draft opened successfully.</p>
            <p className="contact-note">I will get back to you soon after your email is sent.</p>
            <button className="contact-reset" type="button" onClick={() => setContactStatus("idle")}>
              Send another message
            </button>
          </div>
        ) : (
          <form className="contact-form" onSubmit={handleContactSubmit} data-reveal>
            <label htmlFor="contact-name">
              <span>Name <em>(optional)</em></span>
              <input
                id="contact-name"
                name="name"
                type="text"
                placeholder="Your name"
                value={contactForm.name}
                onChange={(event) => setContactForm({ ...contactForm, name: event.target.value })}
              />
            </label>
            <label htmlFor="contact-email">
              <span>Email <strong>*</strong></span>
              <input
                id="contact-email"
                name="email"
                type="email"
                placeholder="you@example.com"
                required
                value={contactForm.email}
                onBlur={(event) => setContactForm({ ...contactForm, email: event.target.value.trim() })}
                onChange={(event) => setContactForm({ ...contactForm, email: event.target.value })}
              />
            </label>
            <label htmlFor="contact-message">
              <span>Message <strong>*</strong></span>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                placeholder="What's on your mind?"
                required
                value={contactForm.message}
                onChange={(event) => setContactForm({ ...contactForm, message: event.target.value })}
              />
            </label>
            <button className="button primary contact-submit" type="submit" disabled={contactStatus === "loading"}>
              {contactStatus === "loading" ? "Opening..." : "Send Message"}
            </button>
            <p className="contact-note">This opens your email app with the message details.</p>
          </form>
        )}
      </section>
        <footer className="academic-footer">© {new Date().getFullYear()} Zhenyu Chen</footer>
        </div>
      </div>
    </main>
  )
}

declare global {
  interface Window {
    __portfolioWaterApp?: { dispose?: () => void }
    __portfolioLiquidApp?: { dispose?: () => void }
    __portfolioWaterDebug?: { initialized: boolean; rippleCount: number }
    __portfolioWaterTouch?: (x: number, y: number, strength?: number, showDomRipple?: boolean) => void
  }
}
