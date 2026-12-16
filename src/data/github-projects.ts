/**
 * Projets publics de Kahina sur GitHub, résumés à partir de leurs README.
 * Utilisés par l'assistante Ada. Pour en ajouter un : copier un bloc et l'adapter.
 */
export interface GithubProject {
  id: string;
  title: string;
  repo: string;
  /** Résumé en français : contexte, démarche, outils */
  summary: string;
  summaryEn: string;
  stack: string[];
  /** Mots (sans accents, en minuscules) qui font parler Ada de ce projet */
  keywords: string[];
}

const GITHUB = "https://github.com/KAHINA-ABBAD";

export const githubProjects: GithubProject[] = [
  {
    id: "rosetta",
    title: "Pierre de Rosette",
    repo: `${GITHUB}/Rosetta`,
    summary:
      "Traduction automatique français-anglais par deep learning, sur le corpus Tatoeba. Pipeline de nettoyage et de tokenisation (SentencePiece), modèle encodeur-décodeur avec une architecture GRU et le mécanisme d'attention de Bahdanau, évaluation avec le score BLEU et comparaison RNN / LSTM / GRU et MarianMT, puis une application de démonstration.",
    summaryEn:
      "French-English machine translation with deep learning on the Tatoeba corpus. Cleaning and tokenisation pipeline (SentencePiece), encoder-decoder model with a GRU architecture and Bahdanau attention, BLEU evaluation and comparison of RNN / LSTM / GRU and MarianMT, then a demo application.",
    stack: ["Python", "NLP", "GRU", "Attention de Bahdanau", "SentencePiece", "BLEU"],
    keywords: ["rosetta", "rosette", "traduction", "translation", "traduction automatique", "machine translation", "gru", "bahdanau", "attention", "seq2seq", "encodeur decodeur", "nlp", "tatoeba"],
  },
  {
    id: "place-publique",
    title: "Place Publique",
    repo: `${GITHUB}/place_publique`,
    summary:
      "Comptage automatique des piétons, vélos, trottinettes, tramways et véhicules sur des webcams publiques de Montpellier, pour FlowView (Master 2 Data/IA, La Plateforme_). Toutes les 5 minutes, une image est analysée par un modèle YOLO entraîné sur des images annotées, le résultat est enregistré puis affiché en graphiques dans une application web. Suivi des entraînements avec MLflow, tests automatiques avec pytest et GitHub Actions, lancement avec Docker.",
    summaryEn:
      "Automatic counting of pedestrians, bikes, scooters, trams and vehicles on public webcams in Montpellier, for FlowView (Master's degree, La Plateforme_). Every 5 minutes an image is analysed by a YOLO model trained on annotated images, and the counts are shown as charts in a web app. Training tracked with MLflow, automated tests with pytest and GitHub Actions, run with Docker.",
    stack: ["Python", "YOLO", "OpenCV", "Flask", "MLflow", "SQLite", "Docker", "GitHub Actions"],
    keywords: ["place publique", "yolo", "webcam", "webcams", "computer vision", "vision par ordinateur", "detection d'objets", "comptage", "mlflow", "montpellier", "flowview"],
  },
  {
    id: "fashmatch",
    title: "Croisée des Arts 2026 — FashMatch",
    repo: `${GITHUB}/croisee-des-arts-2026`,
    summary:
      "Projet commun avec des étudiants DPO : reconcevoir une IA générative de recommandation de mode pour la rendre conforme au RGPD et à l'AI Act. Kahina était responsable de la conception technique : justification, schémas avant / après, architecture et cahier des charges. La preuve de concept, sur des profils 100 % synthétiques, a réussi 8 tests de conformité sur 8 et mis en évidence un biais réel du catalogue.",
    summaryEn:
      "Joint project with data protection (DPO) students: redesign a generative AI fashion recommender to comply with the GDPR and the EU AI Act. Kahina led the technical design: justification, before / after diagrams, architecture and specifications. The proof of concept, built on 100% synthetic profiles, passed 8 out of 8 compliance tests and revealed a real bias in the catalogue.",
    stack: ["IA générative", "Architecture", "RGPD", "AI Act"],
    keywords: ["fashmatch", "croisee des arts", "rgpd", "gdpr", "ai act", "conformite", "ethique", "ia responsable", "biais", "dpo", "reglementation"],
  },
  {
    id: "ganisme",
    title: "GANisme",
    repo: `${GITHUB}/ganisme`,
    summary:
      "Génération de tableaux originaux avec un réseau antagoniste génératif (GAN), entraîné sur les peintures de la Web Gallery of Art (plus de 32 000 tableaux). Étude des GAN (DCGAN, WGAN-GP, StyleGAN…), collecte et prétraitement des images, entraînement, évaluation avec les métriques FID et KID, puis déploiement du générateur dans une application Streamlit.",
    summaryEn:
      "Generating original paintings with a Generative Adversarial Network (GAN) trained on the Web Gallery of Art paintings (over 32,000). Literature review of GANs, image scraping and preprocessing, training, evaluation with FID and KID, and deployment of the generator as a Streamlit app.",
    stack: ["Python", "Deep learning", "GAN", "Streamlit"],
    keywords: ["ganisme", "gan", "gans", "generation d'images", "image generation", "peinture", "peintures", "art", "fid"],
  },
  {
    id: "ruban-rose",
    title: "Ruban Rose",
    repo: `${GITHUB}/Rubun-Rose`,
    summary:
      "Projet Octobre Rose : détection automatique du carcinome canalaire invasif (IDC) sur environ 277 000 images histopathologiques, par deep learning. Comparaison de plusieurs architectures (CNN, ResNet, Vision Transformer, Faster R-CNN), optimisation avec Optuna et évaluation adaptée au médical (F1-score, rappel sur la classe IDC, AUC).",
    summaryEn:
      "Pink October project: automatic detection of invasive ductal carcinoma (IDC) on about 277,000 histopathology images with deep learning. Comparison of several architectures (CNN, ResNet, Vision Transformer, Faster R-CNN), tuning with Optuna and medical-grade evaluation (F1-score, IDC recall, AUC).",
    stack: ["Python", "Deep learning", "CNN", "ResNet", "ViT", "Optuna"],
    keywords: ["ruban rose", "octobre rose", "cancer", "sante", "medical", "histopathologie", "idc", "cnn", "resnet", "vit", "vision transformer"],
  },
  {
    id: "sparkle-movie",
    title: "Sparkle Movie",
    repo: `${GITHUB}/sparkle-movie`,
    summary:
      "Moteur de recommandation de films à grande échelle avec Apache Spark, sur le jeu de données MovieLens (matrice très creuse, environ 98 %). Comparaison de plusieurs approches (ALS, filtrage par contenu, KNN) avec RMSE, Precision@10, Recall@10 et NDCG@10 ; le modèle ALS optimisé a été retenu pour le déploiement, avec Docker.",
    summaryEn:
      "Large-scale movie recommendation engine with Apache Spark on the MovieLens dataset (about 98% sparse). Comparison of several approaches (ALS, content-based, KNN) with RMSE, Precision@10, Recall@10 and NDCG@10; the tuned ALS model was kept for deployment, with Docker.",
    stack: ["Python", "PySpark", "ALS", "Docker"],
    keywords: ["sparkle", "spark", "pyspark", "big data", "recommandation", "recommender", "systeme de recommandation", "movielens", "films", "als"],
  },
  {
    id: "incendies",
    title: "Terre, Vent, Feu, Eau, Data",
    repo: `${GITHUB}/terre-vent-feu-eau-data`,
    summary:
      "Prototype d'application sur les feux de forêt en France : cartographie interactive des incendies depuis 1973 (base BDIFF et référentiels INSEE), statistiques, et score de risque par commune et par période grâce à un modèle de machine learning. Application Streamlit multi-onglets.",
    summaryEn:
      "Prototype app on forest fires in France: interactive map of fires since 1973 (BDIFF database and INSEE references), statistics, and a fire risk score per town and period from a machine learning model. Multi-tab Streamlit app.",
    stack: ["Python", "Pandas", "GeoPandas", "Scikit-learn", "SQL", "Streamlit", "Folium"],
    keywords: ["incendie", "incendies", "feux de foret", "feu", "terre vent feu eau", "cartographie", "geopandas", "carte", "climat"],
  },
  {
    id: "handwritten",
    title: "Handwritten Digits",
    repo: `${GITHUB}/Handwritten`,
    summary:
      "Classification de chiffres manuscrits (MNIST) avec des réseaux de neurones MLP et CNN, objectif : moins de 1 % d'erreur. Le modèle est déployé dans une interface web interactive avec Flask.",
    summaryEn:
      "Handwritten digit classification (MNIST) with MLP and CNN neural networks, targeting under 1% error. The model is deployed in an interactive web interface with Flask.",
    stack: ["Python", "Deep learning", "CNN", "Flask"],
    keywords: ["mnist", "chiffres manuscrits", "handwritten", "reseau de neurones", "reseaux de neurones", "neural network", "flask"],
  },
  {
    id: "analyse-ventes",
    title: "Analyse des ventes",
    repo: `${GITHUB}/Analyse-des-ventes`,
    summary:
      "Analyse des ventes d'équipements électroniques pour répondre à des questions business : meilleur mois de vente, produits les plus vendus et pourquoi, meilleures villes, et meilleur moment pour lancer une campagne publicitaire.",
    summaryEn:
      "Sales analysis of electronic equipment to answer business questions: best sales month, best-selling products and why, best cities, and the best time to launch an advertising campaign.",
    stack: ["Python", "Pandas", "Data visualisation"],
    keywords: ["ventes", "analyse des ventes", "sales", "marketing", "campagne publicitaire"],
  },
];

export const githubProfileUrl = GITHUB;
