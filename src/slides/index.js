import { Cover, Plan, Introduction, Interet, Problematique } from './part1'
import { Concepts, FiveWhys, Ishikawa5M, Method, Complementarity } from './part2'
import { Case, WhysApplied, Fishbone, Results } from './part3'
import { Recommendations, Success, Conclusion, Opening, Thanks } from './part4'

export const SECTIONS = [
  null,
  { n: '01', title: 'Introduction' },
  { n: '02', title: 'Cadre théorique et conceptuel' },
  { n: '03', title: 'Analyse pratique et application' },
  { n: '04', title: 'Recommandations et bonnes pratiques' },
  { n: '05', title: 'Conclusion' },
]

/**
 * theme : dark | light | yellow
 * steps : nombre d’étapes supplémentaires (révélations) avant de passer à la slide suivante
 */
export const SLIDES = [
  { id: 'cover', title: 'Détecter et analyser les écarts de planification', section: 0, theme: 'dark', Component: Cover },
  { id: 'plan', title: 'Plan de l’exposé', section: 0, theme: 'light', Component: Plan },
  { id: 'intro', title: 'La planification et ses écarts', section: 1, theme: 'dark', Component: Introduction },
  { id: 'interet', title: 'Intérêt et importance du thème', section: 1, theme: 'light', Component: Interet },
  { id: 'problematique', title: 'Problématique', section: 1, theme: 'yellow', Component: Problematique },
  { id: 'concepts', title: 'Concepts clés', section: 2, theme: 'dark', Component: Concepts },
  { id: '5p', title: 'La méthode des 5 Pourquoi', section: 2, theme: 'light', Component: FiveWhys },
  { id: '5m', title: 'Le diagramme d’Ishikawa — les 5M', section: 2, theme: 'dark', Component: Ishikawa5M },
  { id: 'methode', title: 'Utiliser le diagramme', section: 2, theme: 'light', Component: Method },
  { id: 'complementarite', title: 'Complémentarité des deux méthodes', section: 2, theme: 'yellow', Component: Complementarity },
  { id: 'cas', title: 'Situation concrète', section: 3, theme: 'dark', Component: Case },
  { id: '5p-app', title: 'Application des 5 Pourquoi', section: 3, theme: 'light', Component: WhysApplied, steps: 6 },
  { id: 'ishikawa-app', title: 'Application du diagramme d’Ishikawa', section: 3, theme: 'dark', Component: Fishbone, steps: 5 },
  { id: 'resultats', title: 'Résultats de l’analyse', section: 3, theme: 'yellow', Component: Results },
  { id: 'reco', title: 'Recommandations', section: 4, theme: 'dark', Component: Recommendations },
  { id: 'reussite', title: 'Facteurs de réussite', section: 4, theme: 'light', Component: Success },
  { id: 'conclusion', title: 'Conclusion', section: 5, theme: 'light', Component: Conclusion },
  { id: 'ouverture', title: 'Ouverture', section: 5, theme: 'dark', Component: Opening },
  { id: 'merci', title: 'Merci pour votre attention', section: 5, theme: 'yellow', Component: Thanks },
]
