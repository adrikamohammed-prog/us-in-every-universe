const SUPABASE_URL = "https://payogevfgpnlygktixqm.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_4FkDMmw8oCLhEWbry5MLxg_IKgmp9_Q";
const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
);

let currentUniverseId = null;

// ===================================
// US IN EVERY UNIVERSE
// Magical star background
// ===================================

const starBackground = document.getElementById("starBackground");

for (let i = 0; i < 180; i++) {
    const star = document.createElement("span");

    star.classList.add("star");

    const size = Math.random() * 2.5 + 0.5;

    star.style.width = `${size}px`;
    star.style.height = `${size}px`;

    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;

    star.style.animationDelay = `${Math.random() * 5}s`;
    star.style.animationDuration = `${2 + Math.random() * 4}s`;

    starBackground.appendChild(star);
}

/* =====================================
   ENTER THE MULTIVERSE
===================================== */

const enterButton = document.getElementById("enterButton");
const universeSection = document.getElementById("universes");

enterButton.addEventListener("click", () => {
    universeSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});

/* =====================================
   UNIVERSE STORY INTERACTIONS
===================================== */

const storyOverlay = document.getElementById("storyOverlay");
const closeStory = document.getElementById("closeStory");
const backToUniverses = document.getElementById("backToUniverses");

const universeCards = document.querySelectorAll(".universe-card");

const storyNumber = document.getElementById("storyNumber");
const storyTitle = document.getElementById("storyTitle");
const storySubtitle = document.getElementById("storySubtitle");

const storyDescription = document.getElementById("storyDescription");
const storyReason = document.getElementById("storyReason");

const universeStories = {
    tangled: {
    number: "UNIVERSE 01",
    title: "Tangled",
    subtitle: "Somewhere beyond the lanterns...",

    description: "In a world full of magic, floating lanterns, and unexpected adventures, Rapunzel finally gets to see the world beyond her tower. And somehow, a thief who was only supposed to help her ends up becoming one of the most important people in her life.",

    reason: "I think this universe reminds me of us for a couple of reasons. One of them is Rapunzel cutting her hair. I used to have really long hair, but after you told me you thought short hair would suit me, I ended up chopping it off. And honestly, I felt even prettier afterward. It reminds me of how sometimes the little things you say can change how I see myself. And then there's the flower!! I absolutely LOVE the flower from Tangled. It's actually one of the reasons lilies became my favorite flowers. I think it's so pretty, and I love that something from this movie became something I associate with myself too. I guess this universe holds little pieces of both of us. ♡",

    scene: "The lantern scene, when Rapunzel and Flynn watch the floating lanterns together. It's such a beautiful moment, and I love the idea of experiencing something magical with someone who makes ordinary moments feel extraordinary.",

    music: "I See the Light — Tangled",

    question: "If you were Flynn, would you have actually helped Rapunzel or just taken the crown and left? Be honest"
},

    howls: {
        number: "UNIVERSE 02",
        title: "Howl's Moving Castle",
        subtitle: "Somewhere between magic and the stars...",
       description: "A girl gets cursed and turned into an old woman, a wizard has a moving castle, and somehow they both end up changing each other's lives. Between the magic, the chaos, and Howl being dramatic, there's never a dull moment.",
       reason: "i'd let you have the moving castle, but you're dealing with calcifer because i'm NOT arguing with a talking fire.",
       question: "Would you rather live in Howl's moving castle or have your own magical house? And what would you even do with magic?"
    },
    spiderverse: {
    number: "UNIVERSE 03",
    title: "Spider-Verse",
    subtitle: "Somewhere between a thousand worlds...",
    description: "Imagine there being thousands of different universes, each with their own version of the people we know. Different lives, different choices, and completely different stories. Somewhere in all those universes, there's another version of us.",
    reason: "even if there are a million versions of you, i think i'd still be curious about every single one.",
    question: "If you could meet another version of yourself, what would you ask him first?"
},
aot: {
    number: "UNIVERSE 04",
    title: "Attack on Titan",
    subtitle: "Beyond the walls...",
    description: "A world surrounded by enormous walls, where humanity is constantly fighting to survive. Between the secrets, betrayals, and everything happening beyond the walls, there's never really a moment to relax.",
    reason: "if we're surviving this universe together, you're absolutely not allowed to wander off without telling me.",
    question: "Which character do you think you'd be most like in AOT? And how long do you think I'd survive?"
},
bleach: {
    number: "UNIVERSE 05",
    title: "Bleach",
    subtitle: "Where souls and worlds collide...",
    description: "A world where Soul Reapers protect the living from Hollows, and Ichigo somehow keeps getting dragged into one dangerous situation after another. Between the different realms, powerful enemies, and all the lore, there's always something happening.",
   reason: "you can explain all the Bleach lore to me, just don't get annoyed when i ask you the same question twice.",
   question: "If you could have any Zanpakuto, whose would you choose?"
},
cyberpunk: {
    number: "UNIVERSE 06",
    title: "Cyberpunk: Edgerunners",
    subtitle: "Somewhere beneath the neon lights...",
   description: "Night City is a place where everyone's chasing something, everything moves ridiculously fast, and nobody really knows what tomorrow will look like. But even in a city like that, there are still moments and people worth holding onto.",
    reason: "i don't think either of us has to have everything figured out right now. i just want us to enjoy what we have, make memories, and not let worrying about the future take away from the present.",
    question: "If you could change one thing about the ending of Edgerunners, what would it be? And do you think David could've had a different future?"
},
harrypotter: {
    number: "UNIVERSE 07",
    title: "Harry Potter",
    subtitle: "Somewhere beyond Platform 9¾...",
    description: "Letters arriving by owl, moving staircases, secret passages, and a school where even the simplest things can turn into an adventure. Hogwarts would honestly be such a fun place to explore.",
    reason: "i'm claiming the Room of Requirement for us. unlimited snacks, no responsibilities, and absolutely nobody bothering us.",
    question: "What's the first spell you'd want to learn in a Hogwarts house?"
},
"wall-e": {
    number: "UNIVERSE 08",
    title: "WALL-E",
    subtitle: "Somewhere beneath the same stars...",
    description: "Two little robots somehow find each other in a huge, lonely world. WALL-E is curious about everything, EVE is a little harder to impress, and together they end up having the sweetest little adventure.",
   reason: "i think it's really sweet how they don't need to say much to understand each other. sometimes the smallest moments end up meaning the most.",
   question: "Do you think you'd be more like WALL-E or EVE?"
},
avatar: {
    number: "UNIVERSE 09",
    title: "Avatar",
    subtitle: "Somewhere beneath Pandora's glowing skies...",
    description: "Pandora is honestly one of the prettiest worlds ever. Glowing forests, floating mountains, and creatures you've probably never seen before. There's just so much to explore, I don't think I'd ever get bored.",
    reason: "pandora would be beautiful on its own, but i feel like having you there would make the whole experience even better.",
    question: "Would you actually want to live on Pandora if you could? And what's the first thing you'd want to experience there?"
},
yourname: {
    number: "UNIVERSE 10",
    title: "Your Name",
    subtitle: "Somewhere between yesterday and tomorrow...",
    description: "Two people living completely different lives somehow become part of each other's worlds. They keep leaving little traces of themselves behind, trying to find someone they can't quite remember but somehow can't forget.",
   reason: "it's kind of crazy how someone can go from being a complete stranger to someone you want to tell every little thing that happens in your day.",
   question: "Do you believe some people are just meant to cross paths, or do you think it's all just a coincidence?"
},

littleprince: {
    number: "UNIVERSE 11",
    title: "The Little Prince",
    subtitle: "Somewhere beneath a sky full of stars...",
    description: "A little prince travels from planet to planet, meeting all kinds of unusual people along the way. But his journey teaches him that the things that matter most aren't always the biggest or most obvious.",
    reason: "out of all the stars in the sky, i feel like i'd still end up looking for the one you're under.",
    question: "What do you think makes someone genuinely irreplaceable? Like, what makes someone different from everyone else?"
},
demonslayer: {
    number: "UNIVERSE 12",
    title: "Demon Slayer",
    subtitle: "Somewhere beyond the pain...",
   description: "Among all the battles and heartbreak, there's the story of Akaza and Koyuki. They deserved so much more time together, and honestly, their story is one of the saddest parts of this universe.",
    reason: "i wish they could've had the chance to grow old together. they deserved a little more happiness after everything.",
    question: "If you could rewrite one part of Akaza's story, what would you change?"
},
jujutsu: {
    number: "UNIVERSE 13",
    title: "Jujutsu Kaisen",
    subtitle: "Somewhere between fate and forever...",
    description: "A world full of curses, dangerous missions, and sorcerers constantly getting themselves into impossible situations. But underneath all the chaos, there are friendships and connections that make the story so much more meaningful.",
   reason: "i promise i won't accidentally curse you. although i can't promise i won't annoy you.",
   question: "If you could have one cursed technique, which one would you choose?"
},
yourlie: {
    number: "UNIVERSE 14",
    title: "Your Lie in April",
    subtitle: "Somewhere between music and memories...",
    description: "A pianist who had lost his ability to hear music meets a violinist who brings color back into his world. Through music, they create memories that change the way they see life, even when things don't go as planned.",
    reason: "i wonder what song you'd associate with us. not necessarily a romantic one, just something that reminds you of me.",
    question: "If you had to choose one song that describes this chapter of your life, what would it be?"
},
starwars: {
    number: "UNIVERSE 15",
    title: "Star Wars",
    subtitle: "Somewhere among the stars...",
   description: "An entire galaxy full of different planets, strange creatures, space battles, and family drama that somehow never ends. There's always somewhere new to explore and something ridiculous happening.",
   reason: "i'd travel to a galaxy far, far away with you. but you're carrying the snacks, and i'm choosing where we go.",
   question: "Are you joining the Jedi or the dark side?"
}
};

function openUniverse(universe) {
    const story = universeStories[universe];
    currentUniverseId = universe;
    createUniverseParticles(universe);
    const cyberpunkMoon = document.getElementById("cyberpunkMoon");

if (cyberpunkMoon) {
    cyberpunkMoon.style.display = universe === "cyberpunk" ? "block" : "none";
}
    
// FULL-SCREEN, UNIVERSE-SPECIFIC PARTICLE SYSTEM

function createUniverseParticles(universe) {
    const layer = document.getElementById("universeParticles");
    if (!layer) return;

    const effects = {
        tangled: {
            symbols: ["✧", "✦", "✺", "·"],
            color: "#ffd36a",
            motion: "rise",
            count: 24,
            speed: [15, 24],
            size: [12, 22]
        },
        howls: {
            symbols: ["✦", "✧", "✺", "✷"],
            color: "#c9a5ff",
            motion: "swirl",
            count: 34,
            speed: [9, 17],
            size: [10, 20]
        },
        spiderverse: {
            symbols: ["◆", "✦", "✧", "✷"],
            color: "#ff55c8",
            secondary: "#55dfff",
            motion: "spark",
            count: 38,
            speed: [5, 11],
            size: [9, 19]
        },
        aot: {
            symbols: ["·", "✧", "✦"],
            color: "#d6c2a0",
            motion: "fall",
            count: 30,
            speed: [12, 22],
            size: [9, 17]
        },
        bleach: {
            symbols: ["✧", "✦", "❋", "·"],
            color: "#a9dcff",
            motion: "rise",
            count: 34,
            speed: [9, 17],
            size: [10, 19]
        },
        cyberpunk: {
            symbols: ["◆", "▸", "✦", "✧"],
            color: "#ff4fd8",
            secondary: "#55f5ff",
            motion: "spark",
            count: 42,
            speed: [4, 9],
            size: [9, 18]
        },
        harrypotter: {
            symbols: ["✦", "✧", "⚝", "·"],
            color: "#f5d783",
            motion: "rise",
            count: 34,
            speed: [12, 21],
            size: [10, 18]
        },
        "wall-e": {
            symbols: ["✦", "✧", "·", "✷"],
            color: "#d9e8ff",
            motion: "drift",
            count: 26,
            speed: [18, 28],
            size: [9, 17]
        },
        avatar: {
            symbols: ["✧", "✦", "❋", "✺"],
            color: "#65f5d5",
            motion: "pulse",
            count: 38,
            speed: [9, 17],
            size: [10, 20]
        },
        yourname: {
            symbols: ["✦", "✧", "✷", "·"],
            color: "#b8caff",
            motion: "fall",
            count: 32,
            speed: [14, 24],
            size: [10, 18]
        },
        littleprince: {
            symbols: ["✦", "✧", "★", "·"],
            color: "#ffe49a",
            motion: "drift",
            count: 27,
            speed: [17, 27],
            size: [10, 20]
        },
        demonslayer: {
            symbols: ["✿", "❀", "✧", "❁"],
            color: "#e9a8d5",
            motion: "fall",
            count: 35,
            speed: [10, 18],
            size: [13, 23]
        },
        jujutsu: {
            symbols: ["✦", "✧", "◆", "✺"],
            color: "#bd8aff",
            motion: "swirl",
            count: 38,
            speed: [6, 13],
            size: [10, 20]
        },
        yourlie: {
            symbols: ["🌸", "✿", "❀", "✧"],
            color: "#ffb4cc",
            motion: "fall",
            count: 36,
            speed: [11, 19],
            size: [13, 22]
        },
        starwars: {
            symbols: ["✦", "★", "✧", "·"],
            color: "#b8caff",
            motion: "drift",
            count: 32,
            speed: [15, 25],
            size: [9, 18]
        }
    };

    const effect = effects[universe] || effects.tangled;

    layer.innerHTML = "";
    layer.dataset.universe = universe;
    layer.classList.add("particles-active");

    for (let i = 0; i < effect.count; i++) {
        const particle = document.createElement("span");
        const symbol = effect.symbols[
            Math.floor(Math.random() * effect.symbols.length)
        ];

        particle.className = `universe-particle particle-${effect.motion}`;
        particle.textContent = symbol;

        const useSecondary = effect.secondary && Math.random() > 0.5;

        particle.style.color = useSecondary ? effect.secondary : effect.color;
        particle.style.left = Math.random() * 100 + "%";
        particle.style.animationDelay = -(Math.random() * effect.speed[1]) + "s";
        particle.style.animationDuration =
            effect.speed[0] + Math.random() * (effect.speed[1] - effect.speed[0]) + "s";
        particle.style.fontSize =
            effect.size[0] + Math.random() * (effect.size[1] - effect.size[0]) + "px";
        particle.style.setProperty("--drift", (Math.random() * 160 - 80) + "px");
        particle.style.setProperty("--rotation", (Math.random() * 360) + "deg");

        layer.appendChild(particle);
    }
}

// CLEAR PARTICLES WHEN A STORY CLOSES

function clearUniverseParticles() {
    const layer = document.getElementById("universeParticles");
    if (!layer) return;

    layer.classList.remove("particles-active");
    layer.innerHTML = "";
    delete layer.dataset.universe;
}

document.getElementById("closeStory")?.addEventListener("click", clearUniverseParticles);
document.getElementById("backToUniverses")?.addEventListener("click", clearUniverseParticles);


    if (!story) return;


    storyNumber.textContent = story.number;
    storyTitle.textContent = story.title;
    storySubtitle.textContent = story.subtitle;
    storyDescription.textContent = story.description;
    storyReason.textContent = story.reason;
    document.getElementById("storyQuestion").textContent = story.question;
    storyQuestion.textContent = story.question;
storyImage.className = "story-image";
storyImage.classList.add("portal-active");
setTimeout(() => {
    storyImage.classList.add("portal-reveal");
    storyImage.classList.remove("portal-active");
}, 2500);

if (universe === "tangled") {
    storyImage.classList.add("tangled-scene");
}

if (universe === "howls") {
    storyImage.classList.add("howls-scene");
}
if (universe === "spiderverse") {
    storyImage.classList.add("spiderverse-scene");
}
if (universe === "aot") {
    storyImage.classList.add("aot-scene");
}
if (universe === "bleach") {
    storyImage.classList.add("bleach-scene");
}
if (universe === "cyberpunk") {
    storyImage.classList.add("cyberpunk-scene");
}
if (universe === "harrypotter") {
    storyImage.classList.add("harrypotter-scene");
}
if (universe === "wall-e") {
    storyImage.classList.add("walle-scene");
}
if (universe === "avatar") {
    storyImage.classList.add("avatar-scene");
}
if (universe === "yourname") {
    storyImage.classList.add("yourname-scene");
}
if (universe === "littleprince") {
    storyImage.classList.add("littleprince-scene");
}
if (universe === "demonslayer") {
    storyImage.classList.add("demonslayer-scene");
}
if (universe === "jujutsu") {
    storyImage.classList.add("jujutsu-scene");
}
if (universe === "yourlie") {
    storyImage.classList.add("yourlie-scene");
}
if (universe === "starwars") {
    storyImage.classList.add("starwars-scene");
}
    storyOverlay.classList.add("open");
    document.body.style.overflow = "hidden";
}

function closeUniverse() {
    storyOverlay.classList.remove("open");
    document.body.style.overflow = "";
}

universeCards.forEach(card => {
    card.addEventListener("click", () => {
        openUniverse(card.dataset.universe);
    });
});

closeStory.addEventListener("click", closeUniverse);
backToUniverses.addEventListener("click", closeUniverse);

storyOverlay.addEventListener("click", event => {
    if (event.target === storyOverlay) {
        closeUniverse();
    }
});
document.getElementById("saveAnswer").addEventListener("click", async () => {
    const answerBox = document.getElementById("universeAnswer");
    const answerStatus = document.getElementById("answerStatus");

    const answer = answerBox.value.trim();

    if (!answer) {
        answerStatus.textContent = "You haven't written anything yet ♡";
        return;
    }

    answerStatus.textContent = "Sending your answer...";

    const { error } = await supabaseClient
        .from("universe_answers")
        .insert({
            universe_id: currentUniverseId,
            answer: answer
        });

    if (error) {
        console.error(error);
        answerStatus.textContent = "Something went wrong. Try again ♡";
        return;
    }

    answerStatus.textContent = "Your answer has been saved ♡";
    answerBox.value = "";
});
// FULL-SCREEN UNIVERSE PARTICLE GENERATOR

function createUniverseParticles(universe) {
    const particleLayer = document.getElementById("universeParticles");

    const particleStyles = {
        tangled: ["✦", "✧", "✨", "🕯"],
        howls: ["✦", "✧", "✺", "✨"],
        spiderverse: ["✦", "◆", "✧", "✷"],
        aot: ["✦", "·", "✧", "🔥"],
        bleach: ["✧", "✦", "❋", "·"],
        cyberpunk: ["◆", "✦", "▸", "✧"],
        harrypotter: ["✦", "✧", "⚝", "✨"],
        "wall-e": ["✦", "✧", "·", "✷"],
        avatar: ["✧", "✦", "❋", "✺"],
        yourname: ["✦", "✧", "✷", "·"],
        littleprince: ["✦", "✧", "★", "✨"],
        demonslayer: ["✿", "❀", "✧", "✦"],
        jujutsu: ["✦", "✧", "◆", "✺"],
        yourlie: ["🌸", "✿", "❀", "✧"],
        starwars: ["✦", "★", "✧", "·"]
    };

    const particles = particleStyles[universe] || ["✦", "✧", "✨"];
    const particleColors = {
    tangled: "#ffd36a",
    howls: "#c9a5ff",
    spiderverse: "#ff55c8",
    aot: "#d6c2a0",
    bleach: "#a9dcff",
    cyberpunk: "#ff4fd8",
    harrypotter: "#f5d783",
    "wall-e": "#d9e8ff",
    avatar: "#65f5d5",
    yourname: "#b8caff",
    littleprince: "#ffe49a",
    demonslayer: "#e9a8d5",
    jujutsu: "#bd8aff",
    yourlie: "#ffb4cc",
    starwars: "#b8caff"
};

    particleLayer.innerHTML = "";

    for (let i = 0; i < 35; i++) {
        const particle = document.createElement("span");

        particle.className = "universe-particle";
        particle.style.color = particleColors[universe] || "#f4d9ff";
        particle.textContent = particles[
            Math.floor(Math.random() * particles.length)
        ];

        particle.style.left = Math.random() * 100 + "%";
        particle.style.animationDelay = Math.random() * 12 + "s";
        particle.style.animationDuration = (10 + Math.random() * 15) + "s";
        particle.style.fontSize = (10 + Math.random() * 16) + "px";
        particle.style.setProperty("--drift", (Math.random() * 120 - 60) + "px");

        particleLayer.appendChild(particle);
    }
}

// OPEN WHEN YOU MISS ME — LETTER INTERACTION

const openLetterButton = document.getElementById("openLetter");
const closeLetterButton = document.getElementById("closeLetter");
const letterOverlay = document.getElementById("letterOverlay");

if (openLetterButton && letterOverlay) {
    openLetterButton.addEventListener("click", () => {
        letterOverlay.classList.add("active");
        document.body.style.overflow = "hidden";
    });
}

function closeLoveLetter() {
    if (!letterOverlay) return;

    letterOverlay.classList.remove("active");
    document.body.style.overflow = "";
}

if (closeLetterButton) {
    closeLetterButton.addEventListener("click", closeLoveLetter);
}

if (letterOverlay) {
    letterOverlay.addEventListener("click", (event) => {
        if (event.target === letterOverlay) {
            closeLoveLetter();
        }
    });
}

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeLoveLetter();
    }
});

// NINE MONTH ANNIVERSARY LETTER INTERACTION

const openAnniversaryButton = document.getElementById("openAnniversary");
const closeAnniversaryButton = document.getElementById("closeAnniversary");
const anniversaryOverlay = document.getElementById("anniversaryOverlay");

function closeAnniversaryLetter() {
    if (!anniversaryOverlay) return;

    anniversaryOverlay.classList.remove("active");
    document.body.style.overflow = "";
}

if (openAnniversaryButton && anniversaryOverlay) {
    openAnniversaryButton.addEventListener("click", () => {
        anniversaryOverlay.classList.add("active");
        document.body.style.overflow = "hidden";
    });
}

if (closeAnniversaryButton) {
    closeAnniversaryButton.addEventListener("click", closeAnniversaryLetter);
}

if (anniversaryOverlay) {
    anniversaryOverlay.addEventListener("click", (event) => {
        if (event.target === anniversaryOverlay) {
            closeAnniversaryLetter();
        }
    });
}

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeAnniversaryLetter();
    }
});

/* ========================================
   KEEPSAKE MESSAGES
======================================== */

const keepsakeMessages = {
    skyblue: {
        title: "Sky Blue 🩵",
        message: "Something about this color just reminds me of you now. Maybe because it's your favorite, or maybe because I've gotten so used to associating little things with you. Either way, I don't think I'll ever see this shade without thinking of you."
    },

    orchids: {
        title: "Orchids 🌸",
        message: "I know these are your favorite flowers, so obviously they had to have their own little place here. I think they're really pretty, and I hope you know that whenever I see them, I'll probably think of you."
    },

    lavender: {
        title: "Lavender 💜",
        message: "I know lavender is your second favorite, and I don't think you've realized how much lavender has slowly made its way into my life too. There's the little fake lavender plant you gave me, and then the lavender-scented candle and diffuser. It's cute how I have all these little lavender things around me that remind me of you. It's almost like you left a little piece of yourself with me."
    },

    spiderlilies: {
        title: "Spider Lilies 🌺",
        message: "Your third favorite plant!! It's funny because lilies are actually my favorite flowers, and even though spider lilies aren't exactly the same, I think that's part of why I feel a little connected to this one. It's like we have our own little overlap in something we both find pretty."
    },

    redpanda: {
        title: "Red Pandas 🐼",
        message: "I still remember you telling me that red pandas are your favorite animal. Did you know they wrap their fluffy tails around themselves like blankets when they're cold? I thought that was ridiculously cute. Almost as cute as the person who told me they're his favorite. 🤭"
    },

    gummies: {
        title: "Gummies 🍬",
        message: "A little something for your sweet tooth. I feel like I could put a whole bag in front of you and you'd somehow make them disappear. I hope you save me some, though. I'm not asking for much. 😭"
    },

    warheads: {
        title: "Warheads 🍋",
        message: "Your dedication to eating things that make your face physically regret existing needs to be studied. Especially those sour sprays and drops. I genuinely don't understand how you enjoy something that sour, but I guess that's just another one of your little quirks."
    },

    gatorade: {
        title: "Gatorade 🥤",
        message: "Can't forget your Gatorade. Specifically the blue one, because apparently even your drinks have to match your favorite color. I feel like I could recognize your drink order by now."
    },

    pinkredbull: {
        title: "Pink Red Bull 🩷",
        message: "I love Red Bull too, so obviously I had to include this one. I still think about our sixth date in Reston when we both had Red Bull together. It's such a small memory, but I love that I can look at something as random as a can of Red Bull and immediately think about that day with you."
    },

    cheezits: {
        title: "Cheez-Its 🧀",
        message: "These are actually my favorite too!! My sister brings me a pack almost every day, and every single time I see one, I end up thinking about you because I know they're your favorite as well. Imagine having the same favorite snack. I guess we have more in common than we thought. 😭"
    },

    hotcheetos: {
        title: "Hot Cheetos Fries 🌶️",
        message: "You never actually told me these were your favorite, but I remember seeing you buy them that one time. I don't know why, but I just had a feeling you liked them. See? I notice things even when you don't tell me."
    },

    aot: {
        title: "Attack on Titan ⚔️",
        message: "THE FIRST ANIME I EVER WATCHED FOR YOU. 😭 I still remember getting into it because of you, even though some of those scenes had me questioning whether I could keep watching without losing my appetite. But honestly, getting to experience something you loved and finally understand why you enjoyed it made me feel even closer to you. I think I'll always have a soft spot for this one because of that."
    },

    erwin: {
        title: "Erwin Smith 🪽",
        message: "ERWIN SMITH. Your favorite character, so obviously he deserves his own little spot here. I feel like I already know how much you love this man. 😭"
    },

    jjk: {
        title: "Jujutsu Kaisen 👁️",
        message: "I've actually never watched JJK, but I do remember playing Gojo with you on that Roblox 1v1 game. I may not know much about the anime, but at least I've had my little Gojo moment with you. 😭"
    },

    demonslayer: {
        title: "Demon Slayer 🌸",
        message: "One of your favorite anime!! I haven't watched this one myself, but I know how much you love it, so naturally it had to make an appearance here. Maybe one day you'll convince me to watch it too."
    },

    bleach: {
        title: "Bleach 🗡️",
        message: "Another one of your favorite anime. I might not know all the characters or understand the story, but I know this one means a lot to you. I think it's cute having little reminders of all the things you're into."
    },

    rayquaza: {
        title: "Rayquaza 🐉",
        message: "YOUR FAVORITE POKÉMON!! I still remember trying to find a Rayquaza plushie for you literally everywhere and somehow never managing to find one. I really did try, okay? 😭 One day I'll get my hands on one."
    },

    yourname: {
        title: "Your Name ☄️",
        message: "The second anime I watched for you!! And I actually ended up loving it. I'm so glad you recommended it to me because now it's one of those movies I'll always associate with you. I love that I got to experience something you already loved and end up loving it myself."
    },

    shinkai: {
        title: "Makoto Shinkai 🎬",
        message: "Your favorite anime movie director. I think I'll keep watching his movies, because every time you recommend something you love, I get to understand a little more about the things that make you, you. I want to see all the beautiful stories you've enjoyed too."
    },

    partynextdoor: {
        title: "PARTYNEXTDOOR 🎧",
        message: "Recognize!! I know that's your favorite song, and I still remember you telling me it reminds you of me. I don't think you understand how much I love knowing that there's a song you listen to and think of me. Now I can't hear it without thinking about you either."
    },

    
drake: {
    title: "Drake 🎵",
    message: "I swear Drake is everywhere in your playlist 😭 I feel like at this point I've heard enough of his songs just from being around you."
},


    weeknd: {
        title: "The Weeknd 🌙",
        message: "Late-night drives, city lights, and The Weeknd playing in the background. I feel like this belongs in one of your universes. I hope I get to experience more of those little moments with you."
    },

    
dontoliver: {
    title: "Don Toliver 🎶",
    message: "I still remember when you went to his concert and sent me your little photo dump afterward. I swear you looked SOOOOO FINEEE. Like ugh excuse meee??? I was going through those pics and couldn't get over how good you looked. ❤️"
},


    ysl: {
        title: "YSL MYSLF 🖤",
        message: "I remember you telling me you always wore this cologne whenever you came to see me. I don't think you realize how much I love your scent. It's one of those little things about you that I don't think I'll ever get tired of. I think I'd recognize you just by that scent."
    },

    cyberpunk: {
        title: "Cyberpunk 🌃",
        message: "I remember when you used to talk about Cyberpunk NONSTOP. 😭 I honestly never understood why you loved it so much until I finally watched it for you. And now I get it a little more. Especially the whole 'the moon is beautiful, isn't it?' thing. I think I'll always associate that line with you."
    },

    destiny: {
        title: "Destiny 2 🚀",
        message: "One of your favorite games, and one of those things I know you could probably talk about for ages. I don't know much about it, but I like knowing there's another whole world you enjoy spending time in. Maybe you'll have to introduce me to it sometime."
    },

    marvelrivals: {
        title: "Marvel Rivals 🦸",
        message: "I REMEMBER PLAYING THIS ON YOUR PC. I was such a noob, I'm actually embarrassed. 😭 Meanwhile, you were probably watching me struggle. I still think it's funny, and honestly, I'd play with you again even if I kept being terrible at it."
    },

    rushhour: {
        title: "Rush Hour 🚕",
        message: "YOU MADE ME WATCH THIS WHEN WE HAD OUR FIRST SLEEPOVER. 😭 I remember finding it so funny that I ended up watching all the other movies too. I guess you successfully converted me into a Rush Hour fan. I love that I have this little memory attached to a movie I probably wouldn't have watched otherwise."
    },

    tacobell: {
        title: "Taco Bell 🌮",
        message: "A very important part of your personality, apparently. I hope you know that if we're ever getting food and you suggest Taco Bell, I'm not even going to be surprised. At this point, I should probably know your entire order."
    },

    bajablast: {
        title: "Baja Blast 💙",
        message: "I still remember you saying you wouldn't buy Baja Blast unless it came with a deal because apparently it's unhealthy. 😭 Imagine being so particular about a drink. I haven't forgotten that conversation, and I don't think I ever will."
    },

    mclaren: {
        title: "McLaren P1 🏎️",
        message: "I can already imagine you seeing one of these in person and completely forgetting everything else around you. Honestly, I'd probably find that adorable. I hope you get to see one up close someday."
    },

    norway: {
        title: "Norway 🇳🇴",
        message: "I remember how much you talked about Norway and how it's the best country you've visited. I honestly love listening to you talk about places you've been and things you love. I hope you get to visit it again someday, and I hope I get to hear all about it."
    },

    doctor: {
        title: "Future Doctor 🩺",
        message: "One of my favorite things about you is that you have something you're working towards. I hope you never lose sight of the things you want to accomplish. I know becoming a doctor means a lot to you, and I hope you always remember that I'll be rooting for you."
    },

    blacksuit: {
        title: "Black Suits 🤵",
        message: "Every time we go to the mall, somehow we're looking at black suits again, and somehow you never actually buy one. 😭 But I genuinely love suit shopping with you and getting to give you my opinion. I think we need another trip, and maybe one day you'll finally find the one you want."
    },

    november: {
        title: "November 🍂",
        message: "Your birthday month!! A whole month dedicated to the fact that you were born. And honestly, I'm pretty glad you were. I hope every November reminds you how special you are to the people who love you."
    },

    scorpio: {
        title: "Scorpio ♏",
        message: "Your little Scorpio corner. ♡ I had to include it because it's another little detail that belongs to you. I think it's funny how even the smallest things about you have somehow found their way into this little universe."
    }
};


/* ========================================
   KEEPSAKE CARD INTERACTIONS
======================================== */

const keepsakePopup = document.getElementById("keepsakePopup");
const keepsakePopupTitle = document.getElementById("keepsakePopupTitle");
const keepsakePopupMessage = document.getElementById("keepsakePopupMessage");
const closeKeepsakeButton = document.getElementById("closeKeepsake");

document.querySelectorAll(".keepsake-card").forEach((card) => {
    card.addEventListener("click", () => {
        const keepsakeId = card.dataset.keepsake;
        const keepsake = keepsakeMessages[keepsakeId];

        if (!keepsake || !keepsakePopup) return;

        keepsakePopupTitle.textContent = keepsake.title;
        keepsakePopupMessage.textContent = keepsake.message;

        keepsakePopup.classList.add("active");
        document.body.style.overflow = "hidden";
    });
});

function closeKeepsakePopup() {
    if (!keepsakePopup) return;

    keepsakePopup.classList.remove("active");
    document.body.style.overflow = "";
}

if (closeKeepsakeButton) {
    closeKeepsakeButton.addEventListener("click", closeKeepsakePopup);
}

if (keepsakePopup) {
    keepsakePopup.addEventListener("click", (event) => {
        if (event.target === keepsakePopup) {
            closeKeepsakePopup();
        }
    });
}

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeKeepsakePopup();
    }
});
// SECRET LITTLE SURPRISE
const secretStar = document.getElementById("secretStar");
const secretMessage = document.getElementById("secretMessage");
const closeSecret = document.getElementById("closeSecret");

function openSecretMessage() {
    secretMessage.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeSecretMessage() {
    secretMessage.classList.remove("active");
    document.body.style.overflow = "";
}

if (secretStar) {
    secretStar.addEventListener("click", openSecretMessage);
}

if (closeSecret) {
    closeSecret.addEventListener("click", closeSecretMessage);
}

if (secretMessage) {
    secretMessage.addEventListener("click", (event) => {
        if (event.target === secretMessage) {
            closeSecretMessage();
        }
    });
}

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeSecretMessage();
    }
});
// CYBERPUNK DREAM JOURNAL
const cyberpunkMoonButton = document.getElementById("cyberpunkMoon");
const dreamPopup = document.getElementById("dreamPopup");
const closeDreamPopupButton = document.getElementById("closeDreamPopup");

function openDreamPopup() {
    if (!dreamPopup) return;

    dreamPopup.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeDreamPopup() {
    if (!dreamPopup) return;

    dreamPopup.classList.remove("active");
    document.body.style.overflow = "";
}

if (cyberpunkMoonButton) {
    cyberpunkMoonButton.addEventListener("click", openDreamPopup);
}

if (closeDreamPopupButton) {
    closeDreamPopupButton.addEventListener("click", closeDreamPopup);
}

if (dreamPopup) {
    dreamPopup.addEventListener("click", (event) => {
        if (event.target === dreamPopup) {
            closeDreamPopup();
        }
    });
}

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeDreamPopup();
    }
});
// SAVE CYBERPUNK DREAM PROGRESS
const dreamCheckboxes = document.querySelectorAll(
    '.dream-item input[type="checkbox"]'
);

const savedDreams = JSON.parse(
    localStorage.getItem("ourDreamProgress") || "null"
);

dreamCheckboxes.forEach((checkbox, index) => {
    if (savedDreams && savedDreams[index] !== undefined) {
        checkbox.checked = savedDreams[index];
    }

    checkbox.addEventListener("change", () => {
        const dreamProgress = Array.from(dreamCheckboxes).map(
            (item) => item.checked
        );

        localStorage.setItem(
            "ourDreamProgress",
            JSON.stringify(dreamProgress)
        );
    });
});