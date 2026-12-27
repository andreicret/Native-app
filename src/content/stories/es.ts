import { buildStories } from "./build";

const furniture = ["ventana", "escritorio", "mesa", "silla", "lámpara", "puerta", "armario", "estante*", "estantería", "planta", "plantas", "alfombra", "pared", "mesita", "cama", "sofá", "sillón", "espejo", "póster*", "cuadro*", "tele", "televisor"];

export const esStories = buildStories("es", {
  coffee: {
    lines: [
      ["Tu café empieza con una planta.", "La planta crece en países cálidos, como Brasil y Etiopía.", "Sus frutos son pequeños y rojos, como cerezas.", "En cada fruto hay normalmente dos granos."],
      ["Al principio, los granos son verdes.", "Después se tuestan y se vuelven marrones.", "Al final, los granos se muelen.", "Ahora el café está listo. ¡Disfrútalo!"],
    ],
    tags: [["la planta", "un país cálido", "el fruto", "dos granos"], ["verde", "tostar", "moler", "el café"]],
    exercises: [
      { type: "choice", skill: "Vocabular", sentence: "En cada fruto hay normalmente dos ___.", ro: "În fiecare fruct sunt, de obicei, două boabe.", options: ["granos", "hojas", "tazas", "árboles", "flores"], answer: "granos", explain: "„El grano” este boaba. „Las hojas” sunt frunzele.", context: [0, 3] },
      { type: "choice", skill: "Gramatică", sentence: "Los frutos son rojos, ___ cerezas.", ro: "Fructele sunt roșii, ca niște cireșe.", options: ["como", "cuando", "que", "con", "cuánto"], answer: "como", explain: "„Como” compară. Cu accent, „cómo” întreabă cum.", context: [0, 2] },
      { type: "verb", skill: "Gramatică", sentence: "La planta ___ en países cálidos.", verb: "crecer, prezent", ro: "Planta crește în țări calde.", answers: ["crece"], explain: "La „él, ella”, verbele în -er se termină în -e.", context: [0, 1] },
      { type: "order", skill: "Propoziții", tokens: ["Al principio", "los granos", "son", "verdes"], ro: "La început, boabele sunt verzi.", answers: ["Al principio los granos son verdes", "Los granos son verdes al principio", "Los granos al principio son verdes", "Los granos son al principio verdes"], explain: "Adjectivul se acordă la plural: verde, verdes.", context: [1, 0] },
    ],
    turns: [
      ["¡Bienvenidos al programa! ¿Dónde crece el café?", "Începe cu „Crece en…”", "Crece en países cálidos, como Brasil.", ["cálido", "cálidos", "caliente*", "tropical*", "trópico*", "brasil", "etiopía", "colombia", "vietnam", "áfrica", "sudamérica", "américa", "asia"]],
      ["¡Qué interesante! ¿De qué color son los granos al principio?", "„Al principio son…”", "Al principio son verdes.", ["verde", "verdes"]],
      ["¿Y qué pasa después?", "Ce se face cu boabele? „Después se…”", "Después se tuestan y se vuelven marrones.", ["tuesta*", "tosta*", "marrón", "marrones", "muele*", "molid*", "seca*"]],
      ["Última pregunta: ¿cómo te gusta el café?", "„Me gusta el café…” Dacă nu bei cafea, spune asta.", "Me gusta el café con leche.", ["leche", "azúcar", "solo", "negro", "fuerte", "dulce", "caliente", "frío", "hielo", "espresso", "capuchino", "cortado", "no"]],
    ],
    closing: "¡Gracias! Ha sido un programa delicioso.",
    slips: [
      { find: /\bme gusta cafe\b/, better: "me gusta el café", why: "După „me gusta” se pune articolul." },
      { find: /\byo gusta\b/, better: "me gusta", why: "La fel ca în română: îmi place." },
      { find: /\bgranos (estan|es) verdes?\b/, better: "los granos son verdes", why: "Culoarea obișnuită a unui lucru se spune cu „ser”." },
    ],
    words: [{ word: "el grano", ro: "boaba" }, { word: "crecer", ro: "a crește" }, { word: "tostar", ro: "a prăji (cafea)" }, { word: "al principio", ro: "la început" }],
  },
  room: {
    lines: [
      ["La habitación es pequeña, pero luminosa.", "La cama está al lado de la ventana.", "En el escritorio hay una lámpara y un libro abierto.", "El té de la taza todavía está caliente."],
      ["Pero no hay nadie en la habitación.", "La ventana está abierta y fuera llueve.", "De repente, algo se mueve debajo de la cama.", "¡Es un gato! Y tiene un calcetín en la boca."],
    ],
    tags: [["pequeña, pero luminosa", "la cama", "el escritorio", "la taza"], ["nadie", "la ventana", "debajo de la cama", "el gato"]],
    exercises: [
      { type: "choice", skill: "Vocabular", sentence: "La cama está al lado de la ___.", ro: "Patul este lângă fereastră.", options: ["ventana", "venta", "puerta", "silla", "lámpara"], answer: "ventana", explain: "„La ventana” este fereastra. „La venta” este vânzarea.", context: [0, 1] },
      { type: "choice", skill: "Gramatică", sentence: "La ventana ___ abierta.", ro: "Fereastra este deschisă.", options: ["está", "es", "hay", "tiene", "son"], answer: "está", explain: "O stare care se poate schimba, ca deschis sau închis, se spune cu „estar”.", context: [1, 1] },
      { type: "verb", skill: "Gramatică", sentence: "Fuera ___.", verb: "llover, prezent", ro: "Afară plouă.", answers: ["llueve"], explain: "Sub accent, o devine ue: llover, llueve.", context: [1, 1] },
      { type: "order", skill: "Propoziții", tokens: ["En", "el escritorio", "hay", "una lámpara"], ro: "Pe birou este o lampă.", answers: ["En el escritorio hay una lámpara", "Hay una lámpara en el escritorio"], explain: "„Hay” înseamnă „este, sunt” și nu își schimbă forma la plural.", context: [0, 2] },
    ],
    turns: [
      ["¡Hola! ¿Cómo es tu habitación?", "„Mi habitación es…” și un adjectiv: pequeña, grande…", "Mi habitación es pequeña, pero luminosa.", ["pequeña", "grande", "luminosa", "oscura", "bonita", "cómoda", "acogedora", "limpia", "ordenada", "desordenada", "tranquila", "moderna", "blanca", "azul", "verde", "vieja", "fría", "cálida"]],
      ["¿Qué hay al lado de tu cama?", "„Al lado de mi cama hay…”", "Al lado de mi cama hay una ventana.", furniture],
      ["¿Y qué tienes en el escritorio?", "„En el escritorio tengo…”", "En el escritorio tengo una lámpara y un ordenador.", ["lámpara", "ordenador", "computadora", "portátil", "laptop", "libro*", "cuaderno*", "teléfono", "móvil", "bolígrafo*", "boli*", "taza", "planta", "plantas", "monitor", "pantalla", "auriculares", "nada", "foto*", "no tengo"]],
      ["¿Qué te gusta más de tu habitación?", "„Me gusta…”", "Me gusta la ventana.", ["me gusta", "me gustan", "gusta", "me encanta", "encanta", "prefiero", "favorit*"]],
    ],
    closing: "¡Qué bonito! ¿Puedo dormir allí?",
    slips: [
      { find: /\bhabitacion esta (pequena|grande|luminosa)\b/, better: "mi habitación es…", why: "Cum este camera în mod obișnuit se spune cu „ser”." },
      { find: /\bal lado mi\b/, better: "al lado de mi cama", why: "„Al lado” are nevoie de „de”." },
      { find: /\bhay (la|el) (ventana|mesa|lampara|escritorio|armario)\b/, better: "hay una…, hay un…", why: "După „hay” se folosește „un, una”." },
    ],
    words: [{ word: "al lado de", ro: "lângă" }, { word: "debajo de", ro: "sub" }, { word: "hay", ro: "este, sunt (se află)" }, { word: "luminoso", ro: "luminos" }],
  },
  airport: {
    lines: [
      ["El avión ha aterrizado, pero la maleta de Alex no está.", "¡Buenos días! ¿Puedo ayudarle?", "Sí, por favor. No encuentro mi maleta.", "Lo siento. ¿Cómo es la maleta?", "Es pequeña y verde, con ruedas."],
      ["¿Cuál es su número de vuelo?", "Vengo de Bucarest, en el vuelo dos cero cuatro.", "¡La he encontrado! Su maleta todavía está en Bucarest.", "¿Cuándo llega?", "Mañana por la mañana. La llevamos a su hotel.", "¡Qué alivio! Pero Alex necesita un cepillo de dientes."],
    ],
    exercises: [
      { type: "choice", skill: "Vocabular", sentence: "¿Cuál es su número de ___?", ro: "Care este numărul zborului?", options: ["vuelo", "vuelta", "viaje", "maleta", "abuelo"], answer: "vuelo", explain: "„El vuelo” este zborul. „La vuelta” este întoarcerea.", context: [1, 0] },
      { type: "choice", skill: "Gramatică", sentence: "Vengo ___ Bucarest.", ro: "Vin de la București.", options: ["de", "a", "en", "por", "con"], answer: "de", explain: "„Venir de” arată de unde vii.", context: [1, 1] },
      { type: "verb", skill: "Gramatică", sentence: "No ___ mi maleta.", verb: "encontrar, yo", ro: "Nu îmi găsesc valiza.", answers: ["encuentro"], explain: "Sub accent, o devine ue: encontrar, encuentro.", context: [0, 2] },
      { type: "order", skill: "Propoziții", tokens: ["Su maleta", "todavía", "está", "en Bucarest"], ro: "Valiza dumneavoastră este încă la București.", answers: ["Su maleta todavía está en Bucarest", "Su maleta está todavía en Bucarest", "Su maleta está en Bucarest todavía", "Todavía está en Bucarest su maleta", "Todavía está su maleta en Bucarest"], explain: "Locul unde se află ceva se spune cu „estar”.", context: [1, 2] },
    ],
    turns: [
      ["¡Buenos días! ¿Puedo ayudarle?", "„No encuentro…”", "Sí, no encuentro mi maleta.", ["maleta", "equipaje", "bolsa", "bolso", "mochila"]],
      ["Lo siento. ¿Cómo es la maleta?", "Spune cât de mare este și ce culoare are: „Es… y…”", "Es grande y negra.", ["grande", "pequeña", "pequeño", "mediana", "enorme"], ["negra", "negro", "azul", "roja", "rojo", "verde", "gris", "blanca", "blanco", "marrón", "amarilla", "amarillo", "rosa", "naranja", "morada", "violeta"]],
      ["¿De dónde viene?", "„Vengo de…”", "Vengo de Bucarest.", ["de", "bucarest", "rumanía", "rumania", "bucuresti", "cluj", "iasi", "timisoara"]],
      ["¡La he encontrado! Llega mañana. ¿Adónde la enviamos?", "La hotel sau la o adresă: „A mi…”", "A mi hotel, por favor.", ["hotel", "dirección", "casa", "piso", "apartamento", "hostal", "albergue", "calle", "aeropuerto"]],
    ],
    closing: "Perfecto. Le llamamos mañana por la mañana. ¡Buena estancia!",
    slips: [
      { find: /\bno encontro\b/, better: "no encuentro", why: "Sub accent, o devine ue." },
      { find: /\bmaleta esta (grande|negra|pequena)\b/, better: "mi maleta es…", why: "Cum arată un lucru se spune cu „ser”." },
    ],
    words: [{ word: "la maleta", ro: "valiza" }, { word: "el vuelo", ro: "zborul" }, { word: "¿Cómo es?", ro: "Cum arată? Cum este?" }, { word: "necesitar", ro: "a avea nevoie de" }],
  },
});
