const allQuestions = {
  Math: [
    {
      question: "What is 5 + 7?",
      answers: [
        { text: "10", correct: false },
        { text: "12", correct: true },
        { text: "11", correct: false },
        { text: "13", correct: false }
      ]
    },
    {
      question: "What is 9 x 3?",
      answers: [
        { text: "27", correct: true },
        { text: "18", correct: false },
        { text: "24", correct: false },
        { text: "30", correct: false }
      ]
    },
    {
      question: "What is the square root of 81?",
      answers: [
        { text: "9", correct: true },
        { text: "8", correct: false },
        { text: "7", correct: false },
        { text: "6", correct: false }
      ]
    },
    {
      question: "Solve: 15 - 4 × 2",
      answers: [
        { text: "7", correct: true },
        { text: "22", correct: false },
        { text: "11", correct: false },
        { text: "19", correct: false }
      ]
    },
    {
      question: "What is 100 divided by 10?",
      answers: [
        { text: "10", correct: true },
        { text: "1000", correct: false },
        { text: "1", correct: false },
        { text: "0", correct: false }
      ]
    },
    {
      question: "What is the value of π (pi) to 2 decimal places?",
      answers: [
        { text: "3.14", correct: true },
        { text: "2.14", correct: false },
        { text: "3.00", correct: false },
        { text: "3.41", correct: false }
      ]
    },
    {
      question: "What is 25% of 200?",
      answers: [
        { text: "50", correct: true },
        { text: "25", correct: false },
        { text: "100", correct: false },
        { text: "75", correct: false }
      ]
    },
    {
      question: "What comes after 999?",
      answers: [
        { text: "1000", correct: true },
        { text: "100", correct: false },
        { text: "9999", correct: false },
        { text: "101", correct: false }
      ]
    },
    {
      question: "What is 2 to the power of 3?",
      answers: [
        { text: "8", correct: true },
        { text: "6", correct: false },
        { text: "4", correct: false },
        { text: "10", correct: false }
      ]
    },
    {
      question: "What is the sum of angles in a triangle?",
      answers: [
        { text: "180°", correct: true },
        { text: "360°", correct: false },
        { text: "90°", correct: false },
        { text: "270°", correct: false }
      ]
    }
  ],

  Science: [
    {
      question: "What planet is known as the Red Planet?",
      answers: [
        { text: "Mars", correct: true },
        { text: "Venus", correct: false },
        { text: "Jupiter", correct: false },
        { text: "Saturn", correct: false }
      ]
    },
    {
      question: "What gas do plants absorb from the atmosphere?",
      answers: [
        { text: "Carbon Dioxide", correct: true },
        { text: "Oxygen", correct: false },
        { text: "Nitrogen", correct: false },
        { text: "Helium", correct: false }
      ]
    },
    {
      question: "What is the boiling point of water?",
      answers: [
        { text: "100°C", correct: true },
        { text: "0°C", correct: false },
        { text: "50°C", correct: false },
        { text: "212°C", correct: false }
      ]
    },
    {
      question: "Which organ pumps blood through the body?",
      answers: [
        { text: "Heart", correct: true },
        { text: "Lungs", correct: false },
        { text: "Liver", correct: false },
        { text: "Brain", correct: false }
      ]
    },
    {
      question: "Which part of the plant makes food?",
      answers: [
        { text: "Leaves", correct: true },
        { text: "Roots", correct: false },
        { text: "Stem", correct: false },
        { text: "Flower", correct: false }
      ]
    },
    {
      question: "Which is the largest planet in our solar system?",
      answers: [
        { text: "Jupiter", correct: true },
        { text: "Earth", correct: false },
        { text: "Mars", correct: false },
        { text: "Saturn", correct: false }
      ]
    },
    {
      question: "What force keeps us on the ground?",
      answers: [
        { text: "Gravity", correct: true },
        { text: "Magnetism", correct: false },
        { text: "Friction", correct: false },
        { text: "Air pressure", correct: false }
      ]
    },
    {
      question: "How many legs does a spider have?",
      answers: [
        { text: "8", correct: true },
        { text: "6", correct: false },
        { text: "10", correct: false },
        { text: "12", correct: false }
      ]
    },
    {
      question: "Which gas do humans breathe in?",
      answers: [
        { text: "Oxygen", correct: true },
        { text: "Carbon Dioxide", correct: false },
        { text: "Nitrogen", correct: false },
        { text: "Hydrogen", correct: false }
      ]
    },
    {
      question: "What is H2O commonly known as?",
      answers: [
        { text: "Water", correct: true },
        { text: "Hydrogen", correct: false },
        { text: "Oxygen", correct: false },
        { text: "Salt", correct: false }
      ]
    }
  ],
  English: [
    {
      question: "What is the plural of 'child'?",
      answers: [
        { text: "children", correct: true },
        { text: "childs", correct: false },
        { text: "childes", correct: false },
        { text: "childer", correct: false }
      ]
    },
    {
      question: "Which word is a verb?",
      answers: [
        { text: "run", correct: true },
        { text: "quick", correct: false },
        { text: "beautiful", correct: false },
        { text: "happiness", correct: false }
      ]
    },
    {
      question: "What is the opposite of 'happy'?",
      answers: [
        { text: "sad", correct: true },
        { text: "angry", correct: false },
        { text: "glad", correct: false },
        { text: "joyful", correct: false }
      ]
    },
    {
      question: "Which word is a noun?",
      answers: [
        { text: "apple", correct: true },
        { text: "run", correct: false },
        { text: "fast", correct: false },
        { text: "blue", correct: false }
      ]
    },
    {
      question: "Choose the correct article: ___ apple",
      answers: [
        { text: "An", correct: true },
        { text: "A", correct: false },
        { text: "The", correct: false },
        { text: "No article", correct: false }
      ]
    },
    {
      question: "Which is a punctuation mark?",
      answers: [
        { text: "!", correct: true },
        { text: "@", correct: false },
        { text: "#", correct: false },
        { text: "$", correct: false }
      ]
    },
    {
      question: "What is the past tense of 'go'?",
      answers: [
        { text: "went", correct: true },
        { text: "goed", correct: false },
        { text: "going", correct: false },
        { text: "gone", correct: false }
      ]
    },
    {
      question: "Which of these is an adjective?",
      answers: [
        { text: "happy", correct: true },
        { text: "quickly", correct: false },
        { text: "run", correct: false },
        { text: "cat", correct: false }
      ]
    },
    {
      question: "What is a synonym for 'big'?",
      answers: [
        { text: "large", correct: true },
        { text: "small", correct: false },
        { text: "tiny", correct: false },
        { text: "thin", correct: false }
      ]
    },
    {
      question: "Which word completes this sentence: She ___ to school.",
      answers: [
        { text: "goes", correct: true },
        { text: "go", correct: false },
        { text: "gone", correct: false },
        { text: "going", correct: false }
      ]
    }
  ],

  "General Knowledge": [
    {
      question: "Which is the largest ocean?",
      answers: [
        { text: "Pacific", correct: true },
        { text: "Atlantic", correct: false },
        { text: "Indian", correct: false },
        { text: "Arctic", correct: false }
      ]
    },
    {
      question: "How many continents are there?",
      answers: [
        { text: "7", correct: true },
        { text: "6", correct: false },
        { text: "5", correct: false },
        { text: "8", correct: false }
      ]
    },
    {
      question: "Which country is known as the Land of the Rising Sun?",
      answers: [
        { text: "Japan", correct: true },
        { text: "China", correct: false },
        { text: "India", correct: false },
        { text: "Thailand", correct: false }
      ]
    },
    {
      question: "Which is the longest river in the world?",
      answers: [
        { text: "Nile", correct: true },
        { text: "Amazon", correct: false },
        { text: "Ganges", correct: false },
        { text: "Yangtze", correct: false }
      ]
    },
    {
      question: "How many days are there in a leap year?",
      answers: [
        { text: "366", correct: true },
        { text: "365", correct: false },
        { text: "364", correct: false },
        { text: "360", correct: false }
      ]
    },
    {
      question: "What is the capital of Australia?",
      answers: [
        { text: "Canberra", correct: true },
        { text: "Sydney", correct: false },
        { text: "Melbourne", correct: false },
        { text: "Brisbane", correct: false }
      ]
    },
    {
      question: "Which language is the most spoken worldwide?",
      answers: [
        { text: "English", correct: false },
        { text: "Mandarin Chinese", correct: true },
        { text: "Spanish", correct: false },
        { text: "Hindi", correct: false }
      ]
    },
    {
      question: "How many players are there in a cricket team?",
      answers: [
        { text: "11", correct: true },
        { text: "10", correct: false },
        { text: "12", correct: false },
        { text: "9", correct: false }
      ]
    },
    {
      question: "What is the national animal of India?",
      answers: [
        { text: "Tiger", correct: true },
        { text: "Elephant", correct: false },
        { text: "Peacock", correct: false },
        { text: "Lion", correct: false }
      ]
    },
    {
      question: "Which festival is known as the Festival of Lights?",
      answers: [
        { text: "Diwali", correct: true },
        { text: "Holi", correct: false },
        { text: "Eid", correct: false },
        { text: "Christmas", correct: false }
      ]
    }
  ],
  Social: [
    {
      question: "Who is known as the Father of the Nation in India?",
      answers: [
        { text: "Mahatma Gandhi", correct: true },
        { text: "Jawaharlal Nehru", correct: false },
        { text: "Sardar Patel", correct: false },
        { text: "Subhash Chandra Bose", correct: false }
      ]
    },
    {
      question: "Which is the highest court in India?",
      answers: [
        { text: "Supreme Court", correct: true },
        { text: "High Court", correct: false },
        { text: "District Court", correct: false },
        { text: "Civil Court", correct: false }
      ]
    },
    {
      question: "What is democracy?",
      answers: [
        { text: "Government by the people", correct: true },
        { text: "Rule by one person", correct: false },
        { text: "Government by kings", correct: false },
        { text: "Military rule", correct: false }
      ]
    },
    {
      question: "What is the capital of India?",
      answers: [
        { text: "New Delhi", correct: true },
        { text: "Mumbai", correct: false },
        { text: "Kolkata", correct: false },
        { text: "Chennai", correct: false }
      ]
    },
    {
      question: "Who was the first Prime Minister of India?",
      answers: [
        { text: "Jawaharlal Nehru", correct: true },
        { text: "Mahatma Gandhi", correct: false },
        { text: "Indira Gandhi", correct: false },
        { text: "Dr. Rajendra Prasad", correct: false }
      ]
    },
    {
      question: "When did India gain independence?",
      answers: [
        { text: "1947", correct: true },
        { text: "1950", correct: false },
        { text: "1930", correct: false },
        { text: "1942", correct: false }
      ]
    },
    {
      question: "Which state is known as the 'Land of Five Rivers'?",
      answers: [
        { text: "Punjab", correct: true },
        { text: "Haryana", correct: false },
        { text: "Bihar", correct: false },
        { text: "Uttar Pradesh", correct: false }
      ]
    }
  ]
};
   