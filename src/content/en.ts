import type { Lesson } from "./types";

export const en: Lesson[] = [
  {
    id: "en-cafe", lang: "en", level: "A2", topic: "Mâncare și băutură", scene: "cafe",
    title: "La cafenea", summary: "Comanzi o băutură, întrebi cât costă și plătești.",
    canDo: "să comanzi la cafenea în engleză",
    parts: [
      {
        title: "Comanda",
        lines: [
          { who: "b", text: "Hi there! What can I get you?", ro: "Bună! Ce să vă aduc?" },
          { who: "a", text: "Hi! Could I have a cappuccino with oat milk, please?", ro: "Bună! Aș putea primi un cappuccino cu lapte de ovăz, vă rog?" },
          { who: "b", text: "Sure. What size would you like?", ro: "Sigur. Ce mărime doriți?" },
          { who: "a", text: "A large one, please.", ro: "Unul mare, vă rog." },
        ],
        quiz: { question: "Ce fel de lapte cere clientul?", options: ["Lapte de ovăz", "Lapte de migdale", "Lapte de vacă"], answer: "Lapte de ovăz" },
      },
      {
        title: "Plata",
        lines: [
          { who: "b", text: "Would you like anything to eat?", ro: "Doriți ceva de mâncare?" },
          { who: "a", text: "Yes, I'd like a croissant. How much is that altogether?", ro: "Da, aș dori un croissant. Cât costă în total?" },
          { who: "b", text: "That's seven pounds fifty. For here or to go?", ro: "Șapte lire și cincizeci. Pentru aici sau la pachet?" },
          { who: "a", text: "To go, please. Can I pay by card?", ro: "La pachet, vă rog. Pot plăti cu cardul?" },
          { who: "b", text: "Of course. Here's your receipt.", ro: "Desigur. Poftiți bonul." },
        ],
        quiz: { question: "Cum vrea clientul comanda?", options: ["La pachet", "La masă", "Livrată acasă"], answer: "La pachet" },
      },
    ],
    exercises: [
      { type: "choice", skill: "Vocabular", sentence: "Here's your ___.", ro: "Poftiți bonul.", options: ["receipt", "recipe", "reception", "price", "size"], answer: "receipt", explain: "„Receipt” este bonul. „Recipe” seamănă, dar înseamnă rețetă.", context: [1, 4] },
      { type: "choice", skill: "Gramatică", sentence: "Could I have a cappuccino ___ oat milk, please?", ro: "Aș putea primi un cappuccino cu lapte de ovăz, vă rog?", options: ["with", "of", "from", "by", "for"], answer: "with", explain: "Pentru un ingredient adăugat folosești „with”.", context: [0, 1] },
      { type: "verb", skill: "Gramatică", sentence: "The barista ___ me the receipt a minute ago.", verb: "give", ro: "Barista mi-a dat bonul acum un minut.", answers: ["gave"], explain: "„A minute ago” cere trecutul simplu: give → gave.", context: [1, 4] },
      { type: "order", skill: "Propoziții", tokens: ["I'd like", "a croissant", "and", "a large", "coffee"], ro: "Aș dori un croissant și o cafea mare.", answers: ["I'd like a croissant and a large coffee", "I'd like a large coffee and a croissant"], explain: "Adjectivul stă înaintea substantivului: „a large coffee”.", context: [1, 1] },
    ],
    speaking: {
      partner: "Barista", task: "Comandă o băutură, întreabă cât costă și spune cum plătești.",
      turns: [
        { says: "Hello! What can I get you today?", ro: "Bună ziua! Ce să vă aduc astăzi?", needs: [{ label: "ce vrei să bei", any: ["coffee", "cappuccino", "latte", "tea", "espresso", "americano", "chocolate", "flat white", "juice", "water", "mocha"] }, { label: "o formulă politicoasă", any: ["please", "could i", "can i", "may i", "i'd like", "i would like", "i'll have"] }], hint: "Începe cu „Could I have…” și adaugă băutura.", model: "Could I have a large cappuccino, please?", modelRo: "Aș putea primi un cappuccino mare, vă rog?" },
        { says: "Sure! Would you like anything to eat with that?", ro: "Sigur! Doriți și ceva de mâncare?", needs: [{ label: "dacă vrei ceva de mâncare", any: ["yes", "no", "sure", "just", "croissant", "muffin", "sandwich", "cake", "cookie", "that's all", "nothing"] }], hint: "Acceptă cu „Yes, I'd like…” sau refuză cu „No, thank you”.", model: "Yes, I'd like a croissant, please.", modelRo: "Da, aș dori un croissant, vă rog." },
        { says: "All right. Is there anything else?", ro: "În regulă. Mai e ceva?", needs: [{ label: "întrebarea despre preț", any: ["how much", "price", "cost", "costs", "total", "altogether"] }], hint: "Mai ai de aflat prețul: „How much…?”", model: "No, thanks. How much is it?", modelRo: "Nu, mulțumesc. Cât costă?" },
        { says: "That's seven pounds fifty. How would you like to pay?", ro: "Șapte lire și cincizeci. Cum doriți să plătiți?", needs: [{ label: "cum plătești", any: ["card", "cash", "phone", "contactless", "apple pay", "google pay"] }], hint: "Folosește „by card” sau „in cash”.", model: "By card, please.", modelRo: "Cu cardul, vă rog." },
      ],
      closing: "Perfect. Here's your receipt. Have a nice day!", closingRo: "Perfect. Poftiți bonul. O zi bună!",
      slips: [
        { find: /\bi want\b/, better: "I'd like…", why: "„I want” sună direct, ca o cerere fermă." },
        { find: /\bhow much (it )?costs?\b/, better: "How much does it cost?", why: "Întrebarea are nevoie de „does”." },
        { find: /\bwith (the |my )?card\b/, better: "by card", why: "Metoda de plată se exprimă de obicei cu „by”." },
      ],
    },
    words: [{ word: "receipt", ro: "bon" }, { word: "oat milk", ro: "lapte de ovăz" }, { word: "to go", ro: "la pachet" }, { word: "altogether", ro: "în total" }],
  },
  {
    id: "en-directions", lang: "en", level: "A2", topic: "Călătorii", scene: "street",
    title: "Întrebi drumul", summary: "Afli cum ajungi la gară și ceri să ți se repete.",
    canDo: "să ceri indicații în engleză",
    parts: [
      {
        title: "Spre gară",
        lines: [
          { who: "a", text: "Excuse me, could you tell me how to get to the train station?", ro: "Scuzați-mă, ați putea să-mi spuneți cum ajung la gară?" },
          { who: "b", text: "Sure. Go straight on and take the second street on the left.", ro: "Sigur. Mergeți drept înainte și luați-o pe a doua stradă la stânga." },
          { who: "a", text: "The second on the left. Is it far?", ro: "A doua la stânga. E departe?" },
          { who: "b", text: "No, it's about ten minutes on foot.", ro: "Nu, sunt cam zece minute pe jos." },
        ],
        quiz: { question: "Pe ce stradă trebuie să o ia?", options: ["A doua la stânga", "Prima la stânga", "A doua la dreapta"], answer: "A doua la stânga" },
      },
      {
        title: "Mai rar, vă rog",
        lines: [
          { who: "a", text: "Sorry, could you say that again more slowly, please?", ro: "Scuze, ați putea repeta mai rar, vă rog?" },
          { who: "b", text: "Of course. Straight on, then second left. The station is opposite the museum.", ro: "Desigur. Drept înainte, apoi a doua la stânga. Gara e vizavi de muzeu." },
          { who: "a", text: "Opposite the museum, got it. Is there a bus too?", ro: "Vizavi de muzeu, am înțeles. Există și un autobuz?" },
          { who: "b", text: "Yes, the number twelve stops right behind you.", ro: "Da, numărul doisprezece oprește chiar în spatele dumneavoastră." },
          { who: "a", text: "Great, thank you for your help!", ro: "Grozav, mulțumesc pentru ajutor!" },
        ],
        quiz: { question: "Unde se află gara?", options: ["Vizavi de muzeu", "În spatele muzeului", "Lângă parc"], answer: "Vizavi de muzeu" },
      },
    ],
    exercises: [
      { type: "choice", skill: "Vocabular", sentence: "The station is ___ the museum.", ro: "Gara e vizavi de muzeu.", options: ["opposite", "behind", "above", "inside", "under"], answer: "opposite", explain: "„Opposite” înseamnă vizavi și nu are nevoie de altă prepoziție.", context: [1, 1] },
      { type: "choice", skill: "Gramatică", sentence: "Take the second street ___ the left.", ro: "Luați-o pe a doua stradă la stânga.", options: ["on", "in", "at", "to", "by"], answer: "on", explain: "Se spune „on the left” și „on the right”.", context: [0, 1] },
      { type: "verb", skill: "Gramatică", sentence: "Yesterday I ___ the wrong street and got lost.", verb: "take", ro: "Ieri am luat-o pe o stradă greșită și m-am rătăcit.", answers: ["took"], explain: "„Yesterday” cere trecutul simplu: take → took.", context: [0, 1] },
      { type: "order", skill: "Propoziții", tokens: ["Could you", "tell me", "how", "to get", "to the station"], ro: "Ați putea să-mi spuneți cum ajung la gară?", answers: ["Could you tell me how to get to the station"], explain: "După „tell me” folosești „how to” + verb.", context: [0, 0] },
    ],
    speaking: {
      partner: "Trecător", task: "Întreabă cum ajungi undeva, confirmă indicațiile și află dacă e departe.",
      turns: [
        { says: "Hi, you look a bit lost. Can I help you?", ro: "Bună, pare că te-ai rătăcit. Te pot ajuta?", needs: [{ label: "locul pe care îl cauți", any: ["station", "museum", "hotel", "airport", "center", "centre", "bus", "restaurant", "university", "park", "hospital", "beach"] }, { label: "o întrebare despre drum", any: ["where", "how", "looking for", "get to", "find", "way to"] }], hint: "„Could you tell me how to get to…?”", model: "Yes, please. Could you tell me how to get to the station?", modelRo: "Da, vă rog. Ați putea să-mi spuneți cum ajung la gară?" },
        { says: "Of course. Go straight on, then take the second street on the left.", ro: "Desigur. Mergi drept înainte, apoi ia-o pe a doua stradă la stânga.", needs: [{ label: "confirmarea indicațiilor sau rugămintea de a repeta", any: ["second", "left", "straight", "repeat", "again", "slowly", "pardon"] }], hint: "Repetă ce ai auzit sau cere: „Could you say that again?”", model: "Straight on, then the second street on the left. Is that right?", modelRo: "Drept înainte, apoi a doua stradă la stânga. Am înțeles bine?" },
        { says: "Straight on, then second left. Is there anything else you'd like to know?", ro: "Drept înainte, apoi a doua la stânga. Mai vrei să știi ceva?", needs: [{ label: "întrebarea despre distanță", any: ["far", "how long", "minutes", "distance", "walk", "on foot", "near", "close"] }], hint: "Nu știi încă dacă e departe: „Is it…?”", model: "Is it far from here?", modelRo: "E departe de aici?" },
        { says: "Not really, about ten minutes on foot.", ro: "Nu chiar, cam zece minute pe jos.", needs: [{ label: "o mulțumire", any: ["thank", "thanks", "cheers", "appreciate"] }], hint: "Încheie politicos.", model: "Great, I'll walk. Thank you for your help!", modelRo: "Grozav, merg pe jos. Mulțumesc pentru ajutor!" },
      ],
      closing: "You're welcome. Enjoy your trip!", closingRo: "Cu plăcere. Călătorie plăcută!",
      slips: [
        { find: /\bhow (can|do) i (arrive|reach) (to|at)\b/, better: "How do I get to…?", why: "Pentru drum, forma firească este „get to”." },
        { find: /\bin the (left|right)\b/, better: "on the left / on the right", why: "Direcția se exprimă cu „on”." },
        { find: /\bwhere is situated\b/, better: "Where is…?", why: "„Situated” este o traducere literală din română." },
      ],
    },
    words: [{ word: "straight on", ro: "drept înainte" }, { word: "opposite", ro: "vizavi de" }, { word: "on foot", ro: "pe jos" }, { word: "more slowly", ro: "mai rar" }],
  },
  {
    id: "en-interview", lang: "en", level: "B1", topic: "Muncă", scene: "office",
    title: "Interviul pentru internship", summary: "Te prezinți, explici ce te motivează și povestești un proiect.",
    canDo: "să te prezinți la un interviu în engleză",
    parts: [
      {
        title: "Despre tine",
        lines: [
          { who: "b", text: "Thanks for joining us today. Could you tell me a bit about yourself?", ro: "Mulțumim că sunteți alături de noi astăzi. Îmi puteți spune câte ceva despre dumneavoastră?" },
          { who: "a", text: "Of course. I'm a final-year computer engineering student, and I enjoy building web applications.", ro: "Desigur. Studiez calculatoarele, sunt în ultimul an și îmi place să construiesc aplicații web." },
          { who: "b", text: "Why did you apply for this internship?", ro: "De ce ați aplicat la acest internship?" },
          { who: "a", text: "I'd like to gain experience in an international team.", ro: "Aș vrea să câștig experiență într-o echipă internațională." },
        ],
        quiz: { question: "De ce a aplicat candidatul?", options: ["Vrea experiență într-o echipă internațională", "Vrea să schimbe facultatea", "Vrea să lucreze de acasă"], answer: "Vrea experiență într-o echipă internațională" },
      },
      {
        title: "O provocare",
        lines: [
          { who: "b", text: "Can you describe a challenge you've faced in a project?", ro: "Puteți descrie o provocare pe care ați întâmpinat-o într-un proiect?" },
          { who: "a", text: "Last semester, our app kept crashing before the deadline. We split the tasks and fixed it in two days.", ro: "Semestrul trecut, aplicația noastră se tot bloca înainte de termen. Am împărțit sarcinile și am reparat-o în două zile." },
          { who: "b", text: "That's impressive. Do you have any questions for us?", ro: "Impresionant. Aveți întrebări pentru noi?" },
          { who: "a", text: "Yes. What does a typical day look like for an intern?", ro: "Da. Cum arată o zi obișnuită pentru un intern?" },
        ],
        quiz: { question: "Cum a rezolvat echipa problema?", options: ["A împărțit sarcinile", "A amânat termenul", "A renunțat la proiect"], answer: "A împărțit sarcinile" },
      },
    ],
    exercises: [
      { type: "choice", skill: "Vocabular", sentence: "I'd like to ___ experience in an international team.", ro: "Aș vrea să câștig experiență într-o echipă internațională.", options: ["gain", "win", "earn", "make", "do"], answer: "gain", explain: "Experiența se „gain”. „Win” este pentru concursuri, „earn” pentru bani.", context: [0, 3] },
      { type: "choice", skill: "Gramatică", sentence: "Why did you apply ___ this internship?", ro: "De ce ați aplicat la acest internship?", options: ["for", "at", "on", "in", "about"], answer: "for", explain: "Aplici pentru un post: „apply for”.", context: [0, 2] },
      { type: "verb", skill: "Gramatică", sentence: "Our team has ___ two web apps so far.", verb: "build", ro: "Echipa noastră a construit două aplicații web până acum.", answers: ["built"], explain: "După „has” folosești participiul: build → built.", context: [0, 1] },
      { type: "order", skill: "Propoziții", tokens: ["Our app", "kept", "crashing", "before", "the deadline"], ro: "Aplicația noastră se tot bloca înainte de termen.", answers: ["Our app kept crashing before the deadline"], explain: "„Keep” + verb cu -ing arată că ceva se repetă.", context: [1, 1] },
    ],
    speaking: {
      partner: "Recrutor", task: "Prezintă-te, explică de ce vrei postul și povestește o problemă rezolvată.",
      turns: [
        { says: "Welcome! Could you tell me a bit about yourself?", ro: "Bun venit! Îmi poți spune câte ceva despre tine?", needs: [{ label: "cine ești sau ce faci", any: ["i'm", "i am", "my name", "i study", "student", "i work"] }], hint: "„I'm a … student, and I enjoy …”", model: "I'm a final-year student, and I enjoy building web apps.", modelRo: "Sunt în ultimul an de facultate și îmi place să construiesc aplicații web." },
        { says: "Nice to meet you. Why are you interested in this internship?", ro: "Îmi pare bine. De ce te interesează acest internship?", needs: [{ label: "motivul tău", any: ["because", "i'd like", "i want", "i would", "interested", "learn", "gain", "improve", "enjoy", "experience", "love"] }], hint: "„I'd like to gain experience in…”", model: "I'd like to gain experience in an international team.", modelRo: "Aș vrea să câștig experiență într-o echipă internațională." },
        { says: "Tell me about a challenge you've faced in a project.", ro: "Povestește-mi despre o provocare dintr-un proiect.", needs: [{ label: "problema", any: ["problem*", "challeng*", "difficult*", "hard", "bug*", "deadline", "crash*", "issue*", "fail*", "mistake*", "error*"] }, { label: "ce ai făcut ca să o rezolvi", any: ["fixed", "solved", "decided", "split", "learned", "learnt", "worked", "changed", "asked", "helped", "managed", "found", "tried", "finished", "divided"] }], hint: "Spune problema, apoi ce ai făcut: „…, so we fixed…”", model: "Our app kept crashing, so we split the tasks and fixed it in two days.", modelRo: "Aplicația se tot bloca, așa că am împărțit sarcinile și am reparat-o în două zile." },
        { says: "Well done. Do you have any questions for us?", ro: "Foarte bine. Ai întrebări pentru noi?", needs: [{ label: "o întrebare", any: ["what", "how", "when", "who", "which", "where", "is there", "are there", "will", "do you", "can i", "could"] }], hint: "Întreabă despre o zi obișnuită: „What does…?”", model: "What does a typical day look like?", modelRo: "Cum arată o zi obișnuită?" },
      ],
      closing: "Good question! We'll tell you more in the next interview. Thank you!", closingRo: "Bună întrebare! Îți spunem mai multe la următorul interviu. Mulțumim!",
      slips: [
        { find: /\bi have \d+ years\b/, better: "I'm … years old", why: "În engleză vârsta se exprimă cu „to be”." },
        { find: /\b(im|i am) student\b/, better: "I'm a student", why: "Ocupația are nevoie de articol." },
        { find: /\bi am agree\b/, better: "I agree", why: "„Agree” este deja verb." },
      ],
    },
    words: [{ word: "to gain experience", ro: "a câștiga experiență" }, { word: "challenge", ro: "provocare" }, { word: "deadline", ro: "termen-limită" }, { word: "to apply for", ro: "a aplica la" }],
  },
  {
    id: "en-hotel", lang: "en", level: "A2", topic: "Călătorii", scene: "hotel",
    title: "La hotel", summary: "Te cazezi și întrebi de micul dejun și de internet.",
    canDo: "să te cazezi la hotel în engleză",
    parts: [
      {
        title: "Rezervarea",
        lines: [
          { who: "b", text: "Good evening! Welcome to the Park Hotel. Do you have a reservation?", ro: "Bună seara! Bun venit la Park Hotel. Aveți o rezervare?" },
          { who: "a", text: "Yes, I've booked a double room for two nights.", ro: "Da, am rezervat o cameră dublă pentru două nopți." },
          { who: "b", text: "Thank you. Could I see your passport, please?", ro: "Mulțumesc. Aș putea să vă văd pașaportul, vă rog?" },
          { who: "a", text: "Sure, here you are.", ro: "Sigur, poftiți." },
        ],
        quiz: { question: "Pentru câte nopți este rezervarea?", options: ["Două nopți", "O noapte", "Trei nopți"], answer: "Două nopți" },
      },
      {
        title: "Camera",
        lines: [
          { who: "b", text: "Your room is on the third floor. Here's your key card.", ro: "Camera dumneavoastră este la etajul trei. Poftiți cardul de acces." },
          { who: "a", text: "Thanks. What time is breakfast?", ro: "Mulțumesc. La ce oră este micul dejun?" },
          { who: "b", text: "Breakfast is served from seven to ten.", ro: "Micul dejun se servește de la șapte la zece." },
          { who: "a", text: "Great. And is the Wi-Fi included?", ro: "Grozav. Și Wi-Fi-ul este inclus?" },
          { who: "b", text: "Yes, it is. The password is on your key card.", ro: "Da. Parola este pe cardul de acces." },
        ],
        quiz: { question: "Unde găsești parola de Wi-Fi?", options: ["Pe cardul de acces", "La recepție", "Pe ușa camerei"], answer: "Pe cardul de acces" },
      },
    ],
    exercises: [
      { type: "choice", skill: "Vocabular", sentence: "I've ___ a double room for two nights.", ro: "Am rezervat o cameră dublă pentru două nopți.", options: ["booked", "bought", "borrowed", "lent", "ordered"], answer: "booked", explain: "O cameră se rezervă: „book a room”. „Order” este pentru mâncare sau produse.", context: [0, 1] },
      { type: "choice", skill: "Gramatică", sentence: "Your room is ___ the third floor.", ro: "Camera dumneavoastră este la etajul trei.", options: ["on", "in", "at", "to", "by"], answer: "on", explain: "Pentru etaje folosești „on”: „on the third floor”.", context: [1, 0] },
      { type: "verb", skill: "Gramatică", sentence: "Breakfast is ___ from seven to ten.", verb: "serve", ro: "Micul dejun se servește de la șapte la zece.", answers: ["served"], explain: "Diateza pasivă: „is” + participiu, serve → served.", context: [1, 2] },
      { type: "order", skill: "Propoziții", tokens: ["Could I", "see", "your", "passport", "please"], ro: "Aș putea să vă văd pașaportul, vă rog?", answers: ["Could I see your passport please", "Could I please see your passport"], explain: "După „could I” verbul rămâne la forma de bază.", context: [0, 2] },
    ],
    speaking: {
      partner: "Recepționer", task: "Spune că ai o rezervare, pentru câte nopți, și întreabă de micul dejun sau de internet.",
      turns: [
        { says: "Good evening! How can I help you?", ro: "Bună seara! Cu ce vă pot ajuta?", needs: [{ label: "că ai o rezervare", any: ["reservation", "booked", "booking", "reserved"] }], hint: "„I have a…” sau „I've booked…”", model: "Good evening. I have a reservation for a double room.", modelRo: "Bună seara. Am o rezervare pentru o cameră dublă." },
        { says: "Of course. How many nights are you staying?", ro: "Desigur. Câte nopți stați?", needs: [{ label: "numărul de nopți", any: ["night", "nights", "one", "two", "three", "four", "five", "six", "week", "1", "2", "3", "4", "5", "6", "7"] }], hint: "Folosește „for” și numărul de nopți.", model: "For two nights, please.", modelRo: "Două nopți, vă rog." },
        { says: "Thank you. Here's your key card, your room is on the third floor. Do you have any questions?", ro: "Mulțumesc. Poftiți cardul, camera este la etajul trei. Aveți întrebări?", needs: [{ label: "întrebarea despre micul dejun sau internet", any: ["breakfast", "wi-fi", "wifi", "internet", "password"] }], hint: "„What time is…?” sau „Is the Wi-Fi…?”", model: "Yes. What time is breakfast?", modelRo: "Da. La ce oră este micul dejun?" },
        { says: "Breakfast is from seven to ten, and the Wi-Fi password is on your card. Anything else?", ro: "Micul dejun este de la șapte la zece, iar parola de Wi-Fi este pe card. Altceva?", needs: [{ label: "un răspuns politicos de încheiere", any: ["no", "thank", "thanks", "that's all", "great", "perfect"] }], hint: "Spune că este tot și mulțumește.", model: "No, that's all. Thank you!", modelRo: "Nu, asta e tot. Mulțumesc!" },
      ],
      closing: "You're welcome. Enjoy your stay!", closingRo: "Cu plăcere. Ședere plăcută!",
      slips: [
        { find: /\bi have reservation\b/, better: "I have a reservation", why: "Substantivul are nevoie de articol." },
        { find: /\b(two|three|four|five|2|3|4|5) night\b/, better: "two nights", why: "La plural se adaugă -s." },
        { find: /\b(at )?what hour\b/, better: "What time…?", why: "Pentru oră se întreabă „what time”." },
      ],
    },
    words: [{ word: "reservation", ro: "rezervare" }, { word: "key card", ro: "card de acces" }, { word: "double room", ro: "cameră dublă" }, { word: "included", ro: "inclus" }],
  },
  {
    id: "en-meeting", lang: "en", level: "B1", topic: "Muncă", scene: "office",
    title: "Ședința de echipă", summary: "Spui cum merge sarcina ta, ce te blochează și când termini.",
    canDo: "să vorbești despre progresul tău la o ședință în engleză",
    parts: [
      {
        title: "Stadiul",
        lines: [
          { who: "b", text: "Good morning, everyone. How is your task going?", ro: "Bună dimineața tuturor. Cum merge sarcina ta?" },
          { who: "a", text: "I've finished the login page, but I'm still working on the payment form.", ro: "Am terminat pagina de autentificare, dar încă lucrez la formularul de plată." },
          { who: "b", text: "Is anything blocking you?", ro: "Te blochează ceva?" },
          { who: "a", text: "Yes, I'm waiting for the design team to send me the icons.", ro: "Da, aștept ca echipa de design să-mi trimită pictogramele." },
        ],
        quiz: { question: "Ce lipsește ca să continue lucrul?", options: ["Pictogramele de la design", "Acordul clientului", "Accesul la server"], answer: "Pictogramele de la design" },
      },
      {
        title: "Termenul",
        lines: [
          { who: "b", text: "When do you think it'll be ready?", ro: "Când crezi că va fi gata?" },
          { who: "a", text: "If I get the icons today, I can finish it by Thursday.", ro: "Dacă primesc pictogramele azi, îl pot termina până joi." },
          { who: "b", text: "Sounds good. Could you let me know if anything changes?", ro: "Sună bine. Ai putea să-mi spui dacă se schimbă ceva?" },
          { who: "a", text: "Sure. I'll send you an update tomorrow morning.", ro: "Sigur. Îți trimit noutăți mâine dimineață." },
        ],
        quiz: { question: "Până când poate fi gata formularul?", options: ["Până joi", "Până mâine", "Până luni"], answer: "Până joi" },
      },
    ],
    exercises: [
      { type: "choice", skill: "Vocabular", sentence: "I'll send you an ___ tomorrow morning.", ro: "Îți trimit noutăți mâine dimineață.", options: ["update", "upgrade", "advice", "income", "outfit"], answer: "update", explain: "„Update” aduce noutăți. „Upgrade” înseamnă trecerea la o versiune mai bună.", context: [1, 3] },
      { type: "choice", skill: "Gramatică", sentence: "I can finish it ___ Thursday.", ro: "Îl pot termina până joi.", options: ["by", "until", "since", "during", "from"], answer: "by", explain: "„By” arată termenul-limită. „Until” arată cât durează o acțiune.", context: [1, 1] },
      { type: "verb", skill: "Gramatică", sentence: "The design team has ___ me the icons.", verb: "send", ro: "Echipa de design mi-a trimis pictogramele.", answers: ["sent"], explain: "După „has” folosești participiul: send → sent.", context: [0, 3] },
      { type: "order", skill: "Propoziții", tokens: ["Could you", "let me know", "if", "anything", "changes"], ro: "Ai putea să-mi spui dacă se schimbă ceva?", answers: ["Could you let me know if anything changes"], explain: "„Anything” se comportă ca un singular: „changes”.", context: [1, 2] },
    ],
    speaking: {
      partner: "Coordonator", task: "Spune în ce stadiu ești, ce te ține pe loc și când termini.",
      turns: [
        { says: "Good morning! How is your task going?", ro: "Bună dimineața! Cum merge sarcina ta?", needs: [{ label: "stadiul în care ești", any: ["finished", "done", "working", "almost", "started", "completed", "going", "ready", "nearly", "still"] }], hint: "„I've finished…, but I'm still working on…”", model: "I've finished the login page, but I'm still working on the form.", modelRo: "Am terminat pagina de autentificare, dar încă lucrez la formular." },
        { says: "I see. Is anything blocking you?", ro: "Înțeleg. Te blochează ceva?", needs: [{ label: "ce te ține pe loc sau că nu ai probleme", any: ["waiting", "need", "problem*", "no", "nothing", "blocked", "stuck", "issue*", "help"] }], hint: "„I'm waiting for…” sau „No, nothing is blocking me”.", model: "Yes, I'm waiting for the icons from the design team.", modelRo: "Da, aștept pictogramele de la echipa de design." },
        { says: "Thanks for telling me. When will it be ready?", ro: "Mulțumesc că mi-ai spus. Când va fi gata?", needs: [{ label: "un termen", any: ["by", "today", "tomorrow", "tonight", "monday", "tuesday", "wednesday", "thursday", "friday", "week", "weeks", "day", "days", "hours", "month"] }], hint: "Folosește „by” și ziua.", model: "I can finish it by Thursday.", modelRo: "Îl pot termina până joi." },
        { says: "Great. Could you keep me updated?", ro: "Grozav. Mă poți ține la curent?", needs: [{ label: "că ești de acord", any: ["sure", "of course", "yes", "will", "i'll", "certainly", "no problem", "absolutely"] }], hint: "Acceptă și spune când trimiți noutăți: „I'll…”", model: "Sure, I'll send you an update tomorrow.", modelRo: "Sigur, îți trimit noutăți mâine." },
      ],
      closing: "Perfect. Thanks, and have a productive day!", closingRo: "Perfect. Mulțumesc și spor la treabă!",
      slips: [
        { find: /\buntil (monday|tuesday|wednesday|thursday|friday|tomorrow)\b/, better: "by Thursday", why: "Termenul-limită se exprimă cu „by”." },
        { find: /\bworking at the\b/, better: "working on the…", why: "Lucrezi „on” o sarcină și „at” o companie." },
        { find: /\bi wait for\b/, better: "I'm waiting for…", why: "Acțiunea are loc acum, deci folosești forma continuă." },
      ],
    },
    words: [{ word: "update", ro: "noutăți, actualizare" }, { word: "to let someone know", ro: "a anunța pe cineva" }, { word: "by Thursday", ro: "până joi" }, { word: "still working on", ro: "încă lucrez la" }],
  },
];
