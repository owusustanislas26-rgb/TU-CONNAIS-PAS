
export type QuestionType = 'qcm' | 'multiple' | 'true-false';

export interface Question {
  id: string;
  category: string;
  difficulty: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  type: QuestionType;
  question: string;
  answers: string[];
  correctAnswers: number[];
  explanation: string;
  points: number;
}

export const questions: Question[] = [
  {
    id: 'CI001',
    category: 'Culture ivoirienne',
    difficulty: 1,
    type: 'qcm',
    question: 'Quelle est la capitale politique de la Côte d’Ivoire ?',
    answers: ['Abidjan', 'Yamoussoukro', 'Bouaké', 'Korhogo'],
    correctAnswers: [1],
    explanation: 'Yamoussoukro est la capitale politique et administrative de la Côte d’Ivoire.',
    points: 10
  },
  {
    id: 'CI002',
    category: 'Culture ivoirienne',
    difficulty: 1,
    type: 'qcm',
    question: 'Quelles sont les couleurs du drapeau ivoirien ?',
    answers: ['Vert, blanc, orange', 'Orange, blanc, vert', 'Rouge, jaune, vert', 'Bleu, blanc, rouge'],
    correctAnswers: [0],
    explanation: 'Le drapeau ivoirien est composé de trois bandes verticales : orange, blanc et vert, de gauche à droite.',
    points: 10
  },
  {
    id: 'CI003',
    category: 'Culture ivoirienne',
    difficulty: 2,
    type: 'qcm',
    question: 'Quel océan borde la Côte d’Ivoire au sud ?',
    answers: ['Océan Indien', 'Océan Pacifique', 'Océan Atlantique', 'Océan Arctique'],
    correctAnswers: [2],
    explanation: 'La Côte d’Ivoire possède une façade maritime sur le golfe de Guinée, dans l’océan Atlantique.',
    points: 15
  },
  {
    id: 'NO001',
    category: 'Nouchi',
    difficulty: 1,
    type: 'qcm',
    question: 'En Nouchi, que signifie généralement « yako » ?',
    answers: ['Félicitations', 'Bon courage / compassion', 'Au revoir', 'Merci beaucoup'],
    correctAnswers: [1],
    explanation: '« Yako » est une expression utilisée pour témoigner de la compassion ou encourager une personne qui traverse une difficulté.',
    points: 10
  },
  {
    id: 'NO002',
    category: 'Nouchi',
    difficulty: 2,
    type: 'qcm',
    question: 'Dans le langage populaire ivoirien, que signifie souvent « gbê » ?',
    answers: ['La vérité', 'La richesse', 'La nourriture', 'La vitesse'],
    correctAnswers: [0],
    explanation: '« Gbê » est employé pour désigner la vérité ou quelque chose de vrai.',
    points: 15
  },
  {
    id: 'MU001',
    category: 'Musique',
    difficulty: 1,
    type: 'qcm',
    question: 'Quel genre musical est fortement associé à la Côte d’Ivoire ?',
    answers: ['Coupé-décalé', 'Flamenco', 'Tango', 'Country'],
    correctAnswers: [0],
    explanation: 'Le coupé-décalé est un genre musical et une danse popularisés en Côte d’Ivoire.',
    points: 10
  },
  {
    id: 'FO001',
    category: 'Football',
    difficulty: 1,
    type: 'qcm',
    question: 'Comment surnomme-t-on l’équipe nationale masculine de football de Côte d’Ivoire ?',
    answers: ['Les Lions', 'Les Éléphants', 'Les Aigles', 'Les Panthères'],
    correctAnswers: [1],
    explanation: 'L’équipe nationale masculine de football de Côte d’Ivoire est surnommée les Éléphants.',
    points: 10
  },
  {
    id: 'HI001',
    category: 'Histoire',
    difficulty: 1,
    type: 'qcm',
    question: 'En quelle année la Côte d’Ivoire a-t-elle obtenu son indépendance ?',
    answers: ['1958', '1960', '1965', '1970'],
    correctAnswers: [1],
    explanation: 'La Côte d’Ivoire a obtenu son indépendance le 7 août 1960.',
    points: 10
  },
  {
    id: 'GA001',
    category: 'Gastronomie',
    difficulty: 1,
    type: 'qcm',
    question: 'Quel plat ivoirien est préparé principalement avec du manioc fermenté ?',
    answers: ['Attiéké', 'Foutou banane', 'Alloco', 'Kedjenou'],
    correctAnswers: [0],
    explanation: 'L’attiéké est une spécialité ivoirienne préparée à partir de manioc fermenté et transformé en semoule.',
    points: 10
  },
  {
    id: 'GE001',
    category: 'Généralités',
    difficulty: 1,
    type: 'true-false',
    question: 'La Côte d’Ivoire se trouve en Afrique de l’Ouest.',
    answers: ['Vrai', 'Faux'],
    correctAnswers: [0],
    explanation: 'La Côte d’Ivoire est un pays situé en Afrique de l’Ouest.',
    points: 10
  },
  {
    id: 'NO003',
    category: 'Nouchi',
    difficulty: 3,
    type: 'multiple',
    question: 'Quelles expressions sont associées au langage populaire ivoirien ?',
    answers: ['Yako', 'Gbê', 'Expressions locales utilisées dans la rue', 'Hola'],
    correctAnswers: [0, 1, 2],
    explanation: 'Le Nouchi est vivant et évolutif. Il mélange notamment le français, des langues ivoiriennes et des expressions populaires.',
    points: 20
  }
];
