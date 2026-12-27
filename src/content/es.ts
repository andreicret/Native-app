import type { Lesson } from "./types";

export const es: Lesson[] = [
  {
    id: "es-cafe", lang: "es", level: "A1", topic: "Mâncare și băutură", scene: "cafe",
    title: "La cafenea", summary: "Comanzi o cafea, întrebi cât costă și plătești.",
    canDo: "să comanzi la cafenea în spaniolă",
    parts: [
      {
        title: "Comanda",
        lines: [
          { who: "b", text: "¡Hola, buenos días! ¿Qué le pongo?", ro: "Bună ziua! Ce să vă servesc?" },
          { who: "a", text: "Buenos días. Quería un café con leche, por favor.", ro: "Bună ziua. Aș dori o cafea cu lapte, vă rog." },
          { who: "b", text: "Muy bien. ¿Algo de comer?", ro: "Foarte bine. Ceva de mâncare?" },
          { who: "a", text: "Sí, una tostada con tomate, por favor.", ro: "Da, o felie de pâine prăjită cu roșii, vă rog." },
        ],
        quiz: { question: "Ce bea clientul?", options: ["Cafea cu lapte", "Ceai", "Suc de portocale"], answer: "Cafea cu lapte" },
      },
      {
        title: "Plata",
        lines: [
          { who: "b", text: "¿Para tomar aquí o para llevar?", ro: "Pentru aici sau la pachet?" },
          { who: "a", text: "Para tomar aquí, gracias. ¿Cuánto es?", ro: "Pentru aici, mulțumesc. Cât costă?" },
          { who: "b", text: "Son cuatro euros con cincuenta.", ro: "Patru euro și cincizeci." },
          { who: "a", text: "¿Puedo pagar con tarjeta?", ro: "Pot plăti cu cardul?" },
          { who: "b", text: "Claro. Aquí tiene el recibo.", ro: "Desigur. Poftiți bonul." },
        ],
        quiz: { question: "Cât costă comanda?", options: ["4,50 €", "5,40 €", "14 €"], answer: "4,50 €" },
      },
    ],
    exercises: [
      { type: "choice", skill: "Vocabular", sentence: "Aquí tiene el ___.", ro: "Poftiți bonul.", options: ["recibo", "café", "zumo", "vaso", "camarero"], answer: "recibo", explain: "„El recibo” este bonul. Vei auzi des și „el ticket” sau „la cuenta” (nota de plată).", context: [1, 4] },
      { type: "choice", skill: "Gramatică", sentence: "Quería un café ___ leche, por favor.", ro: "Aș dori o cafea cu lapte, vă rog.", options: ["con", "de", "en", "por", "sin"], answer: "con", explain: "„Con” înseamnă cu, iar „sin” înseamnă fără.", context: [0, 1] },
      { type: "verb", skill: "Gramatică", sentence: "Yo ___ un café, por favor.", verb: "querer, forma politicoasă la imperfect", ro: "Aș dori o cafea, vă rog.", answers: ["quería", "queria"], explain: "„Quería” este forma politicoasă. „Quiero” înseamnă „vreau”.", context: [0, 1] },
      { type: "order", skill: "Propoziții", tokens: ["Quería", "un café", "y", "una tostada", "por favor"], ro: "Aș dori o cafea și o felie de pâine prăjită, vă rog.", answers: ["Quería un café y una tostada por favor", "Quería una tostada y un café por favor"], explain: "Subiectul „yo” lipsește de obicei, pentru că verbul îl arată deja.", context: [0, 1] },
    ],
    speaking: {
      partner: "Barista", task: "Comandă o băutură, întreabă cât costă și spune cum plătești.",
      turns: [
        { says: "¡Hola, buenos días! ¿Qué le pongo?", ro: "Bună ziua! Ce să vă servesc?", needs: [{ label: "ce vrei să bei", any: ["café", "cortado", "té", "zumo", "agua", "chocolate", "capuchino", "cappuccino", "leche", "cerveza"] }, { label: "o formulă politicoasă", any: ["por favor", "quería", "quisiera", "me gustaría", "me pone", "podría"] }], hint: "Începe cu „Quería…”", model: "Quería un café con leche, por favor.", modelRo: "Aș dori o cafea cu lapte, vă rog." },
        { says: "Muy bien. ¿Algo de comer?", ro: "Foarte bine. Ceva de mâncare?", needs: [{ label: "dacă vrei ceva de mâncare", any: ["sí", "no", "tostada", "cruasán", "croissant", "bocadillo", "tarta", "nada", "solo"] }], hint: "„Sí, una…” sau „No, gracias”.", model: "Sí, una tostada, por favor.", modelRo: "Da, o felie de pâine prăjită, vă rog." },
        { says: "Perfecto. ¿Algo más?", ro: "Perfect. Altceva?", needs: [{ label: "întrebarea despre preț", any: ["cuánto", "precio", "cuesta", "cuenta"] }], hint: "Mai ai de aflat prețul: „¿Cuánto…?”", model: "No, gracias. ¿Cuánto es?", modelRo: "Nu, mulțumesc. Cât costă?" },
        { says: "Son cuatro euros con cincuenta. ¿Cómo va a pagar?", ro: "Patru euro și cincizeci. Cum plătiți?", needs: [{ label: "cum plătești", any: ["tarjeta", "efectivo", "móvil"] }], hint: "„Con tarjeta” sau „en efectivo”.", model: "Con tarjeta, por favor.", modelRo: "Cu cardul, vă rog." },
      ],
      closing: "¡Gracias! Aquí tiene el recibo. ¡Que tenga un buen día!", closingRo: "Mulțumesc! Poftiți bonul. O zi bună!",
      slips: [
        { find: /\b(yo )?quiero\b/, better: "Quería…", why: "„Quiero” poate suna direct; „quería” este mai politicos." },
        { find: /\bcuanto cuestas\b/, better: "¿Cuánto cuesta?", why: "„Cuestas” este forma pentru „tu”." },
      ],
    },
    words: [{ word: "el recibo", ro: "bonul" }, { word: "para llevar", ro: "la pachet" }, { word: "la tostada", ro: "felia de pâine prăjită" }, { word: "¿cuánto es?", ro: "cât costă?" }],
  },
  {
    id: "es-people", lang: "es", level: "A1", topic: "Viața de zi cu zi", scene: "street",
    title: "Faci cunoștință", summary: "Te prezinți, spui de unde ești și ce îți place.",
    canDo: "să faci cunoștință cu cineva în spaniolă",
    parts: [
      {
        title: "Prezentarea",
        lines: [
          { who: "b", text: "¡Hola! Soy Lucía. ¿Cómo te llamas?", ro: "Bună! Eu sunt Lucía. Cum te cheamă?" },
          { who: "a", text: "¡Hola, Lucía! Me llamo Alex. Mucho gusto.", ro: "Bună, Lucía! Mă cheamă Alex. Îmi pare bine." },
          { who: "b", text: "Igualmente. ¿De dónde eres?", ro: "La fel. De unde ești?" },
          { who: "a", text: "Soy de Rumanía.", ro: "Sunt din România." },
        ],
        quiz: { question: "De unde este Alex?", options: ["Din România", "Din Spania", "Din Mexic"], answer: "Din România" },
      },
      {
        title: "Timpul liber",
        lines: [
          { who: "b", text: "¿Qué haces aquí en Sevilla?", ro: "Ce faci aici, la Sevilla?" },
          { who: "a", text: "Estudio informática en la universidad. ¿Y tú?", ro: "Studiez informatica la universitate. Dar tu?" },
          { who: "b", text: "Trabajo en una librería. ¿Qué te gusta hacer en tu tiempo libre?", ro: "Lucrez într-o librărie. Ce îți place să faci în timpul liber?" },
          { who: "a", text: "Me gusta escuchar música y viajar.", ro: "Îmi place să ascult muzică și să călătoresc." },
        ],
        quiz: { question: "Unde lucrează Lucía?", options: ["Într-o librărie", "Într-o bibliotecă", "La universitate"], answer: "Într-o librărie" },
      },
    ],
    exercises: [
      { type: "choice", skill: "Vocabular", sentence: "Trabajo en una ___.", ro: "Lucrez într-o librărie.", options: ["librería", "biblioteca", "farmacia", "oficina", "escuela"], answer: "librería", explain: "„La librería” este librăria. Biblioteca se numește „la biblioteca”.", context: [1, 2] },
      { type: "choice", skill: "Gramatică", sentence: "Soy ___ Rumanía.", ro: "Sunt din România.", options: ["de", "en", "a", "por", "con"], answer: "de", explain: "Originea se exprimă cu „ser de”.", context: [0, 3] },
      { type: "verb", skill: "Gramatică", sentence: "¿Cómo te ___?", verb: "llamarse", ro: "Cum te cheamă?", answers: ["llamas"], explain: "La „tú”, verbele în -ar se termină în -as.", context: [0, 0] },
      { type: "order", skill: "Propoziții", tokens: ["Me gusta", "escuchar", "música", "y", "viajar"], ro: "Îmi place să ascult muzică și să călătoresc.", answers: ["Me gusta escuchar música y viajar", "Me gusta viajar y escuchar música"], explain: "După „me gusta” verbul rămâne la infinitiv.", context: [1, 3] },
    ],
    speaking: {
      partner: "Lucía", task: "Prezintă-te, spune de unde ești, ce faci aici și ce îți place.",
      turns: [
        { says: "¡Hola! Soy Lucía. ¿Cómo te llamas?", ro: "Bună! Eu sunt Lucía. Cum te cheamă?", needs: [{ label: "cum te cheamă", any: ["me llamo", "soy", "mi nombre"] }], hint: "„Me llamo…” și numele tău.", model: "¡Hola! Me llamo Alex. Mucho gusto.", modelRo: "Bună! Mă cheamă Alex. Îmi pare bine." },
        { says: "¡Mucho gusto! ¿De dónde eres?", ro: "Îmi pare bine! De unde ești?", needs: [{ label: "de unde ești", any: ["soy de", "vengo de", "rumanía", "moldavia", "rumano", "rumana"] }], hint: "„Soy de…”", model: "Soy de Rumanía.", modelRo: "Sunt din România." },
        { says: "¡Qué bien! ¿Y qué haces aquí?", ro: "Ce bine! Și ce faci aici?", needs: [{ label: "ce faci aici", any: ["estudio", "trabajo", "vacaciones", "aprendo", "visito", "viajo", "estudiante", "estoy"] }], hint: "„Estudio…” sau „Trabajo…”", model: "Estudio informática en la universidad.", modelRo: "Studiez informatica la universitate." },
        { says: "¡Qué interesante! ¿Qué te gusta hacer en tu tiempo libre?", ro: "Ce interesant! Ce îți place să faci în timpul liber?", needs: [{ label: "ce îți place să faci", any: ["me gusta", "me gustan", "me encanta", "juego", "leo", "escucho", "deporte", "música", "viajar", "cocinar", "leer"] }], hint: "„Me gusta” + verb la infinitiv.", model: "Me gusta escuchar música.", modelRo: "Îmi place să ascult muzică." },
      ],
      closing: "¡A mí también! ¿Tomamos un café?", closingRo: "Și mie! Bem o cafea?",
      slips: [
        { find: /\byo gusto\b/, better: "Me gusta…", why: "„Gustar” se construiește ca „îmi place”." },
        { find: /\b(estoy|soy) (en|desde) rumania\b/, better: "Soy de Rumanía", why: "Originea se exprimă cu „ser de”." },
        { find: /\bsoy \d+ anos\b/, better: "Tengo … años", why: "În spaniolă vârsta se exprimă cu „tener”, ca în română." },
      ],
    },
    words: [{ word: "mucho gusto", ro: "îmi pare bine" }, { word: "la librería", ro: "librăria" }, { word: "el tiempo libre", ro: "timpul liber" }, { word: "igualmente", ro: "la fel, asemenea" }],
  },
  {
    id: "es-directions", lang: "es", level: "A2", topic: "Călătorii", scene: "street",
    title: "Întrebi drumul", summary: "Afli cum ajungi la gară și ceri să ți se repete.",
    canDo: "să ceri indicații în spaniolă",
    parts: [
      {
        title: "Spre gară",
        lines: [
          { who: "a", text: "Perdone, ¿cómo puedo llegar a la estación de tren?", ro: "Scuzați-mă, cum pot ajunge la gară?" },
          { who: "b", text: "Siga todo recto y tome la segunda calle a la izquierda.", ro: "Mergeți drept înainte și luați-o pe a doua stradă la stânga." },
          { who: "a", text: "La segunda a la izquierda. ¿Está lejos?", ro: "A doua la stânga. E departe?" },
          { who: "b", text: "No, está a diez minutos a pie.", ro: "Nu, e la zece minute pe jos." },
        ],
        quiz: { question: "Pe ce stradă trebuie să o ia?", options: ["A doua la stânga", "Prima la stânga", "A doua la dreapta"], answer: "A doua la stânga" },
      },
      {
        title: "Mai rar, vă rog",
        lines: [
          { who: "a", text: "Perdone, ¿puede repetir más despacio, por favor?", ro: "Scuzați, puteți repeta mai rar, vă rog?" },
          { who: "b", text: "Claro. Todo recto y luego la segunda a la izquierda. La estación está enfrente del museo.", ro: "Desigur. Drept înainte, apoi a doua la stânga. Gara e vizavi de muzeu." },
          { who: "a", text: "Enfrente del museo, vale. ¿Hay algún autobús?", ro: "Vizavi de muzeu, bine. Există vreun autobuz?" },
          { who: "b", text: "Sí, el número doce. La parada está justo detrás de usted.", ro: "Da, numărul doisprezece. Stația e chiar în spatele dumneavoastră." },
          { who: "a", text: "¡Muchas gracias por su ayuda!", ro: "Mulțumesc mult pentru ajutor!" },
        ],
        quiz: { question: "Unde se află gara?", options: ["Vizavi de muzeu", "În spatele muzeului", "Lângă stația de autobuz"], answer: "Vizavi de muzeu" },
      },
    ],
    exercises: [
      { type: "choice", skill: "Vocabular", sentence: "La estación está ___ del museo.", ro: "Gara e vizavi de muzeu.", options: ["enfrente", "detrás", "dentro", "lejos", "cerca"], answer: "enfrente", explain: "„Enfrente de” înseamnă vizavi de. „Detrás de” înseamnă în spatele.", context: [1, 1] },
      { type: "choice", skill: "Gramatică", sentence: "Está a diez minutos ___ pie.", ro: "E la zece minute pe jos.", options: ["a", "en", "de", "por", "con"], answer: "a", explain: "Se spune „a pie”, dar „en autobús” și „en tren”.", context: [0, 3] },
      { type: "verb", skill: "Gramatică", sentence: "La estación ___ enfrente del museo.", verb: "estar", ro: "Gara este vizavi de muzeu.", answers: ["está", "esta"], explain: "Locul în care se află ceva se exprimă cu „estar”, nu cu „ser”.", context: [1, 1] },
      { type: "order", skill: "Propoziții", tokens: ["Puede", "repetir", "más", "despacio", "por favor"], ro: "Puteți repeta mai rar, vă rog?", answers: ["Puede repetir más despacio por favor", "Por favor puede repetir más despacio"], explain: "După „puede” verbul rămâne la infinitiv.", context: [1, 0] },
    ],
    speaking: {
      partner: "Trecător", task: "Întreabă cum ajungi undeva, confirmă indicațiile și află dacă e departe.",
      turns: [
        { says: "¡Hola! ¿Busca algo?", ro: "Bună ziua! Căutați ceva?", needs: [{ label: "locul pe care îl cauți", any: ["estación", "museo", "hotel", "aeropuerto", "centro", "autobús", "restaurante", "universidad", "parque", "playa", "hospital", "metro"] }, { label: "o întrebare sau „busco”", any: ["dónde", "busco", "cómo", "llegar", "ir a", "estoy buscando"] }], hint: "„¿Cómo puedo llegar a…?”", model: "Sí, ¿cómo puedo llegar a la estación?", modelRo: "Da, cum pot ajunge la gară?" },
        { says: "Vale. Siga todo recto y tome la segunda calle a la izquierda.", ro: "Bine. Mergeți drept înainte și luați-o pe a doua stradă la stânga.", needs: [{ label: "confirmarea indicațiilor sau rugămintea de a repeta", any: ["segunda", "izquierda", "recto", "repetir", "perdone", "perdón", "despacio"] }], hint: "Repetă ce ai auzit sau cere: „¿Puede repetir?”", model: "Todo recto y la segunda a la izquierda, ¿verdad?", modelRo: "Drept înainte și a doua la stânga, nu-i așa?" },
        { says: "Eso es, todo recto y la segunda a la izquierda. ¿Necesita algo más?", ro: "Exact, drept înainte și a doua la stânga. Mai aveți nevoie de ceva?", needs: [{ label: "întrebarea despre distanță", any: ["lejos", "cuánto", "tiempo", "minutos", "pie", "distancia", "cerca"] }], hint: "Nu știi încă dacă e departe: „¿Está…?”", model: "Sí, ¿está lejos de aquí?", modelRo: "Da, e departe de aici?" },
        { says: "Está a diez minutos a pie.", ro: "E la zece minute pe jos.", needs: [{ label: "o mulțumire", any: ["gracias"] }], hint: "Încheie politicos.", model: "¡Muchas gracias por su ayuda!", modelRo: "Mulțumesc mult pentru ajutor!" },
      ],
      closing: "De nada. ¡Buen viaje!", closingRo: "Cu plăcere. Călătorie plăcută!",
      slips: [
        { find: /\bdonde es (la|el)\b/, better: "¿Dónde está…?", why: "Locul se exprimă cu „estar”." },
        { find: /\ben la (izquierda|derecha)\b/, better: "a la izquierda / a la derecha", why: "Direcția se exprimă cu „a”." },
      ],
    },
    words: [{ word: "todo recto", ro: "drept înainte" }, { word: "enfrente de", ro: "vizavi de" }, { word: "a pie", ro: "pe jos" }, { word: "más despacio", ro: "mai rar" }],
  },
];
