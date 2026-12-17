// Plain-language pregnancy glossary core (EN/PT/ES), zero dependencies.
export type Lang = "en" | "pt" | "es";
export interface Entry {
  id: string;
  term: Record<Lang, string>;
  aliases: string[];
  plain: Record<Lang, string>;
  example: Record<Lang, string>;
  ask: Record<Lang, string>;
}
export const GLOSSARY: Entry[] = [
 {
  "id": "ultrasound",
  "term": {
   "en": "ultrasound",
   "pt": "ultrassom",
   "es": "ecografía"
  },
  "aliases": [
   "ultrasound",
   "ultrassom",
   "ecografia",
   "ecografía",
   "ultrasonido",
   "scan"
  ],
  "plain": {
   "en": "A painless exam that uses sound waves to make pictures of the baby inside the belly. No radiation is involved.",
   "pt": "Um exame indolor que usa ondas de som para fazer imagens do bebê dentro da barriga. Não envolve radiação.",
   "es": "Un examen indoloro que usa ondas de sonido para crear imágenes del bebé dentro del vientre. No usa radiación."
  },
  "example": {
   "en": "Like sonar on a boat: echoes come back and the machine draws what it 'hears'.",
   "pt": "Como o sonar de um barco: os ecos voltam e a máquina desenha o que 'ouve'.",
   "es": "Como el sonar de un barco: los ecos vuelven y la máquina dibuja lo que 'escucha'."
  },
  "ask": {
   "en": "Ask your professional what each scan is for and what the measurements mean for you.",
   "pt": "Pergunte ao profissional para que serve cada ultrassom e o que as medidas significam para você.",
   "es": "Pregunta a tu profesional para qué sirve cada ecografía y qué significan las medidas para ti."
  }
 },
 {
  "id": "trimester",
  "term": {
   "en": "trimester",
   "pt": "trimestre",
   "es": "trimestre"
  },
  "aliases": [
   "trimester",
   "trimestre"
  ],
  "plain": {
   "en": "Pregnancy is divided into three parts of about three months each: first, second and third trimester.",
   "pt": "A gestação é dividida em três partes de cerca de três meses cada: primeiro, segundo e terceiro trimestre.",
   "es": "El embarazo se divide en tres partes de unos tres meses cada una: primer, segundo y tercer trimestre."
  },
  "example": {
   "en": "Week 24 is in the second trimester, often the most comfortable phase.",
   "pt": "A semana 24 fica no segundo trimestre, muitas vezes a fase mais confortável.",
   "es": "La semana 24 está en el segundo trimestre, a menudo la fase más cómoda."
  },
  "ask": {
   "en": "Ask which exams and vaccines are due in each trimester.",
   "pt": "Pergunte quais exames e vacinas cabem em cada trimestre.",
   "es": "Pregunta qué exámenes y vacunas corresponden en cada trimestre."
  }
 },
 {
  "id": "placenta",
  "term": {
   "en": "placenta",
   "pt": "placenta",
   "es": "placenta"
  },
  "aliases": [
   "placenta"
  ],
  "plain": {
   "en": "A temporary organ that grows in the uterus and passes oxygen and food from you to the baby through the cord.",
   "pt": "Um órgão temporário que cresce no útero e passa oxigênio e alimento de você para o bebê pelo cordão.",
   "es": "Un órgano temporal que crece en el útero y pasa oxígeno y alimento de ti al bebé por el cordón."
  },
  "example": {
   "en": "Think of it as the baby's kitchen and breathing filter in one.",
   "pt": "Pense nela como a cozinha e o filtro de respiração do bebê, tudo junto.",
   "es": "Piensa en ella como la cocina y el filtro de respiración del bebé, todo en uno."
  },
  "ask": {
   "en": "If a scan mentions placenta position, ask what follow-up is planned.",
   "pt": "Se um exame mencionar a posição da placenta, pergunte qual acompanhamento está planejado.",
   "es": "Si una ecografía menciona la posición de la placenta, pregunta qué seguimiento está previsto."
  }
 },
 {
  "id": "contractions",
  "term": {
   "en": "contractions",
   "pt": "contrações",
   "es": "contracciones"
  },
  "aliases": [
   "contractions",
   "contracoes",
   "contrações",
   "contracciones",
   "contraction"
  ],
  "plain": {
   "en": "The uterus tightening and relaxing. Practice ones are irregular; labor ones become regular, stronger and closer together.",
   "pt": "O útero apertando e relaxando. As de treino são irregulares; as do parto ficam regulares, mais fortes e mais próximas.",
   "es": "El útero apretándose y relajándose. Las de práctica son irregulares; las del parto se vuelven regulares, más fuertes y más seguidas."
  },
  "example": {
   "en": "Like a wave that rises, peaks and fades — timing the waves helps tell them apart.",
   "pt": "Como uma onda que sobe, chega ao pico e some — cronometrar as ondas ajuda a diferenciá-las.",
   "es": "Como una ola que sube, llega al pico y se va — cronometrar las olas ayuda a distinguirlas."
  },
  "ask": {
   "en": "Before week 37, regular painful contractions deserve a prompt call to your professional.",
   "pt": "Antes da semana 37, contrações regulares e dolorosas merecem uma ligação rápida ao profissional.",
   "es": "Antes de la semana 37, las contracciones regulares y dolorosas merecen una llamada rápida a tu profesional."
  }
 },
 {
  "id": "folic-acid",
  "term": {
   "en": "folic acid",
   "pt": "ácido fólico",
   "es": "ácido fólico"
  },
  "aliases": [
   "folic acid",
   "acido folico",
   "ácido fólico",
   "folato",
   "folate"
  ],
  "plain": {
   "en": "A B vitamin that helps the baby's brain and spine form well, especially in the first weeks.",
   "pt": "Uma vitamina do complexo B que ajuda o cérebro e a coluna do bebê a se formarem bem, sobretudo nas primeiras semanas.",
   "es": "Una vitamina del grupo B que ayuda a que el cerebro y la columna del bebé se formen bien, sobre todo en las primeras semanas."
  },
  "example": {
   "en": "It is in leafy greens and beans, and often also in a daily supplement.",
   "pt": "Está em folhas verdes e feijões, e muitas vezes também num suplemento diário.",
   "es": "Está en hojas verdes y legumbres, y a menudo también en un suplemento diario."
  },
  "ask": {
   "en": "Ask your professional the right dose for you; do not self-prescribe.",
   "pt": "Pergunte ao profissional a dose certa para você; não se automedique.",
   "es": "Pregunta a tu profesional la dosis adecuada para ti; no te automediques."
  }
 },
 {
  "id": "due-date",
  "term": {
   "en": "due date",
   "pt": "data prevista",
   "es": "fecha probable"
  },
  "aliases": [
   "due date",
   "data prevista",
   "fecha probable",
   "dpp",
   "due",
   "parto previsto"
  ],
  "plain": {
   "en": "The estimated day the baby completes 40 weeks. It is an estimate: most babies arrive within two weeks before or after.",
   "pt": "O dia estimado em que o bebê completa 40 semanas. É uma estimativa: a maioria nasce até duas semanas antes ou depois.",
   "es": "El día estimado en que el bebé cumple 40 semanas. Es una estimación: la mayoría nace hasta dos semanas antes o después."
  },
  "example": {
   "en": "A due date of 10 March means 'around then', not an appointment with the baby.",
   "pt": "Uma data prevista de 10 de março quer dizer 'por volta daí', não um compromisso com o bebê.",
   "es": "Una fecha probable del 10 de marzo significa 'hacia entonces', no una cita con el bebé."
  },
  "ask": {
   "en": "Ask how your due date was calculated and when it might be revised.",
   "pt": "Pergunte como sua data prevista foi calculada e quando ela pode ser revisada.",
   "es": "Pregunta cómo se calculó tu fecha probable y cuándo podría revisarse."
  }
 },
 {
  "id": "prenatal",
  "term": {
   "en": "prenatal care",
   "pt": "pré-natal",
   "es": "control prenatal"
  },
  "aliases": [
   "prenatal",
   "pre-natal",
   "pré-natal",
   "control prenatal",
   "prenatal care"
  ],
  "plain": {
   "en": "The regular check-ups during pregnancy: blood pressure, weight, baby's heartbeat, exams and vaccines.",
   "pt": "As consultas regulares durante a gestação: pressão, peso, batimentos do bebê, exames e vacinas.",
   "es": "Las revisiones regulares durante el embarazo: presión, peso, latidos del bebé, exámenes y vacunas."
  },
  "example": {
   "en": "Like scheduled pit stops that keep the whole journey safer.",
   "pt": "Como paradas programadas que deixam a viagem inteira mais segura.",
   "es": "Como paradas programadas que hacen todo el viaje más seguro."
  },
  "ask": {
   "en": "Keep every appointment; ask what each exam is for.",
   "pt": "Não falte às consultas; pergunte para que serve cada exame.",
   "es": "No faltes a las citas; pregunta para qué sirve cada examen."
  }
 },
 {
  "id": "cervix",
  "term": {
   "en": "cervix",
   "pt": "colo do útero",
   "es": "cuello uterino"
  },
  "aliases": [
   "cervix",
   "colo do utero",
   "colo do útero",
   "cuello uterino",
   "cervix uterino"
  ],
  "plain": {
   "en": "The lower, narrow part of the uterus. It stays closed during pregnancy and opens during labor.",
   "pt": "A parte inferior e estreita do útero. Fica fechada durante a gestação e se abre no parto.",
   "es": "La parte inferior y estrecha del útero. Permanece cerrada durante el embarazo y se abre en el parto."
  },
  "example": {
   "en": "Like a door that only opens when it is time for the baby to pass.",
   "pt": "Como uma porta que só abre quando chega a hora de o bebê passar.",
   "es": "Como una puerta que solo se abre cuando llega la hora de que pase el bebé."
  },
  "ask": {
   "en": "If an exam mentions a short cervix, ask about follow-up and rest guidance.",
   "pt": "Se um exame mencionar colo curto, pergunte sobre acompanhamento e orientações de repouso.",
   "es": "Si un examen menciona cuello corto, pregunta por el seguimiento y las indicaciones de reposo."
  }
 }
];

export function normalize(s: string): string {
  return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
}

export interface Explanation {
  term: string;
  also_known: string;
  plain: string;
  example: string;
  when_to_ask: string;
  lang: Lang;
}

const WEEK_TEXT: Record<Lang, (w: number, t: number) => string> = {
  en: (w, t) => "Week " + w + " is in trimester " + t + " of pregnancy. Keep prenatal appointments and note questions for your professional.",
  pt: (w, t) => "A semana " + w + " fica no trimestre " + t + " da gestação. Mantenha as consultas do pré-natal e anote perguntas para o profissional.",
  es: (w, t) => "La semana " + w + " está en el trimestre " + t + " del embarazo. Mantén las citas prenatales y anota preguntas para tu profesional.",
};
const WEEK_EXAMPLE: Record<Lang, string> = {
  en: "Sizes and symptoms vary a lot from person to person; comparisons are only a rough guide.",
  pt: "Tamanhos e sintomas variam muito de pessoa para pessoa; comparações são só uma referência aproximada.",
  es: "Los tamaños y síntomas varían mucho entre personas; las comparaciones son solo una guía aproximada.",
};
const WEEK_ASK: Record<Lang, string> = {
  en: "Pain, bleeding, fever or reduced baby movement: contact your obstetrician or health professional promptly.",
  pt: "Dor, sangramento, febre ou redução dos movimentos do bebê: fale com seu obstetra ou profissional de saúde sem demora.",
  es: "Dolor, sangrado, fiebre o reducción de los movimientos del bebé: contacta a tu obstetra o profesional de la salud sin demora.",
};

export function explain(query: string, lang: Lang = "en"): Explanation {
  const q = normalize(String(query ?? ""));
  if (!q) throw new Error("empty term");
  const asWeek = /^\d{1,2}$/.test(q) ? Number(q) : NaN;
  if (!Number.isNaN(asWeek)) {
    if (asWeek < 1 || asWeek > 42) throw new Error("week must be 1-42");
    const trimester = asWeek >= 28 ? 3 : asWeek >= 14 ? 2 : 1;
    const label = { en: "week", pt: "semana", es: "semana" }[lang] + " " + asWeek;
    return { term: label, also_known: "trimester " + trimester, plain: WEEK_TEXT[lang](asWeek, trimester),
      example: WEEK_EXAMPLE[lang], when_to_ask: WEEK_ASK[lang], lang };
  }
  const found = GLOSSARY.find((e) => e.aliases.some((al) => normalize(al) === q) ||
    (["en", "pt", "es"] as Lang[]).some((l) => normalize(e.term[l]) === q));
  if (!found) throw new Error("term not in glossary: " + query);
  const others = (["en", "pt", "es"] as Lang[]).filter((l) => l !== lang).map((l) => found.term[l]).join(" · ");
  return { term: found.term[lang], also_known: others, plain: found.plain[lang],
    example: found.example[lang], when_to_ask: found.ask[lang], lang };
}

export function demo(lang: Lang = "en"): Explanation {
  return explain("ultrasound", lang);
}

export function demoText(lang: Lang = "en"): string {
  const title = { en: "Pregnancy Guide", pt: "Guia de Gestantes", es: "Guía de Embarazo" }[lang];
  const d = demo(lang);
  return "ARA 1161 — " + title + " (demo, 2026-12-17)\n" +
    d.term + ": " + d.plain + "\n" + d.example + "\n" + d.when_to_ask + "\n" +
    GLOSSARY.length + " terms · EN/PT/ES\n";
}
