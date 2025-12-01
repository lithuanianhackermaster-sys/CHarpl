
// --- 1. Define Core Content (Modern C#) ---

const coreChapters = [
    {
        id: "chapter-1",
        title: "Chapter 1: Modern C# Basics",
        lessons: [
            {
                id: "l1-1",
                title: "Hello World (Top-Level)",
                steps: [
                    {
                        type: "theory",
                        content: "Welcome to **CSharpl**! We are learning the newest C#.\n\nIn modern C#, we don't need a lot of boilerplate code. We can just write commands directly!\n\n<div class='visual-container'><div class='computer-anim'><div class='computer-screen'><div class='code-line'></div><div class='code-line'></div></div><div class='speech-bubble'>Hello!</div></div></div>\n\nCommand: `Console.WriteLine(\"Hello\");`\n\nDon't forget the semicolon `;` at the end!"
                    },
                    {
                        type: "quiz",
                        question: "What is the modern way to write a simple program?",
                        options: ["public static void Main...", "Just write the code!", "import CSharp;", "void Start()"],
                        correct: 1,
                        explanation: "With Top-Level Statements, you can just write your code without the class/method wrapper."
                    },
                    {
                        type: "code",
                        instruction: "Print \"Hello CSharpl\" to the console.",
                        initial: "Console.WriteLine(______",
                        solution: "Console.WriteLine(\"Hello CSharpl\");",
                        fullSolution: "Console.WriteLine(\"Hello CSharpl\");",
                        explanation: "Simple and clean. Quotes for text, semicolon to end.",
                        checkRegex: /Console\.WriteLine\s*\(\s*"Hello CSharpl"\s*\)\s*;/
                    }
                ]
            },
            {
                id: "l1-2",
                title: "Variables & Interpolation",
                steps: [
                    {
                        type: "theory",
                        content: "We use `var` to let C# figure out the type for us. It's smart!\n\n* `var name = \"Birdy\";` (It knows it's a string)\n* `var score = 100;` (It knows it's an int)\n\n**String Interpolation**:\nTo mix text and variables, put a `$` before the quotes.\n\n`$\"Hello {name}\"` -> \"Hello Birdy\""
                    },
                    {
                        type: "quiz",
                        question: "How do we combine the variable 'name' into a string?",
                        options: ["\"Hello \" + name", "$\"Hello {name}\"", "String.Format...", "Both 1 and 2"],
                        correct: 3, 
                        explanation: "Both work, but `$\"Hello {name}\"` is the modern, cleaner way!"
                    },
                    {
                        type: "code",
                        instruction: "Create a variable `xp` with value 50.",
                        initial: "______ xp = 50;",
                        solution: "var xp = 50;",
                        fullSolution: "var xp = 50;",
                        explanation: "Use 'var' for automatic typing.",
                        checkRegex: /(var|int)\s+xp\s*=\s*50\s*;/
                    }
                ]
            }
        ]
    },
    {
        id: "chapter-2",
        title: "Chapter 2: Logic & Pattern Matching",
        lessons: [
            {
                id: "l2-1",
                title: "If Statements",
                steps: [
                    {
                        type: "theory",
                        content: "Logic is about making decisions.\n\n`if (score > 10) { ... }`\n\n**Modern Pattern Matching**:\nYou can check types and assign variables at the same time!\n\n`if (obj is int number) { ... }`\nThis checks if `obj` is an int, and if so, puts it in `number`."
                    },
                    {
                        type: "code",
                        instruction: "Check if `energy` is 100.",
                        initial: "var energy = 100;\nif (______) {\n    Console.WriteLine(\"Full Power!\");\n}",
                        solution: "energy == 100",
                        fullSolution: "var energy = 100;\nif (energy == 100) {\n    Console.WriteLine(\"Full Power!\");\n}",
                        explanation: "Use == for comparison.",
                        checkRegex: /if\s*\(\s*energy\s*==\s*100\s*\)/
                    }
                ]
            }
        ]
    }
];

// --- 2. Define Procedural Topics (Modern) ---

const proceduralTopics = [
    { name: "Loops", keyword: "foreach", modernNote: "Use `foreach` for cleaner iteration over collections." },
    { name: "Arrays", keyword: "[]", modernNote: "C# 12 introduces Collection Expressions: `int[] nums = [1, 2, 3];`" },
    { name: "Methods", keyword: "=>", modernNote: "Use Expression-Bodied Members for one-liners: `void Log() => Console.WriteLine();`" },
    { name: "Classes", keyword: "class", modernNote: "C# 12 Primary Constructors: `class User(string Name);`" },
    { name: "Inheritance", keyword: ":", modernNote: "Inheritance allows classes to share behavior." },
    { name: "Interfaces", keyword: "interface", modernNote: "Interfaces define contracts. C# 8 added default implementations." },
    { name: "Lists", keyword: "List", modernNote: "Lists are dynamic arrays. `List<string> names = [\"A\", \"B\"];`" },
    { name: "LINQ", keyword: "Select", modernNote: "LINQ simplifies data querying. `nums.Where(n => n > 10);`" },
    { name: "Exceptions", keyword: "try", modernNote: "Handle errors gracefully with try-catch blocks." },
    { name: "File I/O", keyword: "File", modernNote: "Use `await File.ReadAllTextAsync(...)` for non-blocking I/O." }
];

// --- 3. Helper: Generate Review Chapter ---

function generateReviewChapter(chapterIndex, previousContent) {
    const reviewLessons = [];
    
    // Create 5 review lessons
    for(let i=1; i<=5; i++) {
        const randomTopic = previousContent[Math.floor(Math.random() * previousContent.length)];
        
        reviewLessons.push({
            id: `rev-${chapterIndex}-${i}`,
            title: `Review: ${randomTopic.name}`,
            steps: [
                {
                    type: "theory",
                    content: `**Checkpoint!**\n\nLet's verify your knowledge of **${randomTopic.name}**.\n\n${randomTopic.modernNote || ""}`
                },
                {
                    type: "quiz",
                    question: `Which syntax or keyword is associated with ${randomTopic.name}?`,
                    options: ["var", "class", "void", randomTopic.keyword],
                    correct: 3,
                    explanation: `For ${randomTopic.name}, we often use '${randomTopic.keyword}'.`
                },
                {
                    type: "code",
                    instruction: `Write a snippet using the concept: ${randomTopic.name}`,
                    initial: "// Code here...",
                    solution: `// ${randomTopic.keyword}`,
                    checkRegex: new RegExp(randomTopic.keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i')
                }
            ]
        });
    }

    return {
        id: `chapter-review-${chapterIndex}`,
        title: `Review Checkpoint`, // No number to avoid confusion
        lessons: reviewLessons
    };
}

// --- 4. Build the Curriculum ---

const curriculum = [];
let learnedTopics = [
    { name: "Basics", keyword: "Console", modernNote: "Top-level statements simplify entry." },
    { name: "Variables", keyword: "var", modernNote: "Implicit typing with `var`." },
    { name: "Logic", keyword: "if", modernNote: "Pattern matching in `if` statements." }
]; 

let chapterCounter = 1; // Track actual chapter numbers

// A. Add Core Chapters
coreChapters.forEach(chapter => {
    // Update ID and Title to match counter
    chapter.title = chapter.title.replace(/Chapter \d+/, `Chapter ${chapterCounter}`);
    curriculum.push(chapter);
    chapterCounter++;
    
    // Logic for Core Reviews (every 2 chapters or if long)
    if (chapter.lessons.length > 4 || (chapterCounter - 1) % 2 === 0) {
        curriculum.push(generateReviewChapter(chapterCounter, learnedTopics));
    }
});

// B. Add Procedural Chapters
proceduralTopics.forEach((topic, index) => {
    const chapterId = `chapter-proc-${index}`;
    
    // Create a chapter
    const newChapter = {
        id: chapterId,
        title: `Chapter ${chapterCounter}: ${topic.name}`,
        lessons: []
    };

    // Generate 6 lessons per topic (Guarantees Review)
    const lessonCount = 6; 

    for (let i = 1; i <= lessonCount; i++) {
        newChapter.lessons.push({
            id: `l-proc-${index}-${i}`,
            title: `${topic.name} Practice ${i}`,
            steps: [
                {
                    type: "theory",
                    content: `**Modern C# Focus**: ${topic.name}\n\n${topic.modernNote}`
                },
                {
                    type: "code",
                    instruction: `Type the keyword for ${topic.name}: ${topic.keyword}`,
                    initial: "",
                    solution: topic.keyword,
                    checkRegex: new RegExp(topic.keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')) 
                }
            ]
        });
    }

    // Add to curriculum
    curriculum.push(newChapter);
    learnedTopics.push(topic);
    
    // Always add review after procedural chapters
    curriculum.push(generateReviewChapter(chapterCounter, learnedTopics));
    
    chapterCounter++;
});

// C. Final Game Chapter
curriculum.push({
    id: "chapter-final",
    title: "Final Chapter: Modern Game Dev",
    lessons: [
        {
            id: "game-1",
            title: "Game Loop",
            steps: [
                {
                    type: "theory",
                    content: "In modern frameworks like MonoGame or Unity, the Game Loop is king."
                },
                {
                    type: "code",
                    instruction: "Create a void Update method.",
                    initial: "void Update() { }",
                    solution: "void Update() { }",
                    checkRegex: /void\s+Update\s*\(\s*\)\s*\{\s*\}/
                }
            ]
        }
    ]
});

// Add Final Review after Game Dev Chapter
learnedTopics.push({ name: "Game Dev", keyword: "Update", modernNote: "Game loops drive the logic." });
curriculum.push(generateReviewChapter(chapterCounter, learnedTopics));

