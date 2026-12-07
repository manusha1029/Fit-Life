/**
 * FitLife – Fitness & Wellness Data Catalog
 * All YouTube video IDs verified via search and YouTube oEmbed.
 */
window.FitLife = window.FitLife || {};

window.FitLife.Data = {
  CATEGORIES: [
    { id: "Arms", label: "Arms", icon: "💪", desc: "Gentle upper-body strength, tone & shoulder mobility." },
    { id: "Thighs", label: "Thighs", icon: "🦵", desc: "Strong quads and hamstrings for everyday stamina." },
    { id: "Hips", label: "Hips", icon: "🍑", desc: "Glute activation, hip stability & lower-back support." },
    { id: "Belly & Core", label: "Belly & Core", icon: "✨", desc: "Deep core stability, balance & posture support." },
    { id: "Full Body", label: "Full Body", icon: "🌸", desc: "Guided beginner, intermediate & mobility routines." }
  ],

  EXERCISES: [
    // ARMS
    {
      id: "arm-circles",
      name: "Arm Circles",
      category: "Arms",
      difficulty: "Beginner",
      repsDuration: "2 sets × 30 sec forward + 30 sec backward",
      timerSeconds: 30,
      summary: "Warm up shoulder joints, improve posture, and gently awaken upper-arm endurance without equipment.",
      videoId: "xxj5BsmuqZU",
      videoTitle: "How to do Arm Circle | Joanna Soh",
      searchQuery: "arm circles exercise proper form demonstration",
      instructions: [
        "Stand tall with your feet hip- or shoulder-width apart and knees softly unlocked.",
        "Raise both arms straight out to your sides at shoulder height to form a gentle T-shape.",
        "Make small, controlled forward circles for 30 seconds while keeping your torso still.",
        "Reverse direction and draw smooth backward circles for another 30 seconds."
      ],
      posture: "Keep your shoulders relaxed down away from your ears, neck long, and ribs stacked over your hips.",
      safetyTips: "Avoid shrugging your shoulders or locking your elbows. If you feel shoulder pinching, lower your arms slightly below shoulder height."
    },
    {
      id: "wall-pushups",
      name: "Wall Push-Ups",
      category: "Arms",
      difficulty: "Beginner",
      repsDuration: "2–3 sets × 10–12 reps",
      timerSeconds: 45,
      summary: "A joint-friendly upper-body builder that strengthens chest, shoulders, and triceps using wall support.",
      videoId: "5NPvv40gd3Q",
      videoTitle: "Push-ups against a wall — Sunnybrook Health Sciences",
      searchQuery: "wall push ups exercise proper form demonstration",
      instructions: [
        "Stand facing a sturdy wall about an arm's length away with feet hip-width apart.",
        "Place palms flat on the wall at chest/shoulder height, slightly wider than shoulder-width.",
        "Inhale and slowly bend your elbows at a 45-degree angle to bring your chest toward the wall.",
        "Exhale and press evenly through both palms back to the starting position."
      ],
      posture: "Maintain one straight line from the crown of your head to your heels with your core gently braced.",
      safetyTips: "Keep your wrists comfortable and avoid letting your lower back sag toward the wall. Step closer to the wall to make it easier."
    },
    {
      id: "bicep-curls",
      name: "Bicep Curls",
      category: "Arms",
      difficulty: "Beginner",
      repsDuration: "3 sets × 10–12 reps",
      timerSeconds: 45,
      summary: "Build functional arm strength using light dumbbells, water bottles, or resistance bands.",
      videoId: "A24X5OtQ1qY",
      videoTitle: "How to do the Perfect Bicep Curl",
      searchQuery: "dumbbell bicep curls proper form demonstration",
      instructions: [
        "Stand upright holding light dumbbells or filled water bottles at your sides, palms facing forward.",
        "Tuck your elbows softly close to your ribcage like steady hinges.",
        "Exhale and curl the weights smoothly toward your shoulders without swinging your torso.",
        "Pause for a breath at the top, then lower slowly over 2–3 seconds."
      ],
      posture: "Chest open, shoulders drawn back and down, knees soft, and core lightly engaged to stop rocking.",
      safetyTips: "Choose a weight you can lift with smooth control. Avoid arching your lower back or using momentum."
    },
    {
      id: "shoulder-taps",
      name: "Shoulder Taps",
      category: "Arms",
      difficulty: "Intermediate",
      repsDuration: "2–3 sets × 12–16 alternating taps (30–40 sec)",
      timerSeconds: 40,
      summary: "Strengthen shoulders, arms, and anti-rotation core stability in one mindful movement.",
      videoId: "DyadWzu1FDo",
      videoTitle: "Shoulder Taps (Exercise Library)",
      searchQuery: "plank shoulder taps proper form demonstration",
      instructions: [
        "Begin in a high plank (or modified knee plank) with hands directly under your shoulders.",
        "Set your feet slightly wider than hip-width for steady balance.",
        "Brace your core and lift your right hand to gently tap your left shoulder.",
        "Place your right hand back down quietly and repeat with the left hand to your right shoulder."
      ],
      posture: "Keep hips square and level to the floor as if balancing a cup of tea on your lower back.",
      safetyTips: "Move slowly to avoid hip swaying. Drop to your knees or place hands on an elevated bench if wrists feel strained."
    },

    // THIGHS
    {
      id: "squats",
      name: "Squats",
      category: "Thighs",
      difficulty: "Beginner",
      repsDuration: "3 sets × 12–15 reps",
      timerSeconds: 45,
      summary: "Foundational lower-body strength move for thighs, glutes, and everyday mobility.",
      videoId: "otzWCWpuW-A",
      videoTitle: "How To Do SQUATS FOR BEGINNERS | Correct Form & Mechanics",
      searchQuery: "how to do bodyweight squats proper form beginners",
      instructions: [
        "Stand with feet shoulder-width apart and toes turned slightly outward (5–15 degrees).",
        "Extend arms forward or clasp hands at your chest for balance.",
        "Sit your hips back and bend your knees as though lowering onto an invisible chair.",
        "Press firmly through your whole foot and heels to stand tall and squeeze glutes gently."
      ],
      posture: "Chest lifted, spine neutral, and knees tracking smoothly in line with your middle toes.",
      safetyTips: "Only lower as deep as your heels stay flat and your lower back remains neutral. Practice squatting to a sturdy chair first if helpful."
    },
    {
      id: "lunges",
      name: "Lunges",
      category: "Thighs",
      difficulty: "Intermediate",
      repsDuration: "2–3 sets × 10 reps per leg",
      timerSeconds: 45,
      summary: "Single-leg strength exercise that shapes thighs, improves balance, and supports hip flexibility.",
      videoId: "eq1l5linaxM",
      videoTitle: "How to Do a Forward Lunge | Proper Form and Technique",
      searchQuery: "forward lunge proper form exercise demonstration",
      instructions: [
        "Stand tall with feet hip-width apart (like standing on train tracks, not a tightrope).",
        "Step one foot forward with control, landing heel-to-toe.",
        "Lower your hips straight down until both knees bend to about 90 degrees.",
        "Push firmly through your front heel to return to standing, then switch legs."
      ],
      posture: "Keep your torso upright, shoulders relaxed, and front knee stacked above your ankle.",
      safetyTips: "Avoid letting your front knee collapse inward. If forward lunges bother your knees, try reverse lunges or hold onto a chair for balance."
    },
    {
      id: "step-ups",
      name: "Step-Ups",
      category: "Thighs",
      difficulty: "Beginner",
      repsDuration: "2–3 sets × 10 reps per leg",
      timerSeconds: 45,
      summary: "Practical functional leg exercise building quad and glute strength using a sturdy step or low bench.",
      videoId: "hgkk12L_Umk",
      videoTitle: "HOW TO DO A DUMBBELL STEP-UP | Coach Kelly Cues",
      searchQuery: "step ups exercise proper form demonstration",
      instructions: [
        "Stand facing a sturdy low step or bottom staircase.",
        "Place your entire right foot flat and secure on top of the step.",
        "Lean slightly forward from the hips and drive through your top heel to lift onto the step.",
        "Lower your trailing foot back down slowly with control before switching sides."
      ],
      posture: "Keep your chest proud, knee aligned with toes, and avoid pushing off hard with your back foot.",
      safetyTips: "Ensure the platform is completely stable and non-slip. Choose a lower step height if your knee rises above hip level."
    },

    // HIPS
    {
      id: "glute-bridges",
      name: "Glute Bridges",
      category: "Hips",
      difficulty: "Beginner",
      repsDuration: "3 sets × 12–15 reps (2-sec hold at top)",
      timerSeconds: 45,
      summary: "Wake up your glutes and support lower-back comfort with this gentle floor-based hip lift.",
      videoId: "WtilA9IJX1c",
      videoTitle: "Glute Bridges Exercise for Hips & Butt",
      searchQuery: "glute bridge exercise proper form demonstration",
      instructions: [
        "Lie on your back on a mat with knees bent and feet planted hip-width apart.",
        "Rest arms gently by your sides with palms facing down.",
        "Exhale, press through your heels, and lift your hips until knees, hips, and shoulders form a diagonal line.",
        "Squeeze your glutes gently for 2 seconds at the top, then lower slowly."
      ],
      posture: "Keep ribs tucked softly toward your pelvis so your glutes lift the hips rather than arching your lower back.",
      safetyTips: "Stop lifting as soon as your body forms a straight line; avoid hyperextending the spine or letting knees flare inward."
    },
    {
      id: "side-leg-raises",
      name: "Side Leg Raises",
      category: "Hips",
      difficulty: "Beginner",
      repsDuration: "2–3 sets × 12–15 reps per side",
      timerSeconds: 40,
      summary: "Target the outer hips (gluteus medius) for smoother walking stride, knee support, and hip balance.",
      videoId: "6kGfIGy2YGg",
      videoTitle: "Side Lying Leg Lifts Movement Demo (Side Leg Raise)",
      searchQuery: "side lying leg raise exercise proper form",
      instructions: [
        "Lie on your side on a mat with your legs stacked straight and bottom arm supporting your head.",
        "Slightly bend your bottom knee if you want extra balance.",
        "Keep your top foot flexed and lift your top leg smoothly upward about 30–45 degrees.",
        "Pause briefly, then lower with control without letting your leg drop."
      ],
      posture: "Keep hips stacked vertically (one directly over the other) without rolling backward.",
      safetyTips: "Lift using your outer hip rather than swinging your leg high. Small, controlled lifts work best."
    },
    {
      id: "donkey-kicks",
      name: "Donkey Kicks",
      category: "Hips",
      difficulty: "Beginner",
      repsDuration: "2–3 sets × 12 reps per side",
      timerSeconds: 40,
      summary: "Isolate and strengthen your glutes smoothly from a comfortable tabletop position.",
      videoId: "QreOl2tgC-8",
      videoTitle: "How to do a Donkey Kick | The Right Way | Well+Good",
      searchQuery: "donkey kicks exercise proper form demonstration",
      instructions: [
        "Start on hands and knees with wrists under shoulders and knees under hips.",
        "Keep your right knee bent at 90 degrees and flex your foot.",
        "Exhale and press the sole of your right foot gently up toward the ceiling.",
        "Pause with glute engagement, then lower smoothly without resting your knee completely down."
      ],
      posture: "Spine flat like a tabletop, gaze toward the mat ahead of your hands, and core lightly braced.",
      safetyTips: "Avoid arching your lower back to kick higher. Place a folded towel under your supporting knee for comfort."
    },

    // BELLY & CORE
    {
      id: "plank",
      name: "Plank",
      category: "Belly & Core",
      difficulty: "Intermediate",
      repsDuration: "3 rounds × 20–40 sec hold",
      timerSeconds: 30,
      summary: "Isometric full-core hold building deep abdominal strength, shoulder stability, and posture.",
      videoId: "A2b2EmIg0dA",
      videoTitle: "How To Plank (Proper Form | Cues | Progressions)",
      searchQuery: "how to do a forearm plank proper form",
      instructions: [
        "Place forearms on the mat with elbows directly underneath your shoulders.",
        "Step feet back hip-width apart (or keep knees down for a supportive beginner variation).",
        "Draw your belly button gently toward your spine and squeeze glutes and thighs.",
        "Breathe steadily while holding a straight line for 20–40 seconds."
      ],
      posture: "Straight line from head through heels; push the floor away gently through forearms so shoulders stay strong.",
      safetyTips: "Stop the hold if your lower back begins to sag or ache. Resting knees on the mat is an effective, safe option."
    },
    {
      id: "dead-bugs",
      name: "Dead Bugs",
      category: "Belly & Core",
      difficulty: "Beginner",
      repsDuration: "2–3 sets × 8–10 slow reps per side",
      timerSeconds: 45,
      summary: "Physical-therapist favorite core exercise that trains deep abs while protecting the lower back.",
      videoId: "N2GG1sg7OWg",
      videoTitle: "How to Do Dead Bug Exercise | Core Strength Made Easy",
      searchQuery: "dead bug exercise proper form demonstration",
      instructions: [
        "Lie on your back with arms reaching straight toward the ceiling and knees bent 90 degrees above hips.",
        "Press your lower back gently into the mat so there is no big gap beneath your spine.",
        "Exhale and slowly extend your right leg forward while reaching your left arm overhead.",
        "Return smoothly to center and repeat with the opposite arm and leg."
      ],
      posture: "Ribs knitted down, lower back anchored to the mat, and neck relaxed on the floor.",
      safetyTips: "Only lower your leg as far as your lower back stays flat against the mat. Move slowly without rushing."
    },
    {
      id: "bird-dogs",
      name: "Bird Dogs",
      category: "Belly & Core",
      difficulty: "Beginner",
      repsDuration: "2–3 sets × 8–10 reps per side (2-sec hold)",
      timerSeconds: 45,
      summary: "Gentle core, back, and balance exercise ideal for spinal health and daily posture.",
      videoId: "pd5FnfjhNRs",
      videoTitle: "How To Properly Do A Bird Dog — Wellen",
      searchQuery: "bird dog exercise proper form demonstration",
      instructions: [
        "Come onto all fours with hands under shoulders and knees under hips.",
        "Brace your core softly to keep your back neutral and flat.",
        "Reach your right arm forward and your left leg straight back until both are parallel to the floor.",
        "Hold for 2 seconds, return with control, and alternate to the left arm and right leg."
      ],
      posture: "Imagine balancing a small pillow on your lower back; reach long rather than lifting high.",
      safetyTips: "Avoid twisting your hips or arching your lower back. Start by extending just one leg at a time if balance feels tricky."
    },
    {
      id: "reverse-crunches",
      name: "Reverse Crunches",
      category: "Belly & Core",
      difficulty: "Intermediate",
      repsDuration: "2–3 sets × 10–12 controlled reps",
      timerSeconds: 40,
      summary: "Low-neck-strain abdominal movement focusing on controlled lower-core engagement.",
      videoId: "yH-oSzE5_g0",
      videoTitle: "How to do a Reverse Crunch | The Right Way | Well+Good",
      searchQuery: "reverse crunch exercise proper form demonstration",
      instructions: [
        "Lie flat on your back with arms resting alongside your body, palms down for stability.",
        "Lift your legs so knees are bent at 90 degrees over your hips.",
        "Exhale and use your lower abs to gently curl your knees toward your chest, lifting hips 1–2 inches off the mat.",
        "Inhale and lower hips slowly back down without swinging."
      ],
      posture: "Head and shoulders stay relaxed on the mat; movement comes from a small, controlled pelvic scoop.",
      safetyTips: "Do not swing your legs using momentum or let your lower back pop off the floor on the way down."
    },

    // FULL BODY
    {
      id: "fullbody-beginner",
      name: "Beginner Full-Body Mobility & Flow",
      category: "Full Body",
      difficulty: "Beginner",
      repsDuration: "15–20 min guided full-body session",
      timerSeconds: 60,
      summary: "Welcoming, joint-friendly full-body mobility and gentle movement flow designed for beginners.",
      videoId: "DcNrDvXLgc0",
      videoTitle: "Full Body MOBILITY Routine for Beginners (20 minutes)",
      searchQuery: "beginner full body workout mobility routine at home",
      instructions: [
        "Prepare a clear space with a mat and keep a glass of water nearby.",
        "Begin with 2–3 minutes of gentle breathing, neck rolls, and arm circles.",
        "Follow along with smooth squats, wall push-ups, glute bridges, and cat-cow stretches at your own pace.",
        "Finish with 2 minutes of calm stretching and slow exhales."
      ],
      posture: "Move with curiosity rather than force—aim for smooth, comfortable range of motion throughout.",
      safetyTips: "Pause whenever you need water or rest. Skip or modify any movement that causes sharp joint discomfort."
    },
    {
      id: "fullbody-intermediate",
      name: "Intermediate No-Equipment Full Body",
      category: "Full Body",
      difficulty: "Intermediate",
      repsDuration: "20 min structured intervals (40s work / 20s rest)",
      timerSeconds: 40,
      summary: "Energizing 20-minute bodyweight circuit blending squats, lunges, planks, and upper-body strength.",
      videoId: "5eiDZW3e7mA",
      videoTitle: "20 MIN FULL BODY WORKOUT // no equipment (MadFit)",
      searchQuery: "20 min intermediate full body workout no equipment",
      instructions: [
        "Warm up first with arm circles and light marching in place for 2 minutes.",
        "Move through balanced upper, lower, and core stations for 40 seconds each with 20 seconds rest.",
        "Focus on clean, controlled form over speed in every round.",
        "Cool down with gentle hip and hamstring stretches."
      ],
      posture: "Brace your core during transitions and keep breathing steadily through effort intervals.",
      safetyTips: "Take longer rests whenever needed and switch jumping moves to low-impact steps if preferred."
    },
    {
      id: "fullbody-routine",
      name: "Standing Full-Body Energy Routine",
      category: "Full Body",
      difficulty: "Beginner",
      repsDuration: "15–20 min all-standing routine",
      timerSeconds: 45,
      summary: "All-standing, zero-floor-transition routine ideal for refreshing energy during busy days.",
      videoId: "HhdYlniTjvg",
      videoTitle: "20 MIN FULL BODY HIIT — All Standing, No Equipment (MadFit)",
      searchQuery: "all standing full body workout no equipment beginner",
      instructions: [
        "Wear supportive shoes or practice barefoot on a non-slip mat.",
        "Follow rhythmic standing steps, squats, punches, and knee lifts at a comfortable pace.",
        "Keep movements low-impact by stepping side-to-side instead of hopping whenever desired.",
        "End with standing calf, quad, and shoulder stretches."
      ],
      posture: "Stay light on your feet with chest lifted and shoulders relaxed.",
      safetyTips: "Modify pace freely—consistency and joy matter far more than matching every fast beat."
    }
  ],

  DEFAULT_WEEKLY_PLAN: [
    { day: "Monday", focus: "Arms", duration: "20 mins", notes: "Focus on smooth posture and light controlled reps.", exerciseIds: ["arm-circles", "wall-pushups", "bicep-curls", "shoulder-taps"], completed: false },
    { day: "Tuesday", focus: "Thighs and hips", duration: "25 mins", notes: "Warm up hips before squats and glute bridges.", exerciseIds: ["squats", "lunges", "glute-bridges", "donkey-kicks"], completed: false },
    { day: "Wednesday", focus: "Cardio", duration: "20 mins", notes: "Brisk walk, cycling, dance, or standing routine.", exerciseIds: ["fullbody-routine", "step-ups"], completed: false },
    { day: "Thursday", focus: "Core", duration: "20 mins", notes: "Slow breathing and spine-friendly core control.", exerciseIds: ["plank", "dead-bugs", "bird-dogs", "reverse-crunches"], completed: false },
    { day: "Friday", focus: "Full body", duration: "25 mins", notes: "Balanced whole-body strength and flow.", exerciseIds: ["fullbody-beginner", "fullbody-intermediate"], completed: false },
    { day: "Saturday", focus: "Fun activities", duration: "30 mins", notes: "Badminton, nature walk, swimming, or dancing!", exerciseIds: ["arm-circles", "side-leg-raises"], completed: false },
    { day: "Sunday", focus: "Rest and recovery", duration: "15 mins", notes: "Gentle stretching, hydration, and joyful rest.", exerciseIds: ["fullbody-beginner"], completed: false }
  ],

  INDIAN_MEALS: {
    Breakfast: [
      { id: "bf-idli", name: "Idli and Sambar", note: "Soft steamed rice-lentil cakes with warm vegetable sambar & coconut chutney." },
      { id: "bf-dosa", name: "Dosa and Chutney", note: "Crisp fermented dosa paired with roasted chana/coconut chutney or sambar." },
      { id: "bf-eggs", name: "Eggs & Whole-Grain Toast / Poha", note: "Boiled or masala scrambled eggs with veggies and warm tea." },
      { id: "bf-fruits", name: "Fruits and Milk", note: "Seasonal banana, papaya, or apple alongside warm milk or oats." }
    ],
    Lunch: [
      { id: "ln-rice", name: "Rice", note: "Steamed rice or brown/hand-pounded rice for steady afternoon energy." },
      { id: "ln-dal", name: "Dal or Sambar", note: "Comforting moong, toor, or masoor dal tempered with cumin and garlic." },
      { id: "ln-veg", name: "Seasonal Vegetables (Sabzi)", note: "Stir-fried bhindi, palak, beans poriyal, or mixed veg curry." },
      { id: "ln-curd", name: "Fresh Curd / Buttermilk", note: "Probiotic homemade dahi or spiced chaas to support digestion." },
      { id: "ln-paneer", name: "Paneer or Protein Foods", note: "Paneer bhurji, chole, rajma, sprouts, tofu, fish, or grilled chicken." }
    ],
    Snacks: [
      { id: "sn-fruits", name: "Fresh Seasonal Fruits", note: "Guava, mango, pomegranate, orange, or banana." },
      { id: "sn-nuts", name: "Mixed Nuts & Seeds", note: "A small handful of soaked almonds, walnuts, or pumpkin seeds." },
      { id: "sn-chana", name: "Roasted Chana", note: "Crunchy roasted chickpeas with a pinch of jeera or peanuts." },
      { id: "sn-milk", name: "Milk or Yoghurt", note: "Warm turmeric milk, plain curd bowl, or unsweetened lassi." }
    ],
    Dinner: [
      { id: "dn-chapati", name: "Chapati or Rice", note: "Soft whole-wheat rotis, phulkas, millet bhakri, or light rice." },
      { id: "dn-veg", name: "Vegetable Curry", note: "Homestyle lauki, gobi, tinda, baingan, or mixed sabzi." },
      { id: "dn-protein", name: "Paneer, Dal, Eggs or Chicken", note: "Palak paneer, yellow dal, egg curry, or light homestyle chicken." }
    ]
  },

  HABIT_DEFINITIONS: [
    { id: "physical_activity", label: "Physical activity", desc: "Any joyful movement—walk, stretch, or workout." },
    { id: "balanced_meals", label: "Balanced meals", desc: "Nourishing, regular Indian meals without skipping." },
    { id: "drinking_water", label: "Drinking water", desc: "Staying comfortably hydrated throughout the day." },
    { id: "good_sleep", label: "Good sleep", desc: "Restful 7–8 hours of wind-down and sleep." },
    { id: "relaxation_recovery", label: "Relaxation and recovery", desc: "Mindful breathing, stretching, or quiet screen-free rest." }
  ],

  DEFAULT_CHECKLIST_ITEMS: [
    { id: "chk-1", text: "5-minute morning stretch & deep breaths" },
    { id: "chk-2", text: "Eat a wholesome, unhurried breakfast" },
    { id: "chk-3", text: "Complete today's planned movement or walk" },
    { id: "chk-4", text: "Include protein + colorful veggies at lunch" },
    { id: "chk-5", text: "Step away from screens for 10 mins to relax" }
  ],

  QUOTES: [
    { text: "Take care of your body. It’s the only place you have to live.", author: "Jim Rohn" },
    { text: "Movement is a celebration of what your body can do, not a punishment for what you ate.", author: "FitLife Wellness" },
    { text: "Small, kind habits practiced daily create lifelong strength.", author: "FitLife Wellness" },
    { text: "Rest and recovery are not stepping backward—they are how your muscles grow stronger.", author: "FitLife Wellness" },
    { text: "You don’t have to be extreme to be consistent. Gentle progress still counts.", author: "FitLife Wellness" },
    { text: "Nourish yourself with food that gives you warmth, joy, and steady energy.", author: "FitLife Wellness" },
    { text: "Strength looks different on every body, and your pace is the right pace.", author: "FitLife Wellness" },
    { text: "A 15-minute stretch is always better than waiting for the 'perfect' hour.", author: "FitLife Wellness" }
  ],

  LIFESTYLE_TIPS: [
    { icon: "💧", title: "Sip Water Consistently", text: "Keep a bottle near your desk and pair a glass of water with every meal and snack." },
    { icon: "🍛", title: "Build a Balanced Plate", text: "Aim for comforting combinations like dal + rice + sabzi + curd so meals feel satisfying and nourishing." },
    { icon: "🌿", title: "Honor Rest Days", text: "Recovery days help joints, mood, and muscles rebound so you return to movement feeling energized." },
    { icon: "🧘", title: "Listen to Form Over Speed", text: "Slow, mindful repetitions protect your spine and knees while building deeper strength." }
  ],

  BODY_POSITIVE_MESSAGES: [
    "Your worth is never measured by a scale, clothing size, or mirror.",
    "Notice non-scale victories: deeper sleep, steadier mood, easier stairs, and calmer breathing.",
    "Fueling your body regularly—with idli, dal, roti, fruits, and joy—is an act of self-respect.",
    "Every body deserves gentle movement, patient recovery, and compassionate self-talk."
  ],

  BADGES: [
    { id: "first-workout", icon: "🌸", name: "First Step", desc: "Log your very first exercise or workout." },
    { id: "habit-starter", icon: "✨", name: "Mindful Day", desc: "Complete 4+ daily habits in a single day." },
    { id: "hydration-hero", icon: "💧", name: "Hydration Hero", desc: "Drink 8 glasses of water in a day." },
    { id: "meal-planner", icon: "🍛", name: "Balanced Plate", desc: "Save 3+ meals in your Indian Food Planner." },
    { id: "fav-collector", icon: "💜", name: "Curated Favorites", desc: "Save 3+ favorite exercises in your library." },
    { id: "week-builder", icon: "📅", name: "Steady Rhythm", desc: "Complete 3+ workout days in your weekly planner." },
    { id: "note-keeper", icon: "📝", name: "Self-Reflector", desc: "Write a personal wellness progress note." },
    { id: "all-rounder", icon: "🏆", name: "FitLife Explorer", desc: "Log 5+ total workouts in your history." }
  ]
};
