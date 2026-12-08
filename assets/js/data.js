/* =====================================================================
   SITE CONTENT — edit this file to update the website.
   Everything (profile, links, news, publications, demos) lives here.
   ===================================================================== */

window.PROFILE = {
  name: "Muhammad Adel Yusuf",
  // Name variants that get highlighted in author lists
  selfNames: ["Muhammad Adel Yusuf", "Muhammad Adel"],
  role: "Ph.D. Researcher in Robotics & Control",
  affiliation: "Department of Control and Instrumentation Engineering",
  university: "King Fahd University of Petroleum and Minerals (KFUPM)",
  location: "Dhahran, Saudi Arabia",
  email: "muhammad.adel@ejust.edu.eg",
  photo: "assets/img/profile.jpg",
  // Leave a link empty ("") to hide its icon everywhere on the site.
  links: {
    scholar: "https://scholar.google.com/citations?user=Mg5O7v4AAAAJ&hl=en",
    orcid: "https://orcid.org/0000-0003-0792-4209",
    github: "https://github.com/Muhammad-Adel-Yusuf",
    linkedin: "",  // e.g. "https://www.linkedin.com/in/your-handle"
    researchgate: "",
    youtube: "",
    cv: "assets/Muhammad_Adel_Yusuf_CV.pdf"
  }
};

/* ---------------------------------------------------------------------
   NEWS — newest first. HTML allowed in `text`.
   --------------------------------------------------------------------- */
window.NEWS = [
  { date: "Nov 2026", tag: "Paper", text: "Our paper on <b>psycho-physical-state-aware decision-making for adaptive human–robot collaboration</b> is published (open access) in <i>Array</i>." },
  { date: "Nov 2026", tag: "Paper", text: "<b>Safety-aware and endurance-constrained scheduling</b> for human–robot workcells accepted in <i>Robotics and Computer-Integrated Manufacturing</i>. Code is <a href=\"https://github.com/Muhammad-Adel-Yusuf/MILP-task-scheduling-and-allocation\" target=\"_blank\" rel=\"noopener\">on GitHub</a>." },
  { date: "Sep 2026", tag: "Preprint", text: "Our review on <b>modeling and control of ventricular assist devices</b> is on <a href=\"https://arxiv.org/abs/2609.20518\" target=\"_blank\" rel=\"noopener\">arXiv</a>." },
  { date: "Jun 2026", tag: "Paper", text: "<b>Fatigue-aware dynamic task scheduling and allocation</b> for human–robot collaboration published at <i>IEEE ISIE 2026</i>, Nagoya, Japan (23–26 June 2026)." },
  { date: "May 2026", tag: "Paper", text: "<b>GA-tuned neuro-fuzzy computed-torque control</b> for rehabilitation exoskeletons published at <i>CEAS EuroGNC 2026</i>, Madrid, Spain." },
  { date: "May 2026", tag: "Paper", text: "<b>Intelligent dynamic parameter identification</b> for robotic systems published in the <i>ASME Journal of Computational and Nonlinear Dynamics</i>." },
  { date: "Feb 2026", tag: "Paper", text: "<b>LAREX</b>, our length-adjustable lower-limb rehabilitation exoskeleton with a GWO-initialized adaptive controller, accepted in <i>Applied Soft Computing</i>." },
  { date: "Jan 2026", tag: "Preprint", text: "Our <b>POMDP framework for affect-aware human–robot collaboration</b>, validated on a mobile manipulator and a physical cobot, is on <a href=\"https://arxiv.org/abs/2601.14809\" target=\"_blank\" rel=\"noopener\">arXiv</a>." },
  { date: "Oct 2025", tag: "Paper", text: "<b>UAV-assisted, specular-reflection-aware digital meter reading</b> published online in the <i>Arabian Journal for Science and Engineering</i>." },
  { date: "May 2022", tag: "Paper", text: "<b>Neural-network prediction of end-effector motion</b> in a flexible interconnected manipulator published at the <i>13th Asian Control Conference (ASCC)</i>, Jeju, Korea." },
  { date: "Mar 2022", tag: "Paper", text: "Machine-learning-based <b>end-effector estimation and control of flexible manipulators</b> published in <i>IEEE Access</i>." }
];

/* ---------------------------------------------------------------------
   RESEARCH THRUSTS — used on the home page and the research page.
   `pubs` lists publication ids (see PUBLICATIONS below).
   --------------------------------------------------------------------- */
window.THRUSTS = [
  {
    id: "hrc",
    icon: "users",
    title: "Human-Aware Human–Robot Collaboration & Interaction",
    short: "Robots that infer fatigue, attention and affect, and adapt their speed, separation and behavior under uncertainty.",
    image: "assets/img/papers/hrc-physical-handover.jpg",
    body: "Industry 5.0 puts the worker at the center. I design decision-making frameworks, from MDPs to mixed-observability POMDPs, that maintain beliefs over hidden human states such as physical and mental fatigue, attention, engagement and agitation, all estimated from contactless RGB-D perception. The robot then chooses <em>who</em> does a task, <em>how fast</em> it moves and <em>how far</em> it stays, while a deterministic safety layer guarantees protective stops. These frameworks are validated in simulation and on physical collaborative robots. I also study how people perceive robots in shared spaces, through a field study with a quadruped, human-aware reinforcement learning, and a systematic review of emotion recognition for child–robot interaction.",
    directions: "Uncertainty-aware motion adaptation, affective computing for cobots, social acceptability of legged robots, emotion-aware child–robot interaction, and human-aware reinforcement learning.",
    pubs: ["hrc-pomdp", "array-2027"]
  },
  {
    id: "scheduling",
    icon: "workflow",
    title: "Task Scheduling & Allocation for Human–Robot Workcells",
    short: "Optimization-based and belief-state schedulers that balance throughput, safety and human/robot endurance.",
    image: "assets/img/papers/proactive-scheduling.jpg",
    body: "Shared workcells must coordinate people and robots as tasks fail, workers tire and robots heat up. I develop fatigue-aware dynamic allocation, MILP formulations with event-triggered replanning, hierarchical MDP/POMDP schedulers, and proactive belief-state rollout planners. These methods jointly decide task assignments, micro-breaks, cooling and repair capacity. The goal is fast online decisions with safety and endurance constraints built in.",
    directions: "Proactive recovery under uncertainty, endurance-aware scheduling, and scalable online replanning for multi-human, multi-robot assembly.",
    pubs: ["rcim-2027", "isie-2026"]
  },
  {
    id: "modeling",
    icon: "cpu",
    title: "Robot Modeling, Learning & Perception",
    short: "Certified dynamic models, ML-based identification and estimation, learning-based planning, and vision-based UAV inspection.",
    image: "assets/img/papers/dobot-cr3-setup.jpg",
    body: "Accurate models and reliable perception are the backbone of precise control. My work spans exact symbolic base-parameter regrouping with machine-checkable certificates (SYCIRO, validated on a Dobot CR3 cobot), Bayesian-optimized neural networks, Gaussian processes and SVMs for inverse-dynamics identification, and neural virtual sensors for flexible interconnected manipulators. It also covers deep RL (SAC, PPO, DDPG) for human-aware motion planning and UAV-based digital meter reading that is robust to specular reflections.",
    directions: "Payload-adaptive dynamic models, and closing the loop between identified models, perception and safe learning-based controllers.",
    pubs: ["jcnd-2026", "access-2022", "ascc-2022", "ajse-2026"]
  },
  {
    id: "biomedical",
    icon: "heart",
    title: "Rehabilitation Robotics & Biomedical Control",
    short: "Adaptive control for lower-limb exoskeletons and physiological control of ventricular assist devices.",
    image: "assets/img/papers/larex-cad.jpg",
    body: "Control engineering can directly improve patients' lives. I designed LAREX, a 3-DOF lower-limb rehabilitation exoskeleton with a continuous lead-screw length-adjustment mechanism, together with stability-certified adaptive controllers (GWO-initialized MRAC-PID, GA-tuned neuro-fuzzy computed-torque control). In cardiovascular engineering, I study baroreflex-aware physiological control of left ventricular assist devices. I am also leading a PRISMA-guided systematic review of the modeling–control gap that limits clinical translation.",
    directions: "Patient-adaptive exoskeleton control, sensorless and suction-safe LVAD control, and virtual-patient evaluation.",
    pubs: ["asoc-2026", "eurognc-2026", "vad-review"]
  }
];

/* ---------------------------------------------------------------------
   PUBLICATIONS
   type:   "journal" | "conference" | "preprint"
   status: "published" | "review" | "preprint"   (preprint = in preparation, publicly posted)
   Optional: doi, arxiv, preprint {url,label}, pdf, code, videos, youtube,
             openAccess, note, featured, tldr, abstract, bibtex
   --------------------------------------------------------------------- */
window.PUBLICATIONS = [
  /* ================= PUBLISHED ================= */
  {
    id: "array-2027",
    title: "A psycho-physical-state-aware decision-making framework for adaptive human–robot collaboration",
    authors: "Muhammad Adel Yusuf, Ali Nasir, Ehsan Hashemi",
    venue: "Array", venueShort: "Array", details: "vol. 33, 101528", year: 2027,
    type: "journal", status: "published", openAccess: true, featured: true, topic: "hrc",
    doi: "10.1016/j.array.2026.101528",
    image: "assets/img/papers/psycho-physical-mdp.jpg",
    tldr: "An MDP supervisor that fuses fatigue, mental effort, hyperactivity and proximity from contactless RGB-D perception, achieving 37–64% lower discounted cost than a matched rule-based controller.",
    abstract: "Balancing production demands with the operator's evolving condition remains a central challenge in industrial human–robot collaboration. This paper proposes a psycho-physical-state-aware supervisory framework that translates multiple human-state indicators (physical fatigue, mental effort, behavioral hyperactivity and proximity) into task-dependent decisions about robot speed and separation. Task-conditioned objectives and a state-dependent admissible-action set are embedded directly in the Bellman optimization within a finite-state Markov decision process. The policy is computed offline and executed online through direct lookup, and is evaluated in paired randomized simulation trials with indicator-ablation, sensitivity and perception-fault analyses.",
    bibtex: "@article{yusuf2027psycho,\n  title   = {A psycho-physical-state-aware decision-making framework for adaptive human-robot collaboration},\n  author  = {Yusuf, Muhammad Adel and Nasir, Ali and Hashemi, Ehsan},\n  journal = {Array},\n  volume  = {33},\n  pages   = {101528},\n  year    = {2027},\n  doi     = {10.1016/j.array.2026.101528}\n}"
  },
  {
    id: "rcim-2027",
    title: "Safety-aware and endurance-constrained scheduling for human–robot collaborative workcells via MILP and event-triggered replanning",
    authors: "Muhammad Adel Yusuf, Ali Nasir",
    venue: "Robotics and Computer-Integrated Manufacturing", venueShort: "RCIM", details: "vol. 104, 103459", year: 2027,
    type: "journal", status: "published", featured: true, topic: "scheduling",
    doi: "10.1016/j.rcim.2026.103459",
    code: "https://github.com/Muhammad-Adel-Yusuf/MILP-task-scheduling-and-allocation",
    image: "assets/img/papers/milp-scheduling.jpg",
    tldr: "Human-presence- and endurance-aware MILP with sub-second event-triggered replanning. Collaboration incentives cut cycle time from 94.0 to 69.5 min.",
    abstract: "A human-presence- and endurance-aware mixed-integer linear programming framework for online task allocation and scheduling in multi-robot–human collaborative environments. The approach performs event-triggered re-optimization in response to changes in human presence and agent endurance while enforcing precedence, synchronized-start and resource-exclusivity constraints. Safety is addressed through a tunable proximity penalty, and endurance through a human fatigue accumulation–recovery model with micro-breaks and a robot thermal-monitoring policy. Initial plans are computed within seconds and replanning remains sub-second in typical cases.",
    bibtex: "@article{yusuf2027safety,\n  title   = {Safety-aware and endurance-constrained scheduling for human-robot collaborative workcells via {MILP} and event-triggered replanning},\n  author  = {Yusuf, Muhammad Adel and Nasir, Ali},\n  journal = {Robotics and Computer-Integrated Manufacturing},\n  volume  = {104},\n  pages   = {103459},\n  year    = {2027},\n  doi     = {10.1016/j.rcim.2026.103459}\n}"
  },
  {
    id: "asoc-2026",
    title: "Adaptive GWO-based controller for a 3-DOF lower limb rehabilitation exoskeleton with an innovative length adjustment mechanism",
    authors: "Muhammad Adel Yusuf, Sami El-Ferik, Ali Nasir, Abdul-Wahid A. Saif",
    venue: "Applied Soft Computing", venueShort: "ASOC", details: "vol. 193, 114893", year: 2026,
    type: "journal", status: "published", featured: true, topic: "biomedical",
    doi: "10.1016/j.asoc.2026.114893",
    image: "assets/img/papers/larex-cad.jpg",
    tldr: "LAREX: a lead-screw length-adjustable exoskeleton plus a GWO-initialized MRAC-PID whose gains are kept inside a Routh–Hurwitz-certified stability region.",
    abstract: "Lower-limb rehabilitation exoskeletons are limited by joint-axis misalignment caused by anthropometric variability and by control degradation under nonlinear dynamics, uncertainty and disturbances. This paper presents LAREX, a 3-DOF adjustable exoskeleton with a lead-screw mechanism enabling continuous, high-resolution limb-length tuning, and a Grey Wolf Optimization-initialized model-reference adaptive PID controller with stability-certified gain constraints derived from Routh–Hurwitz conditions, Monte Carlo sampling and convex-hull construction, plus an online projection step.",
    bibtex: "@article{yusuf2026adaptive,\n  title   = {Adaptive {GWO}-based controller for a 3-{DOF} lower limb rehabilitation exoskeleton with an innovative length adjustment mechanism},\n  author  = {Yusuf, Muhammad Adel and El-Ferik, Sami and Nasir, Ali and Saif, Abdul-Wahid A.},\n  journal = {Applied Soft Computing},\n  volume  = {193},\n  pages   = {114893},\n  year    = {2026},\n  doi     = {10.1016/j.asoc.2026.114893}\n}"
  },
  {
    id: "jcnd-2026",
    title: "Comparative Study on Intelligent Dynamic Parameter Identification for Robotic Systems",
    authors: "Muhammad Adel Yusuf, Mohammad A. Abido, Victor Parque",
    venue: "ASME Journal of Computational and Nonlinear Dynamics", venueShort: "ASME JCND", details: "vol. 21", year: 2026,
    type: "journal", status: "published", featured: true, topic: "modeling",
    doi: "10.1115/1.4071809",
    image: "assets/img/papers/dynamic-id-ml.jpg",
    tldr: "Bayesian-optimized ANNs, GPs, SVMs and decision trees for inverse dynamics. A MISO neural network gives the most reliable joint-torque prediction.",
    abstract: "Accurate modeling of robotic manipulator dynamics is vital for precise and robust control. This study explores machine learning to capture the nonlinear dynamics of an articulated manipulator and predict joint torques. Four function-approximation schemes, an artificial neural network with Bayesian optimization (ANBO), SVMs, Gaussian processes and decision trees, are optimized with Bayesian hyperparameter tuning and systematically evaluated, demonstrating the effectiveness of ANBO-based models for adaptive inverse-dynamics estimation.",
    bibtex: "@article{yusuf2026comparative,\n  title   = {Comparative Study on Intelligent Dynamic Parameter Identification for Robotic Systems},\n  author  = {Yusuf, Muhammad Adel and Abido, Mohammad A. and Parque, Victor},\n  journal = {Journal of Computational and Nonlinear Dynamics},\n  volume  = {21},\n  year    = {2026},\n  publisher = {ASME},\n  doi     = {10.1115/1.4071809}\n}"
  },
  {
    id: "ajse-2026",
    title: "UAV-assisted specular reflection-aware automated digital meter measurements",
    authors: "Muhammad Adel Yusuf, Fethi Ouerdane, Abdul Jabbar Siddiqui, Sami El-Ferik",
    venue: "Arabian Journal for Science and Engineering", venueShort: "AJSE", details: "vol. 51, no. 13, pp. 15989–16002", year: 2026,
    type: "journal", status: "published", topic: "modeling",
    doi: "10.1007/s13369-025-10723-8",
    image: "assets/img/papers/uav-meter.svg",
    tldr: "A UAV-based inspection pipeline that reads digital meters automatically while accounting for specular reflections, a major source of failure in vision-based meter reading.",
    bibtex: "@article{yusuf2026uav,\n  title   = {{UAV}-assisted specular reflection-aware automated digital meter measurements},\n  author  = {Yusuf, Muhammad Adel and Ouerdane, Fethi and Siddiqui, Abdul Jabbar and El-Ferik, Sami},\n  journal = {Arabian Journal for Science and Engineering},\n  volume  = {51},\n  number  = {13},\n  pages   = {15989--16002},\n  year    = {2026},\n  doi     = {10.1007/s13369-025-10723-8}\n}"
  },
  {
    id: "eurognc-2026",
    title: "A Genetic Algorithm–Based Neuro-Fuzzy Adaptive Computed-Torque Controller for Lower-Limb Rehabilitation Exoskeletons",
    authors: "Muhammad Adel Yusuf, Ali Nasir, Sami El-Ferik",
    venue: "CEAS EuroGNC 2026, Conference on Guidance, Navigation and Control, Madrid, Spain", venueShort: "CEAS EuroGNC", details: "", year: 2026,
    type: "conference", status: "published", openAccess: true, topic: "biomedical",
    doi: "10.82124/CEAS-GNC-2026-005",
    image: "assets/img/papers/ga-anfis-ctc.jpg",
    tldr: "A GA-tuned ANFIS embedded in computed-torque control adapts to users' body mass, limb length and inertia, with accurate tracking across anthropometric profiles.",
    abstract: "The variability in users' physical characteristics, such as body mass, limb length and inertia, introduces dynamic uncertainties that challenge conventional exoskeleton control. We propose a user-adaptive Genetic-Algorithm-tuned Neuro-Fuzzy controller integrated within a Computed Torque Control framework, leveraging ANFIS learning and GA optimization to adaptively tune control parameters. Simulations show accurate trajectory tracking, low steady-state error and robust performance across a wide range of user conditions.",
    bibtex: "@inproceedings{yusuf2026genetic,\n  title     = {A Genetic Algorithm-Based Neuro-Fuzzy Adaptive Computed-Torque Controller for Lower-Limb Rehabilitation Exoskeletons},\n  author    = {Yusuf, Muhammad Adel and Nasir, Ali and El-Ferik, Sami},\n  booktitle = {CEAS EuroGNC Conference on Guidance, Navigation and Control},\n  address   = {Madrid, Spain},\n  year      = {2026},\n  doi       = {10.82124/CEAS-GNC-2026-005}\n}"
  },
  {
    id: "isie-2026",
    title: "Fatigue-Aware Dynamic Task Scheduling and Allocation Framework for Human–Robot Collaboration",
    authors: "Muhammad Adel Yusuf, Ali Nasir",
    venue: "IEEE 35th International Symposium on Industrial Electronics (ISIE), Nagoya, Japan", venueShort: "IEEE ISIE", details: "23–26 June 2026", year: 2026,
    type: "conference", status: "published", topic: "scheduling",
    image: "assets/img/papers/fatigue-scheduling.svg",
    tldr: "A dynamic task scheduling and allocation framework that accounts for worker fatigue when distributing work between humans and robots.",
    bibtex: "@inproceedings{yusuf2026fatigue,\n  title     = {Fatigue-Aware Dynamic Task Scheduling and Allocation Framework for Human-Robot Collaboration},\n  author    = {Yusuf, Muhammad Adel and Nasir, Ali},\n  booktitle = {2026 IEEE 35th International Symposium on Industrial Electronics (ISIE)},\n  address   = {Nagoya, Japan},\n  year      = {2026}\n}"
  },
  {
    id: "access-2022",
    title: "End-Effector Position Estimation and Control of a Flexible Interconnected Industrial Manipulator Using Machine Learning",
    authors: "Muhammad Adel, Sabah M. Ahmed, Mohamed Fanni",
    venue: "IEEE Access", venueShort: "IEEE Access", details: "vol. 10, pp. 30465–30483", year: 2022,
    type: "journal", status: "published", featured: true, openAccess: true, topic: "modeling",
    doi: "10.1109/ACCESS.2022.3157817",
    image: "assets/img/papers/flexible-manipulator.jpg",
    tldr: "A virtual-sensor approach (NN, SVM, GP) estimates deflection of a flexible interconnected manipulator with error below 0.15 mm, validated in ADAMS–Simulink co-simulation.",
    abstract: "This paper proposes a method to estimate the end-effector position of a flexible interconnected manipulator based on a virtual-sensor principle and function-approximation schemes. Using a SolidWorks/MSC ADAMS virtual prototype, neural networks, SVMs and Gaussian processes are evaluated for estimating the deflection error due to structural flexibility. A feedforward NN achieves the best generalization, and inverse-Jacobian control with an NN-based estimator tracks sinusoidal trajectories in co-simulation.",
    bibtex: "@article{adel2022endeffector,\n  title   = {End-Effector Position Estimation and Control of a Flexible Interconnected Industrial Manipulator Using Machine Learning},\n  author  = {Adel, Muhammad and Ahmed, Sabah M. and Fanni, Mohamed},\n  journal = {IEEE Access},\n  volume  = {10},\n  pages   = {30465--30483},\n  year    = {2022},\n  doi     = {10.1109/ACCESS.2022.3157817}\n}"
  },
  {
    id: "ascc-2022",
    title: "Predicting the Motion of the End Effector in a Flexible Interconnected Manipulator with Neural Networks",
    authors: "Muhammad Adel, Sabah M. Ahmed, Mohamed Fanni",
    venue: "13th Asian Control Conference (ASCC), Jeju, Korea", venueShort: "ASCC", details: "pp. 907–913", year: 2022,
    type: "conference", status: "published", topic: "modeling",
    doi: "10.23919/ASCC56756.2022.9828155",
    image: "assets/img/papers/flexible-manipulator-cad.jpg",
    tldr: "Neural networks act as a virtual sensor, mapping active and passive joint angles of an MSC ADAMS virtual prototype to the end-effector position of a flexible interconnected manipulator.",
    bibtex: "@inproceedings{adel2022predicting,\n  title     = {Predicting the Motion of the End Effector in a Flexible Interconnected Manipulator with Neural Networks},\n  author    = {Adel, Muhammad and Ahmed, Sabah M. and Fanni, Mohamed},\n  booktitle = {2022 13th Asian Control Conference (ASCC)},\n  pages     = {907--913},\n  year      = {2022},\n  doi       = {10.23919/ASCC56756.2022.9828155}\n}"
  },

  /* ================= PREPRINTS / IN PREPARATION ================= */
  {
    id: "hrc-pomdp",
    title: "Stochastic Decision-Making Framework for Human–Robot Collaboration in Industrial Applications",
    authors: "Muhammad Adel Yusuf, Ali Nasir, Zeashan Hameed Khan",
    venue: "arXiv preprint arXiv:2601.14809", venueShort: "arXiv", details: "", year: 2026,
    type: "journal", status: "preprint", featured: true, topic: "hrc",
    arxiv: "2601.14809",
    videos: ["hrc-overview", "hrc-simulation", "hrc-physical"],
    image: "assets/img/papers/hrc-physical-handover.jpg",
    tldr: "One mixed-observability POMDP decides who works, which safety circle to keep and when to suggest a rest. It achieves 32–45% lower cost and 70–81% fewer contacts than an emotion-blind robot, validated on real hardware.",
    abstract: "Collaborative robots share their workspace with workers whose engagement and arousal change over a shift. This paper combines safety, reasoning about the worker's affective state, and task management in a single mixed-observability POMDP. From a belief over engagement and hyperactivity, inferred from camera-based pose features and the worker's replies, the robot decides who performs a task, which of three safety circles it respects, and whether to give progress feedback or suggest a rest. The same policy, without re-solving, drove a simulated mobile manipulator and a physical fixed-base arm, increasing the minimum separation from the worker by more than 60%.",
    bibtex: "@article{yusuf2026stochastic,\n  title   = {Stochastic Decision-Making Framework for Human-Robot Collaboration in Industrial Applications},\n  author  = {Yusuf, Muhammad Adel and Nasir, Ali and Khan, Zeashan Hameed},\n  journal = {arXiv preprint arXiv:2601.14809},\n  year    = {2026}\n}"
  },
  {
    id: "vad-review",
    title: "Modelling and Control of Ventricular Assist Devices: A PRISMA-Guided Systematic Review of Studies and a Roadmap for Translation",
    authors: "Muhammad Adel Yusuf, Nezar M. Alyazidi, Hamna Saleem, Ali Nasir, Mojeed Oyedeji",
    venue: "In preparation. An earlier version is available as arXiv:2609.20518", venueShort: "Review", details: "", year: 2026,
    type: "journal", status: "preprint", topic: "biomedical",
    arxiv: "2609.20518",
    image: "assets/img/papers/vad-review.jpg",
    tldr: "A systematized review of 100+ studies arguing that the LVAD clinical-translation gap stems from mismatched modeling assumptions, sensing constraints and real cardiovascular variability, with a roadmap for translation.",
    abstract: "Rotary left ventricular assist devices have become an essential therapy for advanced heart failure, yet the clinical translation of proposed control approaches remains limited. This review critically examines the evolution of LVAD modeling and control, covering cardiovascular models, lumped-parameter and reduced-order representations, and classical to advanced control strategies, and argues that the gap arises not from a lack of sophisticated algorithms but from mismatches between modeling assumptions, sensing constraints and real-world variability."
  }
];

/* ---------------------------------------------------------------------
   DEMOS — videos shown on the Demos page and linked from publications.
   --------------------------------------------------------------------- */
window.DEMOS = [
  { id: "hrc-overview", title: "Affect-Aware Human–Robot Collaboration: Full Overview", paper: "hrc-pomdp",
    src: "assets/video/hrc-overview.mp4", poster: "assets/img/posters/hrc-overview.jpg", duration: "3:57",
    desc: "One POMDP decides every second: who works, which safety circle to keep, and when to suggest a rest. Shown in a MuJoCo factory and in a physical cell against an emotion-blind baseline." },
  { id: "wise-demo", title: "WISE: Adapting a Cobot to Worker Fatigue and Attention", paper: "wise",
    src: "assets/video/wise-demo.mp4", poster: "assets/img/posters/wise-demo.jpg", duration: "2:50",
    desc: "End-to-end physical experiments with a single RGB-D camera: protective stops, fatigue-dependent slow collaboration, and rest warnings, with every speed change traced to its cause." },
  { id: "hrc-physical", title: "Physical Cell: Proposed POMDP vs. Emotion-Blind Robot", paper: "hrc-pomdp",
    src: "assets/video/hrc-physical.mp4", poster: "assets/img/posters/hrc-physical.jpg", duration: "3:52",
    desc: "Side-by-side runs on a Dobot CR3 for parallel and handover tasks with instructed disengagement and hyperactive motion." },
  { id: "hrc-simulation", title: "Mobile Manipulator in a Simulated Factory (MuJoCo)", paper: "hrc-pomdp",
    src: "assets/video/hrc-simulation.mp4", poster: "assets/img/posters/hrc-simulation.jpg", duration: "3:09",
    desc: "The same policy, without re-solving, drives a mobile manipulator through parallel work, joint tasks, a worker fall and rest suggestions." },
  { id: "proactive-scheduling", title: "Proactive Task & Recovery Scheduling in a Pump-Assembly Cell", paper: "proactive",
    src: "assets/video/proactive-scheduling.mp4", poster: "assets/img/posters/proactive-scheduling.jpg", duration: "2:05",
    desc: "Event-triggered MILP replanning vs. the proposed joint belief-state scheduler over a full shift with failures, fatigue and robot heating." }
];

/* Optional local-only additions (not part of the public website). */
if (location.protocol === "file:") document.write('<script src="../website-private/private.js"><\/script>');
