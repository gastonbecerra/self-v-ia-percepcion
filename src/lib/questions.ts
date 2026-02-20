export type Question = {
  id: string;
  text: string;
  isReversed?: boolean;
};

export const TIPI_QUESTIONS: Question[] = [
  { id: 'tipi_1', text: 'Extrovertido/a, entusiasta.' },
  { id: 'tipi_2', text: 'Crítico/a, discutidor/a.', isReversed: true },
  { id: 'tipi_3', text: 'Confiable, auto-disciplinado/a.' },
  { id: 'tipi_4', text: 'Ansioso/a, fácil de molestar.', isReversed: true },
  { id: 'tipi_5', text: 'Abierto/a a nuevas experiencias, complejo/a.' },
  { id: 'tipi_6', text: 'Reservado/a, callado/a.', isReversed: true },
  { id: 'tipi_7', text: 'Comprensivo/a, cálido/a.' },
  { id: 'tipi_8', text: 'Desorganizado/a, descuidado/a.', isReversed: true },
  { id: 'tipi_9', text: 'Tranquilo/a, emocionalmente estable.' },
  { id: 'tipi_10', text: 'Convencional, poco creativo/a.', isReversed: true },
];

export const RSE_QUESTIONS: Question[] = [
  { id: 'rse_1', text: 'Siento que soy una persona digna de aprecio, al menos en igual medida que los demás.' },
  { id: 'rse_2', text: 'Estoy convencido/a de que tengo buenas cualidades.' },
  { id: 'rse_3', text: 'Soy capaz de hacer las cosas tan bien como la mayoría de la gente.' },
  { id: 'rse_4', text: 'Tengo una actitud positiva hacia mí mismo/a.' },
  { id: 'rse_5', text: 'En general, estoy satisfecho/a conmigo mismo/a.' },
  { id: 'rse_6', text: 'Siento que no tengo mucho de lo que enorgullecerme.', isReversed: true },
  { id: 'rse_7', text: 'En general, me inclino a pensar que soy un/a fracasado/a.', isReversed: true },
  { id: 'rse_8', text: 'Me gustaría tener más respeto por mí mismo/a.', isReversed: true },
  { id: 'rse_9', text: 'A veces creo que no soy bueno/a para nada.', isReversed: true },
  { id: 'rse_10', text: 'A veces me siento inútil.', isReversed: true },
];

export const LIKERT_SCALE_OPTIONS = [
    { value: '1', label: 'Totalmente en desacuerdo' },
    { value: '2', label: 'En desacuerdo' },
    { value: '3', label: 'Neutral' },
    { value: '4', label: 'De acuerdo' },
    { value: '5', label: 'Totalmente de acuerdo' },
];
