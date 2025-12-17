// Structure des clusters de contenu pour la stratégie SEO

export interface ContentCluster {
  id: string;
  pillarPage: {
    title: string;
    slug: string;
    description: string;
  };
  satelliteArticles: {
    title: string;
    slug: string;
    focusKeyword: string;
  }[];
}

export const CONTENT_CLUSTERS: ContentCluster[] = [
  {
    id: "cluster-memoire",
    pillarPage: {
      title: "Guide complet pour rédiger un mémoire universitaire",
      slug: "guide-redaction-memoire-complet",
      description: "La ressource ultime pour structurer, rédiger et valider votre mémoire de fin d'études."
    },
    satelliteArticles: [
      {
        title: "Rédiger une problématique efficace",
        slug: "comment-rediger-problematique-memoire",
        focusKeyword: "problématique mémoire"
      },
      {
        title: "Construire une revue de littérature solide",
        slug: "guide-revue-litterature-academique",
        focusKeyword: "revue de littérature"
      },
      {
        title: "Méthodologie de recherche : guide rapide",
        slug: "choisir-methodologie-recherche",
        focusKeyword: "méthodologie recherche"
      },
      {
        title: "Les erreurs courantes dans les mémoires",
        slug: "erreurs-a-eviter-memoire",
        focusKeyword: "erreurs mémoire"
      }
    ]
  },
  {
    id: "cluster-these",
    pillarPage: {
      title: "Guide complet pour réussir une thèse de doctorat",
      slug: "reussir-these-doctorat-guide",
      description: "Accompagnement doctoral : de la proposition de sujet à la soutenance."
    },
    satelliteArticles: [
      {
        title: "Comment définir une hypothèse scientifique",
        slug: "definir-hypothese-recherche",
        focusKeyword: "hypothèse scientifique"
      },
      {
        title: "Collecte et analyse de données au niveau PhD",
        slug: "analyse-donnees-these-doctorat",
        focusKeyword: "analyse données thèse"
      },
      {
        title: "Organisation d’un manuscrit de thèse",
        slug: "structure-plan-these",
        focusKeyword: "plan de thèse"
      },
      {
        title: "Préparer et réussir sa soutenance de thèse",
        slug: "conseils-soutenance-these",
        focusKeyword: "soutenance thèse"
      }
    ]
  },
  {
    id: "cluster-analyse",
    pillarPage: {
      title: "Introduction complète à l’analyse de données pour travaux académiques",
      slug: "guide-analyse-donnees-memoire",
      description: "Maîtrisez l'analyse statistique et qualitative pour vos travaux universitaires."
    },
    satelliteArticles: [
      {
        title: "Comprendre les tests statistiques",
        slug: "comprendre-tests-statistiques-spss",
        focusKeyword: "tests statistiques mémoire"
      },
      {
        title: "Comment choisir la méthode de collecte de données",
        slug: "methode-collecte-donnees-qualitatif-quantitatif",
        focusKeyword: "collecte de données"
      },
      {
        title: "Nettoyage et préparation des données",
        slug: "nettoyage-donnees-analyse",
        focusKeyword: "préparation données"
      },
      {
        title: "Interprétation des résultats dans un mémoire",
        slug: "interpreter-resultats-memoire",
        focusKeyword: "interprétation résultats"
      }
    ]
  }
];