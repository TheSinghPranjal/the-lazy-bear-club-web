export type AppStatus = "live" | "coming_soon" | "in_review" | "draft" | "archived";

export type AppCategory =
  | "Productivity"
  | "Trivia"
  | "Puzzle"
  | "Education"
  | "Health"
  | "Party"
  | "Other";

export interface StudioApp {
  id: string;
  name: string;
  tagline: string;
  description: string;
  features: string[];
  category: AppCategory;
  packageName: string;
  playStoreUrl?: string;
  appStoreUrl?: string;
  status: AppStatus;
  featured: boolean;
  icon: string;
  screenshots: string[];
  websiteUrl?: string;
  privacyPolicyUrl?: string;
  accentColor?: string;
}

export const STATUS_LABEL: Record<AppStatus, string> = {
  live: "Live",
  coming_soon: "Coming soon",
  in_review: "Coming soon",
  draft: "In development",
  archived: "Archived",
};

export const apps: StudioApp[] = [
  {
    id: "abode-home",
    name: "Abode Home",
    tagline: "Design rooms and apartments in 2D, then explore them in 3D.",
    description:
      "Abode Home helps you plan and visualize interior spaces before you build or renovate. Draw a professional blueprint, drop in furniture and finishes, then step into a real-time 3D preview — and export a PDF you can share.",
    features: [
      "Blueprint floor plans with accurate measurements",
      "Live sketch annotations on the plan",
      "Real-time 3D preview with orbit and isometric cameras",
      "Professional PDF export for clients and walkthroughs",
    ],
    category: "Productivity",
    packageName: "com.abodehome.app",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.abodehome.app",
    status: "live",
    featured: true,
    icon: "/apps/abode-home/icon.png",
    screenshots: [
      "/apps/abode-home/screenshot-1.png",
      "/apps/abode-home/screenshot-2.png",
      "/apps/abode-home/screenshot-3.png",
    ],
    websiteUrl: "https://abodehome.app",
    privacyPolicyUrl: "/privacy/abode-home",
    accentColor: "#2D4A3E",
  },
  {
    id: "guess-hollywood",
    name: "Guess Hollywood",
    tagline: "Guess the Hollywood movie from the clues.",
    description:
      "Think you know Hollywood? Use the clues on screen to name the film, keep your streak going, and see how many titles you can identify. Extra lives let you recover from a miss and keep playing.",
    features: [
      "Guess movies from on-screen clues",
      "Test memory of Hollywood titles",
      "Extra lives to continue a streak",
      "Simple, casual rounds built for movie fans",
    ],
    category: "Trivia",
    packageName: "com.lazy_bear_club.guess_hollywood",
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.lazy_bear_club.guess_hollywood",
    status: "live",
    featured: true,
    icon: "/apps/guess-hollywood/icon.png",
    screenshots: [
      "/apps/guess-hollywood/screenshot-1.jpg",
      "/apps/guess-hollywood/screenshot-2.jpg",
      "/apps/guess-hollywood/screenshot-3.jpg",
    ],
    privacyPolicyUrl: "/privacy/guess-hollywood",
    accentColor: "#C47B4A",
  },
  {
    id: "puzzle-match",
    name: "Puzzle Match",
    tagline: "Match, slide, and solve before time runs out.",
    description:
      "Puzzle Match is a relaxing timed puzzle: rearrange the pieces, complete the picture, and race the clock through increasingly challenging stages. Use a hint when you are stuck — or earn extra time to finish the round.",
    features: [
      "Solve image puzzles stage by stage",
      "Beat the clock on every round",
      "Hints when a piece will not click",
      "Build a high score as stages get harder",
    ],
    category: "Puzzle",
    packageName: "com.lazy_bear_club.puzzle_match",
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.lazy_bear_club.puzzle_match",
    status: "live",
    featured: true,
    icon: "/apps/puzzle-match/icon.png",
    screenshots: [
      "/apps/puzzle-match/screenshot-home-dark.jpg",
      "/apps/puzzle-match/screenshot-home-light.jpg",
      "/apps/puzzle-match/screenshot-play.jpg",
      "/apps/puzzle-match/screenshot-level-complete.jpg",
      "/apps/puzzle-match/screenshot-stage-complete.jpg",
      "/apps/puzzle-match/screenshot-1.jpg",
      "/apps/puzzle-match/screenshot-2.jpg",
      "/apps/puzzle-match/screenshot-3.jpg",
    ],
    privacyPolicyUrl: "/privacy/puzzle-match",
    accentColor: "#C47B4A",
  },
  {
    id: "tiny-think",
    name: "Tiny Think",
    tagline: "Fun educational games for toddlers and preschoolers.",
    description:
      "Tiny Think is an early-learning app for children aged 2–6. Kids play through shape matching, colors, numbers, memory, animals, and puzzles in a child-friendly interface designed as a safe learning environment.",
    features: [
      "Shape matching and color recognition",
      "Number learning and memory games",
      "Animal learning and simple puzzles",
      "Child-friendly interface for ages 2–6",
    ],
    category: "Education",
    packageName: "com.tinythink.app",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.tinythink.app",
    status: "live",
    featured: true,
    icon: "/apps/tiny-think/icon.png",
    screenshots: [
      "/apps/tiny-think/screenshot-welcome.png",
      "/apps/tiny-think/screenshot-fishing.png",
      "/apps/tiny-think/screenshot-sounds.png",
      "/apps/tiny-think/screenshot-space.png",
      "/apps/tiny-think/screenshot-1.png",
      "/apps/tiny-think/screenshot-2.png",
      "/apps/tiny-think/screenshot-3.png",
    ],
    privacyPolicyUrl: "/privacy/tiny-think",
    accentColor: "#5C8A7A",
  },
  {
    id: "bao-and-family",
    name: "Bao and Family",
    tagline: "A gentle caretaking world around Bao, a young panda at home.",
    description:
      "Bao and Family is a children’s caretaking game in development. Look after Bao through Learn, Feed, Drink Water, Activities, and Chores in a small home world. Warm, readable play — not a classroom replacement.",
    features: [
      "Home hub with Learn, Feed, Drink Water, Activities, and Chores",
      "Mealtime and bottle play in the kitchen",
      "Everyday routines like brushing teeth",
      "Simple level and star progress",
    ],
    category: "Education",
    packageName: "com.lazy_bear_club.bao_and_family",
    status: "draft",
    featured: false,
    icon: "/apps/bao-and-family/icon.png",
    screenshots: [
      "/apps/bao-and-family/screenshot-home.jpg",
      "/apps/bao-and-family/screenshot-chores.jpg",
      "/apps/bao-and-family/screenshot-drink.jpg",
      "/apps/bao-and-family/screenshot-feed.jpg",
    ],
    privacyPolicyUrl: "/privacy/bao-and-family",
    accentColor: "#6EC8FF",
  },
  {
    id: "bao-and-friends",
    name: "Bao and Friends",
    tagline: "Learn, play, and grow with Bao and friends.",
    description:
      "Bao and Friends is a children’s play world around Bao, a young panda, and the friends who share the garden, cottage, and everyday adventures. Warm, readable play for little ones — not a classroom replacement.",
    features: [
      "Meet Bao in a sunny home-and-garden world",
      "Play everyday activities with Bao’s friends",
      "Learn through gentle, child-friendly scenes",
      "Grow together — short sessions built for young children",
    ],
    category: "Education",
    packageName: "com.lazy_bear_club.bao_and_friends",
    status: "draft",
    featured: false,
    icon: "/apps/bao-and-friends/icon.png",
    screenshots: [
      "/apps/bao-and-friends/screenshot-hero.jpg",
      "/apps/bao-and-friends/screenshot-1.png",
      "/apps/bao-and-friends/screenshot-2.png",
    ],
    privacyPolicyUrl: "/privacy/bao-and-friends",
    accentColor: "#5BB8E8",
  },
  {
    id: "poko-and-friends",
    name: "Poko & Friends",
    tagline: "A cosy day with Poko, Bao’s little sister.",
    description:
      "Poko & Friends is a gentle virtual companion for ages 0–5, and a sibling to Bao and Friends. Spend the day with Poko — mealtimes, play, sports, and bedtime — in short animated scenes built for little ones.",
    features: [
      "Meet Poko, Bao’s little sister, in her home and playroom",
      "Mealtimes with apples, salad, and soup",
      "Play football, tennis, and badminton",
      "Waves, claps, jumps, and a calm bedtime scene",
    ],
    category: "Education",
    packageName: "com.lazy_bear_club.poko_and_friends",
    status: "draft",
    featured: false,
    icon: "/apps/poko-and-friends/icon.png",
    screenshots: [
      "/apps/poko-and-friends/screenshot-wave.jpg",
      "/apps/poko-and-friends/screenshot-eating-apple.jpg",
      "/apps/poko-and-friends/screenshot-football.jpg",
      "/apps/poko-and-friends/screenshot-tennis.jpg",
      "/apps/poko-and-friends/screenshot-bedroom-night.jpg",
    ],
    privacyPolicyUrl: "/privacy/poko-and-friends",
    accentColor: "#FF7BAC",
  },
  {
    id: "imposter",
    name: "Find the Imposter",
    tagline: "Everyone knows the word. One of you doesn’t.",
    description:
      "Find the Imposter is a pass-the-phone party game for 3–20 players. Everyone gets the same secret word — except the imposter. Reveal your card privately, put the phone down, then give clues and vote out loud to find who is bluffing.",
    features: [
      "Pass-the-phone play for 3–20 players on one device",
      "Hold-to-reveal secret cards that hide when the app is backgrounded",
      "Easy, Medium, and Difficult word packs with optional imposter hints",
      "Works offline with a bundled 600-word pack",
    ],
    category: "Party",
    packageName: "com.the_lazy_bear_club.imposter",
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.the_lazy_bear_club.imposter",
    status: "live",
    featured: true,
    icon: "/apps/imposter/icon.png",
    screenshots: [
      "/apps/imposter/screenshot-home.jpg",
      "/apps/imposter/screenshot-setup.jpg",
      "/apps/imposter/screenshot-pass-phone.jpg",
      "/apps/imposter/screenshot-reveal.jpg",
      "/apps/imposter/screenshot-all-revealed.jpg",
    ],
    privacyPolicyUrl: "/privacy/imposter",
    accentColor: "#6C3CE0",
  },
  {
    id: "undercover",
    name: "Undercover",
    tagline: "One secret word. One imposter. Pass the phone and find them.",
    description:
      "Undercover is a pass-the-phone party game for 3–20 players. The app deals the round, handles each private reveal, and picks who gives the first clue. Then put the phone down — clues, discussion, and voting happen out loud.",
    features: [
      "Add 3–20 players and pass one phone around the room",
      "Press-and-hold secret cards: the word for players, a warning for the imposter",
      "Easy, Medium, and Difficult rounds with an optional imposter hint",
      "Offline 600-word pack with no repeats in the last 20 rounds",
    ],
    category: "Party",
    packageName: "com.the_lazy_bear_club.undercover",
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.the_lazy_bear_club.undercover",
    status: "live",
    featured: true,
    icon: "/apps/undercover/icon.png",
    screenshots: [
      "/apps/undercover/screenshot-home.jpg",
      "/apps/undercover/screenshot-players.jpg",
      "/apps/undercover/screenshot-setup.jpg",
      "/apps/undercover/screenshot-secret-card.jpg",
      "/apps/undercover/screenshot-word.jpg",
      "/apps/undercover/screenshot-imposter-card.jpg",
      "/apps/undercover/screenshot-round-start.jpg",
    ],
    privacyPolicyUrl: "/privacy/undercover",
    accentColor: "#7B4FE8",
  },
  {
    id: "tetris",
    name: "Tetris",
    tagline: "Classic falling-block puzzles in a neon arcade.",
    description:
      "A portrait falling-block puzzle with a dark neon arcade look. Move, rotate, and drop the seven tetrominoes to clear lines, and chase your saved best score.",
    features: [
      "All seven tetrominoes with a next-piece preview",
      "Tap zones on the well to move, rotate, and soft-drop",
      "Score, level, and lines on a neon HUD",
      "Best score saved on the device",
    ],
    category: "Puzzle",
    packageName: "com.the_lazy_bear_club.tetris_game",
    status: "draft",
    featured: false,
    icon: "/apps/tetris/icon.png",
    screenshots: ["/apps/tetris/screenshot-play.jpg"],
    privacyPolicyUrl: "/privacy/tetris",
    accentColor: "#8B6CFF",
  },
  {
    id: "unscramble",
    name: "Unscramble",
    tagline: "Rebuild the word before your lives run out.",
    description:
      "Unscramble is a casual word puzzle. Drag or tap the scrambled letters into the slots to rebuild the hidden word before the 2:00 clock runs out. A wrong letter costs a life — you get 10, one for each letter of UNSCRAMBLE.",
    features: [
      "Drag or tap scrambled letters into place",
      "10 lives, one for each letter of UNSCRAMBLE",
      "Beat the 2:00 clock — two mistakes unlock a free hint",
      "Easy, Medium, and Hard words across categories, with a saved best score",
    ],
    category: "Puzzle",
    packageName: "com.the_lazy_bear_club.un_scramble",
    status: "draft",
    featured: false,
    icon: "/apps/unscramble/icon.png",
    screenshots: [
      "/apps/unscramble/screenshot-home.jpg",
      "/apps/unscramble/screenshot-play.jpg",
      "/apps/unscramble/screenshot-play-hard.jpg",
      "/apps/unscramble/screenshot-win.jpg",
      "/apps/unscramble/screenshot-times-up.jpg",
      "/apps/unscramble/screenshot-out-of-lives.jpg",
    ],
    privacyPolicyUrl: "/privacy/unscramble",
    accentColor: "#5B3FE0",
  },
  {
    id: "react-interview",
    name: "ReactMaster",
    tagline: "Learn React and Next.js, then ace the interview.",
    description:
      "ReactMaster is an offline-first study companion for modern React and Next.js. Work through structured lessons, prepare with 150 interview questions from easy to hard, and test yourself with randomized quizzes — while XP, levels, and streaks track your progress.",
    features: [
      "React and Next.js tracks with 116 lessons from fundamentals to production",
      "150 interview questions across Easy, Medium, and Hard",
      "250 randomized MCQs with quiz length and topic options",
      "XP, levels, streaks, bookmarks, and search — all offline",
    ],
    category: "Education",
    packageName: "com.the_lazy_bear_club.react_interview",
    status: "draft",
    featured: false,
    icon: "/apps/react-interview/icon.png",
    screenshots: [
      "/apps/react-interview/screenshot-home.jpg",
      "/apps/react-interview/screenshot-tracks.jpg",
      "/apps/react-interview/screenshot-learn.jpg",
      "/apps/react-interview/screenshot-interview.jpg",
      "/apps/react-interview/screenshot-quiz.jpg",
      "/apps/react-interview/screenshot-profile.jpg",
    ],
    privacyPolicyUrl: "/privacy/react-interview",
    accentColor: "#4F46E5",
  },
  {
    id: "learn-angular",
    name: "AngularMaster",
    tagline: "Learn Angular and ace the interview.",
    description:
      "AngularMaster is an offline-first study companion for modern Angular, TypeScript, RxJS, and Signals. Work through two courses from fundamentals to advanced architecture, prepare with 150 interview questions from easy to hard, and test yourself with randomized quizzes, while XP, levels, and streaks track your progress.",
    features: [
      "170 lessons across eight tracks, from components to Signals, SSR, and performance",
      "Content targets Angular 22, with API stability and version notes on every lesson",
      "150 interview questions across Easy, Medium, and Hard, with short answers and key points",
      "325-question quiz bank with length, topic, and difficulty options",
      "Daily challenges, XP, levels, streaks, bookmarks, and search, all offline",
    ],
    category: "Education",
    packageName: "com.the_lazy_bear_club.learn_angular",
    status: "draft",
    featured: false,
    icon: "/apps/learn-angular/icon.png",
    screenshots: [
      "/apps/learn-angular/screenshot-home.jpg",
      "/apps/learn-angular/screenshot-courses.jpg",
      "/apps/learn-angular/screenshot-learn.jpg",
      "/apps/learn-angular/screenshot-interview.jpg",
      "/apps/learn-angular/screenshot-interview-answer.jpg",
      "/apps/learn-angular/screenshot-quiz.jpg",
      "/apps/learn-angular/screenshot-profile.jpg",
    ],
    privacyPolicyUrl: "/privacy/learn-angular",
    accentColor: "#DD0031",
  },
  {
    id: "class-one-gk-quiz",
    name: "GK Adventure",
    tagline: "General Knowledge for little explorers in Class 1.",
    description:
      "GK Adventure is a bright, playful General Knowledge quiz for Class 1 kids (ages 5–7) in India. Pick an avatar, then explore 16 topics — from animals and festivals to Our India and safety rules — with picture-led questions, read-aloud help, and fun facts. Fully offline, with no ads or accounts.",
    features: [
      "400 questions across 16 topics, from Animal World to Our India",
      "Surprise Mix and Daily Challenge rounds",
      "Read-aloud questions, fun facts, stars, badges, and a sticker book",
      "Parent dashboard behind a math lock — everything stays on the device",
    ],
    category: "Education",
    packageName: "com.the_lazy_bear_club.class_one_gk_quiz",
    status: "draft",
    featured: false,
    icon: "/apps/class-one-gk-quiz/icon.png",
    screenshots: [
      "/apps/class-one-gk-quiz/screenshot-welcome.jpg",
      "/apps/class-one-gk-quiz/screenshot-name.jpg",
      "/apps/class-one-gk-quiz/screenshot-home.jpg",
      "/apps/class-one-gk-quiz/screenshot-daily-challenge.jpg",
      "/apps/class-one-gk-quiz/screenshot-surprise-mix.jpg",
      "/apps/class-one-gk-quiz/screenshot-answer.jpg",
      "/apps/class-one-gk-quiz/screenshot-welcome-2.jpg",
      "/apps/class-one-gk-quiz/screenshot-avatar.jpg",
    ],
    privacyPolicyUrl: "/privacy/class-one-gk-quiz",
    accentColor: "#FF7EB6",
  },
  {
    id: "match-and-sort-for-kids",
    name: "Match & Sort: Kids",
    tagline: "Playful sorting and matching games for ages 3–8.",
    description:
      "Match & Sort is a cheerful collection of 48 tap-and-drop games for young kids. Sort items by colour, shape, size, and type, or match animals to their homes, babies to their mums, and outfits that go together. Three difficulty levels grow with your child, and everything works offline with no ads or accounts.",
    features: [
      "25 sorting games, from Colour Sorting to Indoor and Outdoor",
      "23 matching games, including Animal Homes, Shadow Match, and Sock Pairs",
      "Very Easy, Easy, and Explorer levels with spoken prompts and hints",
      "Stars, celebrations, and a parent zone behind a parent gate",
    ],
    category: "Education",
    packageName: "com.the_lazy_bear_club.match_and_sort_for_kids",
    status: "draft",
    featured: false,
    icon: "/apps/match-and-sort-for-kids/icon.png",
    screenshots: [
      "/apps/match-and-sort-for-kids/screenshot-home.jpg",
      "/apps/match-and-sort-for-kids/screenshot-colour-sorting.jpg",
      "/apps/match-and-sort-for-kids/screenshot-animal-homes.jpg",
      "/apps/match-and-sort-for-kids/screenshot-dress-up.jpg",
      "/apps/match-and-sort-for-kids/screenshot-indoor-outdoor.jpg",
      "/apps/match-and-sort-for-kids/screenshot-categories.jpg",
      "/apps/match-and-sort-for-kids/screenshot-celebration.jpg",
    ],
    privacyPolicyUrl: "/privacy/match-and-sort-for-kids",
    accentColor: "#8C6CF2",
  },
  {
    id: "doodle-pup",
    name: "Dog Game: Doodle Pup",
    tagline: "A hand-drawn notebook puppy to feed, bathe, and play with.",
    description:
      "Doodle Pup is a cosy virtual pet drawn in crayon and ink on notebook paper. Pick from seven dogs, each with their own personality, and follow them through seven places, from the kitchen and bath to the park. Tap an activity to watch it play out, then try Hide and Seek across twenty stages. Everything works offline with no accounts.",
    features: [
      "Seven dogs, from Maple the golden retriever to Ziggy the dachshund",
      "Seven places to explore: Home, Kitchen, Bath, Outdoors, Bedroom, Living room, and Park",
      "21 animated activities, including Fetch, Bath, Dig, and Frisbee",
      "Hide and Seek with twenty stages and hints",
      "Home-screen widget that opens straight into play",
    ],
    category: "Other",
    packageName: "com.the_lazy_bear_club.dog_game",
    status: "draft",
    featured: false,
    icon: "/apps/doodle-pup/icon.png",
    screenshots: [
      "/apps/doodle-pup/screenshot-kitchen.jpg",
      "/apps/doodle-pup/screenshot-bath.jpg",
      "/apps/doodle-pup/screenshot-outdoors.jpg",
      "/apps/doodle-pup/screenshot-bedroom.jpg",
      "/apps/doodle-pup/screenshot-living-room.jpg",
      "/apps/doodle-pup/screenshot-park.jpg",
      "/apps/doodle-pup/screenshot-hide-and-seek.jpg",
    ],
    privacyPolicyUrl: "/privacy/doodle-pup",
    accentColor: "#3D4BC7",
  },
  {
    id: "tap-and-drag-games",
    name: "Tap & Drag Games: Kid",
    tagline: "Hand-drawn tap and drag mini-games for little fingers.",
    description:
      "Tap & Drag Games is a set of small, cheerful games drawn on notebook paper. Tap swimming fish into a basket, pick flowers as they bloom, sort balls into matching buckets, tidy a messy bedroom, or find the right shape. Games are grouped into Tap, Drag, and Others, and kids earn stars and gems as they play.",
    features: [
      "Tap games like Pond Fish Catch, Blooming Flower Basket, and Star Collector",
      "Drag games that sort coloured balls into matching buckets",
      "Tidy-up room: tap or drag toys and clothes back where they belong",
      "Shape games like Find the Triangle",
      "Stars, gems, rewards, and favourite games",
    ],
    category: "Education",
    packageName: "com.the_lazy_bear_club.tap_and_drag_games",
    status: "draft",
    featured: false,
    icon: "/apps/tap-and-drag-games/icon.png",
    screenshots: [
      "/apps/tap-and-drag-games/screenshot-home.jpg",
      "/apps/tap-and-drag-games/screenshot-games.jpg",
      "/apps/tap-and-drag-games/screenshot-pond-fish-intro.jpg",
      "/apps/tap-and-drag-games/screenshot-pond-fish-catch.jpg",
      "/apps/tap-and-drag-games/screenshot-ball-buckets.jpg",
      "/apps/tap-and-drag-games/screenshot-tidy-room.jpg",
      "/apps/tap-and-drag-games/screenshot-find-the-shape.jpg",
    ],
    privacyPolicyUrl: "/privacy/tap-and-drag-games",
    accentColor: "#2B3BA8",
  },
  {
    id: "ludo",
    name: "Ludo",
    tagline: "Classic Ludo for 2–4 players, on one phone or over local Wi-Fi.",
    description:
      "Ludo brings the classic board game to your phone with glossy marbles and a bright, wooden board. Pass one phone around for a quick game, or host a match on your Wi-Fi or hotspot and let friends join from their own phones. Same rules for everyone, unbiased dice, and no internet required.",
    features: [
      "Play on this device: pass the phone each turn, no Wi-Fi needed",
      "Wi-Fi multiplayer: host a game and friends join from their own phones",
      "2 to 4 players with custom names and colours",
      "Classic rules: roll a 6 to leave base, extra turns for sixes, captures, and reaching home",
      "Unbiased dice and a 30-second turn timer to keep games moving",
    ],
    category: "Party",
    packageName: "com.the_lazy_bear_club.ludo_game",
    status: "draft",
    featured: false,
    icon: "/apps/ludo/icon.png",
    screenshots: [
      "/apps/ludo/screenshot-home.jpg",
      "/apps/ludo/screenshot-four-players.jpg",
      "/apps/ludo/screenshot-two-players.jpg",
      "/apps/ludo/screenshot-pass-and-play.jpg",
    ],
    privacyPolicyUrl: "/privacy/ludo",
    accentColor: "#1E4FB8",
  },
  {
    id: "ludo-unbiased",
    name: "Ludo Unbiased",
    tagline: "Fair-dice Ludo against the AI or with friends on one phone.",
    description:
      "Ludo Unbiased is classic Ludo with truly fair dice. Jump into a quick game against an AI opponent, or set up a local match for 2 to 4 players and mix humans and AI however you like. Pause any time and pick up where you left off from the home screen. Play in English or Hindi.",
    features: [
      "Quick Play vs AI for a fast solo game",
      "Local games for 2 to 4 players, each set to Human or AI",
      "Unbiased dice: every roll is fair, for every player",
      "Continue a saved game right from the home screen",
      "Turn timer to keep the game moving",
      "Available in English and Hindi",
    ],
    category: "Party",
    packageName: "com.the_lazy_bear_club.ludo_unbiased",
    status: "draft",
    featured: false,
    icon: "/apps/ludo-unbiased/icon.png",
    screenshots: [
      "/apps/ludo-unbiased/screenshot-home.jpg",
      "/apps/ludo-unbiased/screenshot-four-players.jpg",
      "/apps/ludo-unbiased/screenshot-local-game.jpg",
      "/apps/ludo-unbiased/screenshot-vs-ai.jpg",
      "/apps/ludo-unbiased/screenshot-home-hindi.jpg",
    ],
    privacyPolicyUrl: "/privacy/ludo-unbiased",
    accentColor: "#2F5BD8",
  },
  {
    id: "imposter-game",
    name: "Imposter Game",
    tagline: "Everyone knows the word. One of you doesn’t.",
    description:
      "Imposter Game is a pass-the-phone party game for 3–20 players. Everyone gets the same secret word — except the imposters. Reveal your card privately, pass the phone on, then give clues and vote out loud. The first player can shuffle the word for everyone, and each round starts with someone new.",
    features: [
      "Pass-the-phone play for 3–20 players, with more than one imposter in bigger groups",
      "Pick one or more difficulty levels: Easy, Medium, and Difficult",
      "Word shuffle: the first player can swap the secret word before passing the phone",
      "Hold-to-reveal cards that hide when the app is backgrounded, plus an optional imposter hint",
      "Works offline with a bundled 900-word pack",
    ],
    category: "Party",
    packageName: "com.the_lazy_bear_club.imposter_game",
    status: "draft",
    featured: false,
    icon: "/apps/imposter-game/icon.png",
    screenshots: [
      "/apps/imposter-game/screenshot-home.jpg",
      "/apps/imposter-game/screenshot-players.jpg",
      "/apps/imposter-game/screenshot-setup.jpg",
      "/apps/imposter-game/screenshot-pass-phone.jpg",
      "/apps/imposter-game/screenshot-secret-card.jpg",
      "/apps/imposter-game/screenshot-imposter-card.jpg",
    ],
    privacyPolicyUrl: "/privacy/imposter-game",
    accentColor: "#7C4DFF",
  },
  {
    id: "spy-imposter-game",
    name: "Spy Imposter Game",
    tagline: "Everyone knows the word. One of you doesn’t.",
    description:
      "Spy Imposter Game is a pass-the-phone party game for 3–20 agents, set on a moonlit city rooftop. Every civilian opens a secret dossier with the same word, except the imposters. Hand the phone around, then give clues and vote out loud to find who is bluffing.",
    features: [
      "Pass-the-phone play for 3–20 agents on one device, best with 4–10",
      "Press-and-hold dossiers that hide when the app is backgrounded",
      "Easy, Medium, and Hard rounds, with up to one imposter for every three agents",
      "Optional imposter hint: a tiny clue, never the word itself",
      "Works offline with a bundled 600-word pack and no repeats in the last 20 rounds",
    ],
    category: "Party",
    packageName: "com.the_lazy_bear_club.spy_imposter_game",
    status: "draft",
    featured: false,
    icon: "/apps/spy-imposter-game/icon.png",
    screenshots: [
      "/apps/spy-imposter-game/screenshot-home.jpg",
      "/apps/spy-imposter-game/screenshot-players-empty.jpg",
      "/apps/spy-imposter-game/screenshot-players.jpg",
      "/apps/spy-imposter-game/screenshot-players-list.jpg",
      "/apps/spy-imposter-game/screenshot-setup.jpg",
      "/apps/spy-imposter-game/screenshot-pass-phone.jpg",
      "/apps/spy-imposter-game/screenshot-secret-card.jpg",
    ],
    privacyPolicyUrl: "/privacy/spy-imposter-game",
    accentColor: "#22E4F5",
  },
  {
    id: "bollywood-hollywood",
    name: "Bollywood Hollywood",
    tagline: "Guess the film — Bollywood and Hollywood, one game.",
    description:
      "A timed movie-guessing game that mixes Bollywood and Hollywood titles. Fill in the name, use hints when you stall, and keep the lives row going.",
    features: [
      "Bollywood and Hollywood titles in one quiz",
      "Timed rounds with letter blanks",
      "Hints for cast, plot, and year when you are stuck",
      "Extra life after an ad on game over",
    ],
    category: "Trivia",
    packageName: "com.lazy_bear_club.bollywood_hollywood",
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.lazy_bear_club.bollywood_hollywood",
    status: "live",
    featured: false,
    icon: "/apps/bollywood-hollywood/icon.png",
    screenshots: [
      "/apps/bollywood-hollywood/screenshot-win.jpg",
      "/apps/bollywood-hollywood/screenshot-hint.jpg",
      "/apps/bollywood-hollywood/screenshot-game-over.jpg",
      "/apps/bollywood-hollywood/screenshot-1.jpg",
      "/apps/bollywood-hollywood/screenshot-2.jpg",
      "/apps/bollywood-hollywood/screenshot-3.jpg",
    ],
    privacyPolicyUrl: "/privacy/bollywood-hollywood",
    accentColor: "#D4A574",
  },
  {
    id: "dawa-saathi",
    name: "Dawa Saathi",
    tagline: "On-device medicine reminders — a companion, not a clinic.",
    description:
      "Dawa Saathi is a medicine companion in development: today’s doses, a simple schedule, and a progress view. Reminders stay on the device. It does not diagnose, treat, or replace a clinician.",
    features: [
      "Today’s dose list with taken or missed states",
      "Simple schedule and reminder times",
      "Reminders saved on the device",
    ],
    category: "Health",
    packageName: "com.lazy_bear_club.dawa_saathi",
    status: "draft",
    featured: false,
    icon: "/apps/dawa-saathi/icon.png",
    screenshots: [
      "/apps/dawa-saathi/screenshot-1.jpg",
      "/apps/dawa-saathi/screenshot-2.jpg",
      "/apps/dawa-saathi/screenshot-3.png",
    ],
    privacyPolicyUrl: "/privacy/dawa-saathi",
    accentColor: "#4A8B7A",
  },
  {
    id: "guess-bollywood",
    name: "Guess Bollywood",
    tagline: "Guess the Bollywood movie from the clues.",
    description:
      "A Bollywood title-guessing game for people who grew up with Indian cinema — or who simply want to test how many films they still remember.",
    features: [
      "Guess Bollywood titles from clues",
      "Casual rounds built around film memory",
      "Same guessing-game DNA as Guess Hollywood",
    ],
    category: "Trivia",
    packageName: "com.lazy_bear_club.guess_bollywood",
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.lazy_bear_club.guess_bollywood",
    status: "live",
    featured: false,
    icon: "/apps/guess-bollywood/icon.png",
    screenshots: [
      "/apps/guess-bollywood/screenshot-home.jpg",
      "/apps/guess-bollywood/screenshot-play.jpg",
      "/apps/guess-bollywood/screenshot-hint.jpg",
      "/apps/guess-bollywood/screenshot-win.jpg",
      "/apps/guess-bollywood/screenshot-game-over.jpg",
    ],
    privacyPolicyUrl: "/privacy/guess-bollywood",
    accentColor: "#C47B4A",
  },
  {
    id: "robotics-club-mmmut",
    name: "Robotics Club MMMUT",
    tagline: "A past community project for the university robotics club.",
    description:
      "An earlier community app associated with the Robotics Club at Madan Mohan Malaviya University of Technology. The listing was removed from Google Play and is kept here as a past project only.",
    features: [],
    category: "Other",
    packageName: "com.roboticsclub.rcapp",
    status: "archived",
    featured: false,
    icon: "/apps/robotics-club-mmmut/icon.png",
    screenshots: [],
    privacyPolicyUrl: "/privacy/robotics-club-mmmut",
    accentColor: "#5C6B66",
  },
];

export function getAppBySlug(slug: string): StudioApp | undefined {
  return apps.find((app) => app.id === slug);
}

export const catalogApps = apps.filter((app) => app.status !== "archived");
export const featuredLiveApps = apps.filter(
  (app) => app.featured && app.status === "live",
);
export const liveApps = apps.filter((app) => app.status === "live");
export const archivedApps = apps.filter((app) => app.status === "archived");

export function isPlayReady(app: StudioApp): boolean {
  return app.status === "live" && Boolean(app.playStoreUrl);
}
