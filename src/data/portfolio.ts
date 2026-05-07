export const profile = {
  name: "Manpreet Singh Minhas",
  title: "CV · NLP · VLMs · Multimodal AI",
  tagline: "Applied AI leader across research, modeling, deployment, and production-grade engineering.",
  summary:
    "I bring end-to-end expertise across applied research, model development, deployment, and engineering systems. I build and scale CV, NLP, VLM, and multimodal AI products that improve trust-and-safety quality while driving measurable business impact.",
  location: "Waterloo, Canada",
  email: "msminhas@uwaterloo.ca",
  linkedin: "https://www.linkedin.com/in/manpreetsinghminhas/",
  github: "https://github.com/msminhas93",
  scholar: "https://scholar.google.ca/citations?user=e139lhkAAAAJ&hl=en&authuser=1",
};

export const highlights = [
  { label: "Agentic pseudolabler for model distillation", value: "80% reduction in manual review workload" },
  { label: "Annual cost savings from advanced multilingual NLP models", value: "$1.1M" },
  { label: "Automated image pseudolabler using VLMs (5 datasets)", value: "0.93 F1" },
  { label: "Cross-platform multimodal vector search index", value: "200M+ samples" },
  { label: "High-quality CV/NLP training and holdout data curation", value: "210K samples" },
  { label: "Trust & safety model quality across 11 GARM categories", value: "94% avg F1" },
];

export const skills = [
  "Computer Vision (CV)",
  "Natural Language Processing (NLP)",
  "Vision-Language Models (VLMs)",
  "Multimodal LLMs",
  "Large Language Models (LLMs)",
  "Generative AI",
  "Image Segmentation",
  "Object Detection",
  "OCR",
  "Anomaly Detection",
  "Python",
  "C++",
  "Rust",
  "PyTorch",
  "TensorFlow",
  "HuggingFace",
  "FiftyOne",
  "Detectron2",
  "OpenCV",
  "Qdrant",
  "AWS",
  "GCP",
  "Docker",
];

export const experience = [
  {
    company: "ZEFR",
    role: "Senior Deep Learning Research Engineer (CV and NLP)",
    duration: "Jun 2022 - Present",
    bullets: [
      "Architected multilingual trust-and-safety NLP pipelines (fil, hin, khm, kor, tur, vie), delivering +13.98% average F1 uplift and +32.1% F1 on Korean.",
      "Built a policy-enforcement platform using Google ADK multi-agent workflows and Qdrant semantic search, cutting manual review by 80% while maintaining ~0.90 F1.",
      "Shipped production image pseudo-labeling with Gemini reasoning + policy attribution, achieving 0.93 average F1 across five high-difficulty datasets.",
      "Developed and deployed a custom FiftyOne plugin for interactive image sourcing in the UI, accelerating holdout and training set construction.",
      "Led deployment of next-generation multilingual NLP models with 63% performance gain and elimination of translation dependencies, producing $1.1M annual savings.",
      "Led development of ZEFR's first-generation CV models, reaching 94% average F1 across all 11 GARM categories.",
      "Developed a multimodal fusion architecture that integrated text and image signals, replacing brittle manual business logic and threshold tuning.",
      "Designed high-throughput vector retrieval systems for 200M+ image/text assets across YouTube, Meta, and TikTok, with internal tooling for rapid data exploration.",
      "Established CV/NLP training infrastructure (reporting, ONNX conversion, quantization, model registry) and led curation of a 210K-sample dataset for sustained model gains.",
    ],
  },
  {
    company: "Fugro",
    role: "Deep Learning and Computer Vision Research Engineer",
    duration: "Mar 2020 - May 2022",
    bullets: [
      "Developed and deployed a MobileNet-v2 debris detection system for resource-constrained environments as a Windows service package, generating $100K annual savings.",
      "Delivered end-to-end pavement classification and road-crack segmentation systems with C++ DLL integration, outperforming competing solutions by 25%.",
      "Implemented object detection and tracking pipelines that reduced manual processing costs by ~35% and improved operational throughput.",
      "Built bird's-eye-view projection workflows plus SQL-backed Python tooling with multiprocessing, accelerating data processing by 50%.",
      "Introduced CI/CD with GitHub Actions to automate test and deployment steps, reducing release friction across CV deliverables.",
    ],
  },
  {
    company: "Vision and Image Processing Lab, University of Waterloo",
    role: "Research Assistant",
    duration: "Aug 2018 - Mar 2020",
    bullets: [
      "Researched supervised, semi-supervised, and weakly supervised anomaly detection on textured surfaces.",
      "Developed methods spanning anomaly localization and weak-annotation learning, contributing to publications in ArXiv, VISIGRAPP, and JCVIS.",
    ],
  },
];

export const projects = [
  {
    name: "NviWatch",
    link: "https://github.com/msminhas93/nviwatch",
    stars: 233,
    tags: ["Rust", "TUI", "GPU Monitoring"],
    description:
      "Built a lightweight Rust TUI for real-time NVIDIA process monitoring with low overhead (0.28% CPU, 18.26MB RAM).",
  },
  {
    name: "DeepLabv3FineTuning",
    link: "https://github.com/msminhas93/DeepLabv3FineTuning",
    stars: 176,
    tags: ["PyTorch", "Segmentation", "Transfer Learning"],
    description:
      "Popular tutorial and implementation for fine-tuning DeepLabv3 on custom segmentation datasets.",
  },
  {
    name: "anomaly-detection-using-autoencoders",
    link: "https://github.com/msminhas93/anomaly-detection-using-autoencoders",
    stars: 63,
    tags: ["Autoencoders", "Anomaly Detection", "Computer Vision"],
    description:
      "Semi-supervised anomaly detection implementation using autoencoders for visual defect and anomaly workflows.",
  },
  {
    name: "embeddings-visualization",
    link: "https://github.com/msminhas93/embeddings-visualization",
    stars: 39,
    tags: ["Embeddings", "Visualization", "Representation Learning"],
    description:
      "Practical exploration and visualization of embedding spaces for understanding learned feature geometry.",
  },
  {
    name: "CompactCNN",
    link: "https://github.com/msminhas93/CompactCNN",
    stars: 38,
    tags: ["CNN", "Weak Supervision", "Defect Detection"],
    description:
      "PyTorch and Keras implementation of CompactCNN for anomaly detection in textured surfaces.",
  },
  {
    name: "libtorch-mnist-visual-studio",
    link: "https://github.com/msminhas93/libtorch-mnist-visual-studio",
    stars: 12,
    tags: ["C++", "Libtorch", "MNIST"],
    description:
      "Visual Studio C++ project for training an MNIST classifier with the Libtorch wrapper.",
  },
];

export const publications = [
  {
    title: "Anomaly Detection in Images",
    venue: "ArXiv, 2019",
    link: "https://scholar.google.ca/citations?view_op=view_citation&hl=en&user=e139lhkAAAAJ&citation_for_view=e139lhkAAAAJ:d1gkVwhDpl0C",
  },
  {
    title: "Semi-supervised Anomaly Detection using Autoencoders",
    venue: "ArXiv, 2020",
    link: "https://scholar.google.ca/citations?view_op=view_citation&hl=en&user=e139lhkAAAAJ&citation_for_view=e139lhkAAAAJ:u-x6o8ySG0sC",
  },
  {
    title: "Defect Detection using Deep Learning from Minimal Annotations",
    venue: "VISIGRAPP, 2020",
    link: "https://scholar.google.ca/citations?view_op=view_citation&hl=en&user=e139lhkAAAAJ&citation_for_view=e139lhkAAAAJ:9yKSN-GCB0IC",
  },
  {
    title: "AnoNet: Weakly Supervised Anomaly Detection in Textured Surfaces",
    venue: "ArXiv, 2019",
    link: "https://scholar.google.ca/citations?view_op=view_citation&hl=en&user=e139lhkAAAAJ&citation_for_view=e139lhkAAAAJ:2osOgNQ5qMEC",
  },
  {
    title: "A Multi-Scale Technique to Detect Marginal Ice Zones Using Convolutional Neural Networks",
    venue: "IGARSS, 2020",
    link: "https://scholar.google.ca/citations?view_op=view_citation&hl=en&user=e139lhkAAAAJ&citation_for_view=e139lhkAAAAJ:IjCSPb-OGe4C",
  },
];

export const technicalWriting = [
  {
    title: "Remote development and debugging on the cloud (AWS/Azure/GCP) for Deep Learning / Computer Vision using VS Code",
    link: "https://medium.com/data-science/remote-development-and-debugging-on-the-cloud-aws-azure-gcp-for-deep-learning-computer-vision-5333fc698769",
    date: "2020",
  },
  {
    title: "Back-propagation Demystified [Part 1]",
    link: "https://manpreetsinghminhas.medium.com/back-propagation-demystified-part-1-92258e27f718",
    date: "2020",
  },
  {
    title: "Weakly Supervised Anomaly Detection using Convolutional Neural Networks",
    link: "https://manpreetsinghminhas.medium.com/weakly-supervised-anomaly-detection-using-convolutional-neural-networks-79fe9f7d6afc",
    date: "2020",
  },
  {
    title: "Semi-supervised Anomaly Detection using Auto Encoders",
    link: "https://medium.com/data-science/anomaly-detection-using-autoencoders-5b032178a1ea",
    date: "2020",
  },
  {
    title: "Transfer Learning for Segmentation Using DeepLabv3 in PyTorch",
    link: "https://medium.com/data-science/transfer-learning-for-segmentation-using-deeplabv3-in-pytorch-f770863d6a42",
    date: "2020",
  },
];

export const education = [
  "MASc, Systems Design Engineering (Deep Learning and Computer Vision), University of Waterloo",
  "BE, Electronics and Telecommunication Engineering, University of Mumbai",
];
