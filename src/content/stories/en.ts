import { buildStories } from "./build";

const furniture = ["window", "desk", "table", "chair", "lamp", "door", "wardrobe", "shelf", "shelves", "bookshelf", "bookcase", "plant*", "carpet", "rug", "wall", "nightstand", "bed", "sofa", "armchair", "mirror", "poster*", "picture*", "tv"];

export const enStories = buildStories("en", {
  coffee: {
    lines: [
      ["Your coffee starts with a plant.", "The plant grows in warm countries, like Brazil and Ethiopia.", "Its fruits are small and red, like cherries.", "Inside each fruit, there are usually two beans."],
      ["At first, the beans are green.", "Then they are roasted and turn brown.", "Finally, the beans are ground.", "Now the coffee is ready. Enjoy it!"],
    ],
    tags: [["the plant", "a warm country", "the fruit", "two beans"], ["green", "to roast", "to grind", "the coffee"]],
    exercises: [
      { type: "choice", skill: "Vocabular", sentence: "Inside each fruit, there are usually two ___.", ro: "În fiecare fruct sunt, de obicei, două boabe.", options: ["beans", "leaves", "cups", "bins", "trees"], answer: "beans", explain: "„Beans” sunt boabele. „Bins” seamănă ca sunet, dar înseamnă coșuri de gunoi.", context: [0, 3] },
      { type: "choice", skill: "Gramatică", sentence: "The fruits are small and red, ___ cherries.", ro: "Fructele sunt mici și roșii, ca niște cireșe.", options: ["like", "than", "how", "so", "from"], answer: "like", explain: "„Like” compară două lucruri care seamănă. „How” întreabă cum.", context: [0, 2] },
      { type: "verb", skill: "Gramatică", sentence: "The plant ___ in warm countries.", verb: "to grow, prezent", ro: "Planta crește în țări calde.", answers: ["grows"], explain: "La „he, she, it”, verbul primește -s la prezent.", context: [0, 1] },
      { type: "order", skill: "Propoziții", tokens: ["At first", "the beans", "are", "green"], ro: "La început, boabele sunt verzi.", answers: ["At first the beans are green", "The beans are green at first", "The beans at first are green", "The beans are at first green"], explain: "Expresia de timp stă de obicei la începutul sau la sfârșitul propoziției.", context: [1, 0] },
    ],
    turns: [
      ["Welcome to the show! Where does coffee grow?", "Începe cu „It grows in…”", "It grows in warm countries, like Brazil.", ["warm", "hot", "tropical", "brazil", "ethiopia", "colombia", "vietnam", "africa", "south america", "asia"]],
      ["Interesting! What colour are the beans at first?", "„At first, they are…”", "At first, they are green.", ["green"]],
      ["And what happens then?", "Ce se face cu boabele? „Then they are…”", "Then they are roasted and turn brown.", ["roast*", "brown", "ground", "grind", "dried", "heated"]],
      ["Last question: how do you like your coffee?", "„I like my coffee…” Dacă nu bei cafea, spune asta.", "I like my coffee with milk.", ["milk", "sugar", "black", "strong", "sweet", "hot", "cold", "iced", "espresso", "cappuccino", "latte", "dont like", "do not like", "dont drink", "do not drink"]],
    ],
    closing: "Thank you! That was a delicious show.",
    slips: [
      { find: /\b(it|coffee|the plant) grow\b/, better: "it grows", why: "La „it” verbul primește -s." },
      { find: /\bbeans is\b/, better: "the beans are", why: "„Beans” este la plural." },
      { find: /\bi like (the )?coffee (black|strong|sweet)\b/, better: "I like my coffee…", why: "Când spui cum o bei tu, se folosește „my coffee”." },
    ],
    words: [{ word: "the bean", ro: "boaba" }, { word: "to grow", ro: "a crește" }, { word: "to roast", ro: "a prăji (cafea)" }, { word: "at first", ro: "la început" }],
  },
  room: {
    lines: [
      ["The room is small but bright.", "The bed is next to the window.", "On the desk there are a lamp and an open book.", "The tea in the cup is still hot."],
      ["But there is nobody in the room.", "The window is open, and it's raining outside.", "Suddenly, something moves under the bed.", "It's a cat! And it has a sock in its mouth."],
    ],
    tags: [["small but bright", "the bed", "the desk", "the cup"], ["nobody", "the window", "under the bed", "the cat"]],
    exercises: [
      { type: "choice", skill: "Vocabular", sentence: "The bed is next to the ___.", ro: "Patul este lângă fereastră.", options: ["window", "winter", "door", "floor", "wall"], answer: "window", explain: "„Window” este fereastra. „Wall” este peretele, iar „floor” podeaua.", context: [0, 1] },
      { type: "choice", skill: "Gramatică", sentence: "Something moves ___ the bed.", ro: "Ceva se mișcă sub pat.", options: ["under", "on", "next", "between", "in"], answer: "under", explain: "„Under” înseamnă sub. „Next” ar avea nevoie de „to”.", context: [1, 2] },
      { type: "verb", skill: "Gramatică", sentence: "Look! It ___ outside.", verb: "to rain, acum", ro: "Uite! Afară plouă.", answers: ["is raining"], explain: "Pentru ce se întâmplă chiar acum: „is” + verb cu -ing.", context: [1, 1] },
      { type: "order", skill: "Propoziții", tokens: ["On", "the desk", "there is", "a lamp"], ro: "Pe birou este o lampă.", answers: ["On the desk there is a lamp", "There is a lamp on the desk"], explain: "„There is” arată că un lucru se află undeva.", context: [0, 2] },
    ],
    turns: [
      ["Hi! What's your room like?", "„My room is…” și un adjectiv: small, big, bright…", "My room is small but bright.", ["small", "big", "large", "little", "tiny", "bright", "dark", "cosy", "cozy", "nice", "beautiful", "clean", "messy", "tidy", "quiet", "warm", "cold", "comfortable", "white", "blue", "green", "modern", "old"]],
      ["What is next to your bed?", "„Next to my bed there is…”", "Next to my bed there is a window.", furniture],
      ["And what do you have on your desk?", "„On my desk I have…”", "On my desk I have a lamp and a laptop.", ["lamp", "laptop", "computer", "book*", "notebook*", "phone", "pen*", "cup", "mug", "plant*", "monitor", "paper*", "keyboard", "headphones", "nothing", "photo*", "dont have"]],
      ["What do you like most in your room?", "„I like…”", "I like the window.", ["like", "love", "favourite", "favorite"]],
    ],
    closing: "That sounds lovely! Can I sleep there?",
    slips: [
      { find: /\bnext (my|the) bed\b/, better: "next to my bed", why: "„Next” are nevoie de „to”." },
      { find: /\bin (my |the )desk\b/, better: "on my desk", why: "„On” înseamnă pe, „in” înseamnă în." },
      { find: /\bis (many|two|three|some books)\b/, better: "there are…", why: "La plural se folosește „are”." },
    ],
    words: [{ word: "next to", ro: "lângă" }, { word: "under", ro: "sub" }, { word: "there is / there are", ro: "este / sunt (se află)" }, { word: "bright", ro: "luminos" }],
  },
  airport: {
    lines: [
      ["The plane has landed, but Alex's suitcase isn't there.", "Hello! Can I help you?", "Yes, please. I can't find my suitcase.", "I'm sorry. What does it look like?", "It's small and green, with wheels."],
      ["What's your flight number?", "I came from Bucharest, on flight two zero four.", "I've found it! Your suitcase is still in Bucharest.", "When will it arrive?", "Tomorrow morning. We'll bring it to your hotel.", "What a relief! But Alex needs a toothbrush."],
    ],
    exercises: [
      { type: "choice", skill: "Vocabular", sentence: "What's your ___ number?", ro: "Care este numărul zborului?", options: ["flight", "fight", "ticket", "travel", "plane"], answer: "flight", explain: "„Flight” este zborul. „Fight” înseamnă luptă.", context: [1, 0] },
      { type: "choice", skill: "Gramatică", sentence: "What does it look ___?", ro: "Cum arată?", options: ["like", "as", "how", "at", "for"], answer: "like", explain: "„What does it look like?” este întrebarea întreagă pentru „cum arată?”.", context: [0, 3] },
      { type: "verb", skill: "Gramatică", sentence: "The plane has ___.", verb: "to land, present perfect", ro: "Avionul a aterizat.", answers: ["landed"], explain: "După „has” vine participiul. La verbele regulate, acesta se termină în -ed.", context: [0, 0] },
      { type: "order", skill: "Propoziții", tokens: ["Your suitcase", "is", "still", "in Bucharest"], ro: "Valiza dumneavoastră este încă la București.", answers: ["Your suitcase is still in Bucharest", "Your suitcase still is in Bucharest"], explain: "„Still” stă de obicei după „is”.", context: [1, 2] },
    ],
    turns: [
      ["Hello! Can I help you?", "„I can't find my…”", "Yes, I can't find my suitcase.", ["suitcase", "luggage", "bag", "baggage", "backpack"]],
      ["I'm sorry. What does it look like?", "Spune cât de mare este și ce culoare are: „It's… and…”", "It's big and black.", ["big", "small", "large", "medium", "little", "huge"], ["black", "blue", "red", "green", "grey", "gray", "white", "brown", "yellow", "pink", "orange", "purple"]],
      ["Where did you come from?", "„I came from…”", "I came from Bucharest.", ["from", "bucharest", "romania", "bucuresti", "cluj", "iasi", "timisoara"]],
      ["I've found it! It arrives tomorrow. Where should we send it?", "La hotel sau la o adresă: „To my…”", "To my hotel, please.", ["hotel", "address", "home", "house", "apartment", "flat", "hostel", "street", "airport"]],
    ],
    closing: "Perfect. We'll call you tomorrow morning. Enjoy your stay!",
    slips: [
      { find: /\bi (do not|dont) find my\b/, better: "I can't find my…", why: "Când cauți ceva și nu reușești, se spune „can't find”." },
      { find: /\bluggages\b/, better: "luggage", why: "„Luggage” nu are plural." },
    ],
    words: [{ word: "the suitcase", ro: "valiza" }, { word: "the flight", ro: "zborul" }, { word: "What does it look like?", ro: "Cum arată?" }, { word: "to arrive", ro: "a ajunge" }],
  },
});
