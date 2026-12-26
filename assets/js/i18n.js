/* ─────────────────────────────────────────────────────────────
   i18n.js  —  English / French language switcher

   Every element with data-i18n is filled from this table on page load,
   in English too, so a text change must be made here as well as in the
   page's HTML.
   ───────────────────────────────────────────────────────────── */

const TRANSLATIONS = {
  en: {
    /* ── Nav ── */
    "nav.about":        "About",
    "nav.research":     "Research",
    "nav.projects":     "Projects",
    "nav.skills":       "Skills",
    "nav.education":    "Education",
    "nav.experience":   "Experience",
    "nav.cv":           "CV",
    "nav.questions":    "Questions",

    /* ── Home / About ── */
    "home.affil":       "MSc student · Université de Montréal &amp; Mila",
    "home.address":     "Mila – Quebec AI Institute<br>6666 St-Urbain, #200<br>Montréal / <span lang=\"moh\" title=\"Kanien'kéha (Mohawk) name for Montréal\">Tiohtià:ke</span>, Canada",
    "home.bio":         "I'm a Master's student in Computer Science (AI) at <a href=\"https://diro.umontreal.ca/\">Université de Montréal</a> and <a href=\"https://mila.quebec/\">Mila - Quebec Artificial Intelligence Institute</a>. My research goal is to understand <strong>how AI systems learn from each other</strong>. With AI-generated content diffusing into every corner of the internet and beyond, and with agents interacting with each other both directly and indirectly, understanding these dynamics is necessary to push capabilities to greater heights safely. Before coming to Mila, I spent 4 years at <a href='https://www.db.com'>Deutsche Bank</a> as a Machine Learning Engineer and Data Scientist. My main contribution, <a href='https://cloud.google.com/blog/topics/financial-services/deutsche-bank-delivers-ai-powered-financial-research-with-db-lumina'>DBLumina</a>, was showcased in the Google Cloud Next 2025 keynote presentation. I hold a Bachelor's in Information Technology from <a href=\"https://www.nitk.ac.in/\">NIT Karnataka</a>.",
    "home.news":        "News",
    "home.research":    "Selected research",
    "home.research_all":"See the full <a href=\"/publications/\">research</a> page.",

    /* ── News items ── */
    "badge.upcoming": "upcoming",
    "news.6": "Our project page on <a href='https://e-lopz.github.io/social-dilemma-inference/'>opponent shaping with probabilistic inference</a> is online, with a playable iterated prisoner's dilemma against our agent.",
    "news.0": "Our submission on improving the manufacturability of LLM-generated CAD code using RLVR techniques is <a href='https://openreview.net/forum?id=kA7YZJziRc'>under review at ICLR 2027</a>.",
    "news.1": "Joined CRIM as a research intern under the supervision of Marc Queudot, working on generating manufacturable CAD models from LLMs.",
    "news.2": "Started MSc at UdeM &amp; Mila (GPA 4.2/4.3).",
    "news.3": "My main contribution at Deutsche Bank, <a href='https://cloud.google.com/blog/topics/financial-services/deutsche-bank-delivers-ai-powered-financial-research-with-db-lumina'>DBLumina</a>, was showcased in the Google Cloud Next 2025 keynote presentation.",
    "news.4": "Graduated B.Tech from NIT Karnataka.",
    "news.5": "Joined Deutsche Bank's Chief Innovation Office as an Analyst, where I built AI systems for finance.",

    /* ── Research page ── */
    "research.lede":    "Research projects at Mila and selected past work.",

    /* ── Projects page ── */
    "projects.lede":    "Selected engineering and applied ML projects.",
    "projects.more":    "More on <a href=\"https://github.com/kainspraveen\">GitHub</a>.",

    /* ── CV page ── */
    "cv.lede":          "Full curriculum vitae.",
    "cv.education":     "Education",
    "cv.experience":    "Experience",
    "cv.skills":        "Skills",
    "cv.udem.degree":   "M.Sc. Computer Science, Artificial Intelligence",
    "cv.udem.detail":   "GPA 4.2 / 4.3 · Coursework: Fundamentals of Machine Learning, Data Science, Representation Learning, Probabilistic Graphical Models",
    "cv.nitk.degree":   "B.Tech. Information Technology",
    "cv.nitk.detail":   "Coursework: Computer Vision, Neural Networks, Deep Learning, Algorithms, Distributed Systems, Data Structures, High Performance Computing, Graph Theory",
    "cv.crim.title":    "Research Intern",
    "cv.crim.detail":   "Worked on generating manufacturable CAD models from LLMs, under the supervision of Marc Queudot.",
    "cv.db.assoc.title":    "Associate, Chief Innovation Office",
    "cv.db.assoc.points":   "<li>Architected and scaled LLM Agents for enterprise financial analysis, including a high-precision document QA system equipped with inline source-text highlighting to ensure zero-hallucination trust.</li><li>Spearheaded the development of <a href='https://youtu.be/SLyuYxBvHhE'>DBLumina</a>, a strategic AI research platform built on Gemini and Vertex AI. Engineered hybrid semantic/keyword retrievers and automated evaluation frameworks for conversational QA.</li><li>Integrated Reciprocal Rank Fusion (RRF) scoring and Maximal Marginal Relevance (MMR) re-ranking, accelerating analyst data discovery and search efficiency by 50%.</li><li>Deployed HNSW indexing to dramatically accelerate retrieval latency across large-scale vector databases.</li><li>Designed an end-to-end, multi-format (PDF, DOCX, PPTX) document parser for robust Gemini-powered RAG pipelines, fusing internal and FactSet data for real-time market insights.</li>",
    "cv.db.senior.title":   "Senior Analyst, Chief Innovation Office",
    "cv.db.senior.points":  "<li>Fine-tuned and instruction-tuned open-weight LLMs via LoRA for specialized banking applications, heavily optimizing for low-latency, secure cloud deployment.</li><li>Built production-grade RAG pipelines for Transitional Risk and ESG analysis, establishing a bank-wide RAG evaluation framework utilizing LangChain, LangGraph, and MLflow.</li><li>Hardened open-source MLOps frameworks (MLflow, Ludwig) to comply with rigorous internal security and data governance requirements.</li><li>Engineered a predictive machine learning system (LightGBM, Random Forest) to forecast residential property energy consumption, directly supporting the bank's global ESG compliance targets.</li>",
    "cv.db.analyst.title":  "Analyst",
    "cv.db.analyst.points": "<li>Slashed trading book processing time by over 2 hours per book by deploying a predictive machine learning model estimating expected computational completion times.</li><li>Engineered a highly concurrent microservice architecture capable of processing over 1,000,000 daily trade events with low latency.</li><li>Provisioned and maintained a high-throughput, on-premise PostgreSQL database cluster utilizing Docker and OpenShift.</li>",
    "cv.pulse.title":   "Software Engineer Intern",
    "cv.pulse.points":  "<li>Developed a Deep LSTM neural network in TensorFlow to identify anomalous behavior and insider threats from enterprise log data, benchmarking against the CERT dataset.</li><li>Shipped a Node.js web application for centralized log visualization, significantly accelerating debugging workflows for the engineering team.</li>",
    "cv.skills.prog":   "<strong>Languages:</strong> Python, C++, Java, Bash",
    "cv.skills.stack":  "<strong>Stack:</strong> GCP, Vertex AI, Docker, Kubernetes, Kubeflow, PyTorch, TensorFlow, LangChain, FastAPI, Scikit-learn, Pandas, Git",
    "cv.skills.soft":   "<strong>Soft skills:</strong> Project leadership, mentoring, public speaking, team collaboration",

    /* ── Research Questions page ── */
    "questions.lede":              "Questions I find myself thinking about. Some might be new, some I need to explore more, and some are probably plain wrong.",
    "questions.dist.title":        "Sample Efficient Learning of Distributions",
    "questions.dist.desc":         "In agent-to-agent learning, often each agent does not have access to the distribution of the other.",
    "questions.dist.q1":           "Consider black-box distillation where the student does not have access to the teacher's distribution. Standard offline learning with teacher-generated synthetic data works, but requires a large corpus and doesn't benefit from the dense signal of KL-based distillation using logits, as in current <a href='https://arxiv.org/abs/2306.13649'>on-policy distillation</a> methods.",
    "questions.dist.q2":           "I want to understand the dynamics of multi-teacher distillation methods like <a href='https://arxiv.org/abs/2606.30406'>MOPD</a>, how the order of teacher training could impact what capabilities are learned and what are hard to learn in reverse-KL settings, <a href='https://arxiv.org/abs/2601.20802'>self-distillation</a> and how their entropy is affected compared to standard RLVR and OPD methods, and how to overcome these issues.",
    "questions.opp.title":         "Opponent-Aware Learning",
    "questions.opp.desc":          "Humans are opponent-aware learners and excel in social interactions. We cooperate when necessary and act selfishly when there is obvious payoff based on our beliefs of opponents.",
    "questions.opp.q1":            "Opponent-shaping methods try to do this by shaping how the opponent makes decisions. The main problem is that this requires access to the opponent's policy, or at least enough assumptions to shape it to cooperate. I want to explore methods that are truly aware of their opponents by inferring their opponent's “mind”.",
    "questions.opp.q2":            "Looking at this problem from a probabilistic inference lens is very useful. It lets us make as few assumptions as possible and provides powerful tools for understanding the dynamics of such systems from first principles.",
    "questions.opp.q3":            "I plan to continue in this direction by modelling multi-level theory-of-mind agents to understand the dynamics through probabilistic inference better.",
    "questions.pi.title":          "Probabilistic Inference as Common Language",
    "questions.pi.desc":           "We can formulate many existing RL methods from a probabilistic inference lens.",
    "questions.pi.q1":             "Softmax policies come from soft Bellman backups (<a href='https://arxiv.org/abs/1805.00909'>Levine, 2018</a>), value iteration is message passing, and a policy network is an amortised planner. This perspective gives us access to probability-theory toolkits to better analyse and understand these system dynamics.",
    "questions.pi.q2":             "Seen this way, RL post-training is the reference policy reweighted by the reward, which explains why it tends to sharpen on a few modes.",
    "questions.pi.q3":             "<a href='https://arxiv.org/abs/2406.14662'>AdAlign</a> approximates the opponent policy by dropping the normaliser, which could perhaps be better approximated by using methods like Gibbs sampling or MCMC.",

    /* ── Footer ── */
    "footer.built":     "Style based on the <a href=\"https://github.com/clayh53/tufte-jekyll\">Tufte</a> theme and inspired by <a href=\"https://mnoukhov.github.io\">Michael Noukhovitch</a>’s homepage",
  },

  fr: {
    /* ── Nav ── */
    "nav.about":        "À propos",
    "nav.research":     "Recherches",
    "nav.projects":     "Projets",
    "nav.skills":       "Compétences",
    "nav.education":    "Formation",
    "nav.experience":   "Expérience",
    "nav.cv":           "CV",
    "nav.questions":    "Questions",

    /* ── Home / About ── */
    "home.affil":       "Étudiant à la maîtrise · Université de Montréal &amp; Mila",
    "home.address":     "Mila – Institut québécois d'IA<br>6666, rue St-Urbain, bureau 200<br>Montréal / <span lang=\"moh\" title=\"Nom kanien'kéha (mohawk) de Montréal\">Tiohtià:ke</span>, Canada",
    "home.bio":         "Je suis étudiant à la maîtrise en informatique (IA) à l'<a href=\"https://diro.umontreal.ca/\">Université de Montréal</a> et à <a href=\"https://mila.quebec/\">Mila, l'Institut québécois d'intelligence artificielle</a>. Mon objectif de recherche est de comprendre <strong>comment les systèmes d'IA apprennent les uns des autres</strong>. Alors que le contenu généré par l'IA se diffuse dans tous les recoins d'Internet et au-delà, et que les agents interagissent entre eux directement et indirectement, comprendre ces dynamiques est nécessaire pour porter les capacités vers de nouveaux sommets, en toute sécurité. Avant d'arriver à Mila, j'ai passé 4 ans à la <a href='https://www.db.com'>Deutsche Bank</a> comme ingénieur en apprentissage automatique et scientifique des données. Ma principale contribution, <a href='https://cloud.google.com/blog/topics/financial-services/deutsche-bank-delivers-ai-powered-financial-research-with-db-lumina'>DBLumina</a>, a été présentée lors de la conférence d'ouverture de Google Cloud Next 2025. Je suis titulaire d'un B.Tech. en technologies de l'information du <a href=\"https://www.nitk.ac.in/\">NIT Karnataka</a>.",
    "home.news":        "Actualités",
    "home.research":    "Recherches sélectionnées",
    "home.research_all":"Voir la page <a href=\"/publications/\">recherches</a> complète.",

    /* ── News items ── */
    "badge.upcoming": "à venir",
    "news.6": "Notre page de projet sur le <a href='https://e-lopz.github.io/social-dilemma-inference/'>façonnement de l'adversaire par inférence probabiliste</a> est en ligne, avec un dilemme du prisonnier itéré jouable contre notre agent.",
    "news.0": "Notre soumission sur l'amélioration de la fabricabilité du code CAO généré par des LLM grâce aux techniques RLVR est <a href='https://openreview.net/forum?id=kA7YZJziRc'>en cours d'évaluation à ICLR 2027</a>.",
    "news.1": "Début d'un stage de recherche au CRIM sous la supervision de Marc Queudot, portant sur la génération de modèles CAO fabricables à partir de LLM.",
    "news.2": "Début de la maîtrise à l'UdeM &amp; Mila (moyenne 4,2/4,3).",
    "news.3": "Ma principale contribution à la Deutsche Bank, <a href='https://cloud.google.com/blog/topics/financial-services/deutsche-bank-delivers-ai-powered-financial-research-with-db-lumina'>DBLumina</a>, a été présentée lors de la conférence d'ouverture de Google Cloud Next 2025.",
    "news.4": "Diplômé en B.Tech. du NIT Karnataka.",
    "news.5": "Entrée au Chief Innovation Office de la Deutsche Bank comme analyste ; j'y ai construit des systèmes d'IA pour la finance.",

    /* ── Research page ── */
    "research.lede":    "Projets de recherche à Mila et travaux antérieurs sélectionnés.",

    /* ── Projects page ── */
    "projects.lede":    "Projets d'ingénierie et d'apprentissage automatique appliqué sélectionnés.",
    "projects.more":    "Plus sur <a href=\"https://github.com/kainspraveen\">GitHub</a>.",

    /* ── CV page ── */
    "cv.lede":          "Curriculum vitae complet.",
    "cv.education":     "Formation",
    "cv.experience":    "Expérience professionnelle",
    "cv.skills":        "Compétences",
    "cv.udem.degree":   "M.Sc. Informatique, Intelligence artificielle",
    "cv.udem.detail":   "Moyenne 4,2 / 4,3 · Cours : Fondements de l'apprentissage automatique, Science des données, Apprentissage de représentations, Modèles graphiques probabilistes",
    "cv.nitk.degree":   "B.Tech. Technologies de l'information",
    "cv.nitk.detail":   "Cours : Vision par ordinateur, Réseaux de neurones, Apprentissage profond, Algorithmes, Systèmes distribués, Structures de données, Calcul haute performance, Théorie des graphes",
    "cv.crim.title":    "Stagiaire de recherche",
    "cv.crim.detail":   "Travaux sur la génération de modèles CAO fabricables à partir de LLM, sous la supervision de Marc Queudot.",
    "cv.db.assoc.title":    "Associé, Bureau de l'innovation",
    "cv.db.assoc.points":   "<li>Conception et mise à l'échelle d'agents LLM pour l'analyse financière en entreprise, dont un système de questions-réponses documentaire de haute précision doté d'un surlignage en ligne du texte source pour garantir une confiance sans hallucination.</li><li>Direction du développement de <a href='https://youtu.be/SLyuYxBvHhE'>DBLumina</a>, une plateforme stratégique de recherche en IA construite sur Gemini et Vertex AI. Conception de systèmes de recherche hybrides (sémantique/mots-clés) et de cadres d'évaluation automatisés pour les questions-réponses conversationnelles.</li><li>Intégration du score Reciprocal Rank Fusion (RRF) et du reclassement Maximal Marginal Relevance (MMR), accélérant de 50 % la découverte de données et l'efficacité de la recherche pour les analystes.</li><li>Déploiement d'une indexation HNSW pour accélérer considérablement la recherche dans des bases de données vectorielles à grande échelle.</li><li>Conception d'un analyseur de documents multiformat (PDF, DOCX, PPTX) de bout en bout pour des pipelines RAG robustes basés sur Gemini, fusionnant données internes et FactSet pour des analyses de marché en temps réel.</li>",
    "cv.db.senior.title":   "Analyste senior, Bureau de l'innovation",
    "cv.db.senior.points":  "<li>Fine-tuning et instruction-tuning de LLM à poids ouverts via LoRA pour des applications bancaires spécialisées, avec une forte optimisation pour un déploiement infonuagique sécurisé et à faible latence.</li><li>Construction de pipelines RAG de niveau production pour l'analyse du risque de transition et ESG, et mise en place d'un cadre d'évaluation RAG à l'échelle de la banque avec LangChain, LangGraph et MLflow.</li><li>Renforcement de cadres MLOps open source (MLflow, Ludwig) afin de respecter des exigences internes rigoureuses de sécurité et de gouvernance des données.</li><li>Conception d'un système prédictif d'apprentissage automatique (LightGBM, Random Forest) pour prévoir la consommation d'énergie des propriétés résidentielles, soutenant directement les objectifs mondiaux de conformité ESG de la banque.</li>",
    "cv.db.analyst.title":  "Analyste",
    "cv.db.analyst.points": "<li>Réduction de plus de 2 heures du temps de traitement de chaque portefeuille de négociation (trading book) grâce au déploiement d'un modèle prédictif d'apprentissage automatique estimant les temps de calcul attendus.</li><li>Conception d'une architecture de microservices hautement concurrente capable de traiter plus de 1 000 000 d'événements de transaction par jour à faible latence.</li><li>Provisionnement et maintenance d'une grappe de bases de données PostgreSQL sur site à haut débit, avec Docker et OpenShift.</li>",
    "cv.pulse.title":   "Stagiaire en génie logiciel",
    "cv.pulse.points":  "<li>Développement d'un réseau de neurones LSTM profond en TensorFlow pour identifier les comportements anormaux et les menaces internes à partir des journaux d'entreprise, évalué sur le jeu de données CERT.</li><li>Livraison d'une application web Node.js de visualisation centralisée des journaux, accélérant considérablement le débogage pour l'équipe d'ingénierie.</li>",
    "cv.skills.prog":   "<strong>Langages :</strong> Python, C++, Java, Bash",
    "cv.skills.stack":  "<strong>Stack :</strong> GCP, Vertex AI, Docker, Kubernetes, Kubeflow, PyTorch, TensorFlow, LangChain, FastAPI, Scikit-learn, Pandas, Git",
    "cv.skills.soft":   "<strong>Compétences transversales :</strong> Leadership de projet, mentorat, prise de parole en public, collaboration en équipe",

    /* ── Research Questions page ── */
    "questions.lede":              "Des questions auxquelles je pense. Certaines sont peut-être nouvelles, d'autres à approfondir, et certaines sont probablement fausses.",
    "questions.dist.title":        "Apprentissage de distributions efficace en échantillons",
    "questions.dist.desc":         "Dans l'apprentissage d'agent à agent, chaque agent n'a souvent pas accès à la distribution de l'autre.",
    "questions.dist.q1":           "Prenons la distillation en boîte noire, où l'étudiant n'a pas accès à la distribution de l'enseignant. L'apprentissage hors ligne standard sur des données synthétiques générées par l'enseignant fonctionne, mais exige un vaste corpus et ne profite pas du signal dense de la distillation par KL sur les logits, comme dans les méthodes actuelles de <a href='https://arxiv.org/abs/2306.13649'>distillation on-policy</a>.",
    "questions.dist.q2":           "Je veux comprendre la dynamique des méthodes de distillation multi-enseignants comme <a href='https://arxiv.org/abs/2606.30406'>MOPD</a>, comment l'ordre d'entraînement des enseignants peut influencer les capacités apprises et celles qui sont difficiles à apprendre avec la KL inverse, l'<a href='https://arxiv.org/abs/2601.20802'>auto-distillation</a> et la façon dont son entropie est affectée par rapport aux méthodes RLVR et OPD standard, ainsi que les moyens de surmonter ces problèmes.",
    "questions.opp.title":         "Apprentissage conscient de l'adversaire",
    "questions.opp.desc":          "Les humains apprennent en tenant compte de leurs adversaires et excellent dans les interactions sociales. Nous coopérons lorsque c'est nécessaire et agissons de manière égoïste lorsqu'il y a un gain évident, selon nos croyances sur nos adversaires.",
    "questions.opp.q1":            "Les méthodes de façonnement de l'adversaire (opponent shaping) tentent d'y parvenir en façonnant la manière dont l'adversaire prend ses décisions. Le principal problème est que cela exige l'accès à la politique de l'adversaire, ou au moins suffisamment d'hypothèses pour l'amener à coopérer. Je veux explorer des méthodes véritablement conscientes de leurs adversaires, qui infèrent l'« esprit » de l'adversaire.",
    "questions.opp.q2":            "Aborder ce problème sous l'angle de l'inférence probabiliste est très utile. Cela permet de faire le moins d'hypothèses possible et fournit des outils puissants pour comprendre la dynamique de tels systèmes à partir de principes premiers.",
    "questions.opp.q3":            "Je compte poursuivre dans cette direction en modélisant des agents dotés d'une théorie de l'esprit à plusieurs niveaux, afin de mieux comprendre ces dynamiques par l'inférence probabiliste.",
    "questions.pi.title":          "L'inférence probabiliste comme langage commun",
    "questions.pi.desc":           "On peut formuler de nombreuses méthodes d'AR existantes sous l'angle de l'inférence probabiliste.",
    "questions.pi.q1":             "Les politiques softmax découlent des mises à jour de Bellman « douces » (<a href='https://arxiv.org/abs/1805.00909'>Levine, 2018</a>), l'itération de valeur est un passage de messages, et un réseau de politique est un planificateur amorti. Cette perspective donne accès aux outils de la théorie des probabilités pour mieux analyser et comprendre la dynamique de ces systèmes.",
    "questions.pi.q2":             "Vu sous cet angle, le post-entraînement par AR est la politique de référence repondérée par la récompense, ce qui explique pourquoi il tend à se concentrer sur quelques modes.",
    "questions.pi.q3":             "<a href='https://arxiv.org/abs/2406.14662'>AdAlign</a> approxime la politique de l'adversaire en abandonnant la constante de normalisation, qui pourrait peut-être être mieux approximée par des méthodes comme l'échantillonnage de Gibbs ou MCMC.",

    /* ── Footer ── */
    "footer.built":     "Style basé sur le thème <a href=\"https://github.com/clayh53/tufte-jekyll\">Tufte</a> et inspiré du site de <a href=\"https://mnoukhov.github.io\">Michael Noukhovitch</a>",
  }
};

/* ── Core switcher ─────────────────────────────────────────── */
function applyLang(lang) {
  const t = TRANSLATIONS[lang];
  if (!t) return;

  // Update all data-i18n elements
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (t[key] !== undefined) el.innerHTML = t[key];
  });

  // Toggle button label
  const btn = document.getElementById("lang-toggle");
  if (btn) btn.textContent = lang === "en" ? "FR" : "EN";

  // html lang attribute
  document.documentElement.lang = lang;

  localStorage.setItem("lang", lang);
  // Re-typeset math after a language switch (some translations contain LaTeX).
  // Chain onto startup.promise so this never runs concurrently with MathJax's
  // own initial typeset — a concurrent pass corrupts text-node offsets and
  // throws IndexSizeError, aborting rendering on math-heavy pages.
  if (window.MathJax && MathJax.startup && MathJax.startup.promise) {
    MathJax.startup.promise = MathJax.startup.promise
      .then(() => MathJax.typesetPromise())
      .catch(err => console.error("MathJax typeset failed:", err));
  }
}

function toggleLang() {
  const current = localStorage.getItem("lang") || "en";
  applyLang(current === "en" ? "fr" : "en");
}

/* ── Init on page load ──────────────────────────────────────── */
document.addEventListener("DOMContentLoaded", function () {
  const saved = localStorage.getItem("lang") || "en";
  applyLang(saved);

  const btn = document.getElementById("lang-toggle");
  if (btn) btn.addEventListener("click", toggleLang);
});
