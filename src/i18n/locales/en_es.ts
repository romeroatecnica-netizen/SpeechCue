import { LocaleBundle } from '../types';

export const enBundle: LocaleBundle = {
  seo: {
    title: 'SpeechCue — Occasion & Tone Speech, Toast & Conversation Writer',
    description:
      'Generate structured speeches, wedding toasts, funeral tributes, dinner remarks, and key conversations by tone—emotional, humorous, sarcastic, serene, or conversational. 100% private in your browser.',
    keywords:
      'speech generator by occasion and tone, wedding funeral toast dinner speech writer, write a speech by tone emotional humorous sarcastic, 3 act speech structure, aloud reading timer',
    howToName: 'How to write and pace a speech by occasion and tone',
    howToSteps: [
      {
        name: 'Choose occasion and tone',
        text: 'Select from Wedding & Toast, Funeral & Farewell, Meal & Gathering, Key Conversation, Birthday & Milestone, or Work Farewell, then pick Emotional, Humorous, Sarcastic, Serene, or Conversational tone.',
      },
      {
        name: 'Personalize names and a concrete detail',
        text: 'Enter the recipient name, your relationship, one specific anecdote or key point, and your target duration (45s, 90s, 2m, or 3m).',
      },
      {
        name: 'Review the 3-act SVG arc, rehearse, and print',
        text: 'Check word count and aloud reading time, refine the script in the editor, rehearse with the distraction-free timer, and print cue cards or save locally as JSON.',
      },
    ],
    faqItems: [
      {
        question: 'Does SpeechCue upload my personal stories or use an AI API?',
        answer:
          'No. SpeechCue runs 100% deterministically in your browser with zero external AI calls, no API keys, and no server uploads. Everything stays in your localStorage.',
      },
      {
        question: 'How is a sarcastic or humorous tone kept respectful?',
        answer:
          'Each occasion × tone pairing includes a context-appropriateness note and calibrated phrasing that uses warm, affectionate wit—punching up or teasing lightly without crossing respectful boundaries.',
      },
      {
        question: 'How accurate is the aloud reading time calculator?',
        answer:
          'Speaking duration is calculated at a natural podium cadence (~132 words per minute in English, adjusted per language) plus short breathing pauses so you rarely rush.',
      },
      {
        question: 'Can I save my drafts and print clean cue sheets?',
        answer:
          'Yes. You can store unlimited drafts locally, export or import your library as JSON, and print a clean @media print sheet with no menus or ads.',
      },
    ],
  },
  nav: {
    generator: 'Generator',
    savedDrafts: 'Saved Drafts',
    guide: 'Speaking Guide',
    faq: 'FAQ',
    readingMode: 'Reading View',
  },
  hero: {
    kicker: 'Occasion & Tone Script Studio',
    h1: 'Craft speeches, toasts, and key conversations shaped to the room.',
    subtitle:
      'Pick the moment, calibrate the emotional temperature, weave in one real detail, and rehearse with a 3-act pacing arc—100% locally in your browser.',
    privacyBadge:
      '100% client-side draft generator · Zero AI API calls · Saved locally in your browser',
  },
  controls: {
    sectionTitle: '1. Configure Occasion, Tone & Details',
    occasionLabel: 'Occasion / Situation',
    toneLabel: 'Voice & Tone',
    contextNoteLabel: 'Context note',
    recipientLabel: 'Recipient / Protagonist',
    speakerLabel: 'Your name',
    relationshipLabel: 'Your role / relationship',
    anecdoteLabel: 'Concrete anecdote or key point',
    durationLabel: 'Target duration',
    pauseToggleLabel: 'Include [pause] breath cues',
    regenerateBtn: 'Vary draft',
    resetDraftBtn: 'Restore generated',
    saveDraftBtn: 'Save draft',
    favoriteBtn: 'Favorite',
    favoritedBtn: 'Favorited',
    durations: {
      45: '45s · Brief toast',
      90: '90s · Standard remark',
      120: '2m · Full tribute',
      180: '3m · Extended speech',
    },
  },
  occasions: {
    wedding: {
      label: 'Wedding & Toast',
      shortLabel: 'Wedding',
      description: 'Ceremony speeches, reception toasts, and vows-adjacent remarks.',
      defaultRecipientPlaceholder: 'e.g., Clara & Mateo',
      defaultRelationshipPlaceholder: 'e.g., older sister / best friend',
      defaultAnecdotePlaceholder: 'e.g., the rainy road trip when you still laughed for three hours straight',
    },
    funeral: {
      label: 'Funeral & Tribute',
      shortLabel: 'Funeral',
      description: 'Dignified eulogies, memorial reflections, and farewell tributes.',
      defaultRecipientPlaceholder: 'e.g., Uncle Arthur',
      defaultRelationshipPlaceholder: 'e.g., nephew / lifelong colleague',
      defaultAnecdotePlaceholder: 'e.g., teaching everyone at the Sunday table how to fix anything with patience',
    },
    meal: {
      label: 'Meal & Gathering',
      shortLabel: 'Gathering',
      description: 'Dinner welcomes, family table blessings, and hosted evenings.',
      defaultRecipientPlaceholder: 'e.g., everyone around this table',
      defaultRelationshipPlaceholder: 'e.g., host / grateful friend',
      defaultAnecdotePlaceholder: 'e.g., finally pulling off a night where nobody has to check their watch',
    },
    conversation: {
      label: 'Difficult / Key Conversation',
      shortLabel: 'Conversation',
      description: 'Clear boundaries, overdue apologies, honest feedback, or asks.',
      defaultRecipientPlaceholder: 'e.g., Jordan',
      defaultRelationshipPlaceholder: 'e.g., partner / teammate',
      defaultAnecdotePlaceholder: 'e.g., how we have been talking past each other since last month’s deadline',
    },
    milestone: {
      label: 'Birthday & Milestone',
      shortLabel: 'Milestone',
      description: '30th/50th birthdays, anniversaries, graduations, and retirements.',
      defaultRecipientPlaceholder: 'e.g., Elena',
      defaultRelationshipPlaceholder: 'e.g., childhood friend',
      defaultAnecdotePlaceholder: 'e.g., turning a tiny kitchen project into something the whole neighborhood loves',
    },
    farewell: {
      label: 'Work Farewell & Thanks',
      shortLabel: 'Work Farewell',
      description: 'Team departures, mentor thank-yous, and career transitions.',
      defaultRecipientPlaceholder: 'e.g., the product & design team',
      defaultRelationshipPlaceholder: 'e.g., outgoing lead / colleague',
      defaultAnecdotePlaceholder: 'e.g., staying calm through three launch nights and still celebrating the small wins',
    },
  },
  tones: {
    emotional: { label: 'Emotional', nuanceSummary: 'Warm, heartfelt, unguarded gratitude' },
    humorous: { label: 'Humorous', nuanceSummary: 'Light observational wit with warmth' },
    sarcastic: { label: 'Sarcastic', nuanceSummary: 'Dry affectionate irony, never cruel' },
    serene: { label: 'Serene', nuanceSummary: 'Calm, grounded, steady cadence' },
    conversational: { label: 'Conversational', nuanceSummary: 'Natural, spoken-word ease' },
  },
  contextNotes: {
    wedding: {
      emotional: 'Ideal for close family and best friends. Anchor sentiment in one tangible memory so tears feel earned, not rehearsed.',
      humorous: 'Works wonderfully at receptions. Tease habits everyone recognizes, then pivot cleanly back to genuine admiration.',
      sarcastic: 'Keep dry irony strictly affectionate and aimed at yourself or shared misadventures—never undermine the couple’s commitment.',
      serene: 'Graceful and timeless for intimate weddings or formal dinners. Slow your phrasing after the opening line.',
      conversational: 'Feels effortless and unscripted. Speak as if addressing a warm living room rather than reading a proclamation.',
    },
    funeral: {
      emotional: 'Honest grief lands deeper than grand adjectives. Let quiet pauses carry what words cannot fully hold.',
      humorous: 'Gentle humor relieves tension at memorials when it celebrates the person’s real spirit and quirks with tenderness.',
      sarcastic: 'Use extreme restraint: only invoke dry wit if the departed was famous for it, and frame it purely as an inside tribute of love.',
      serene: 'The safest, most comforting register for memorials. Steady breathing helps both you and the room stay grounded.',
      conversational: 'Warm and human—ideal when speaking at a celebration of life where sharing a vivid everyday memory matters most.',
    },
    meal: {
      emotional: 'Elevates a family dinner or reunion into a moment people remember long after plates are cleared.',
      humorous: 'Great icebreaker before food is served. Keep it crisp—hungry guests reward brevity.',
      sarcastic: 'Playful dry remarks about cooking mishaps or long overdue schedules work well as long as the closing toast is sincere.',
      serene: 'Sets an unhurried tone for meaningful conversation around the table.',
      conversational: 'Natural and welcoming; keeps hosts and guests relaxed without feeling performative.',
    },
    conversation: {
      emotional: 'Useful for apologies or reconciliation. Pair vulnerability with clarity on what you hope happens next.',
      humorous: 'Only use light humor to break initial awkwardness—switch quickly to direct, respectful clarity for the core point.',
      sarcastic: 'Caution: sarcasm easily sounds defensive in serious talks. Here it is framed purely as gentle self-deprecation to lower tension.',
      serene: 'The gold standard for difficult conversations. Calm pacing lowers defensiveness and invites real listening.',
      conversational: 'Direct, plainspoken, and collaborative—ideal for peer check-ins, boundaries, or honest feedback.',
    },
    milestone: {
      emotional: 'Highlights the arc of who they have become, honoring both effort and character.',
      humorous: 'Celebrates age or milestones with affectionate teasing that makes the honoree smile.',
      sarcastic: 'Dry birthday banter works well among close friends—pair one sharp joke with unmistakable respect.',
      serene: 'Reflective and poised, suited for significant anniversaries or retirement tributes.',
      conversational: 'Easygoing and genuine, perfect for backyard parties or informal toasts.',
    },
    farewell: {
      emotional: 'Memorable for long tenures or close mentors. Name specific ways their guidance shaped you.',
      humorous: 'Light jokes about shared meetings, coffee habits, or deadlines keep office goodbyes upbeat.',
      sarcastic: 'Dry office humor lands cleanly when aimed at shared work absurdities rather than individual colleagues.',
      serene: 'Professional, appreciative, and dignified—strong for leadership transitions or formal team lunches.',
      conversational: 'Authentic and collegial, great for stand-ups, team dinners, or small group farewells.',
    },
  },
  diagram: {
    title: '3-Act Speech Structure & Pacing Arc',
    subtitle: 'Proportional balance across Opening Hook, Core Story, and Closing',
    openingLabel: 'Act 1 · Opening Hook',
    coreLabel: 'Act 2 · Core Story / Point',
    closingLabel: 'Act 3 · Memorable Closing',
    wordsUnit: 'words',
    secondsUnit: 's',
    pauseMarkerLabel: 'Breath pause cues',
  },
  editor: {
    title: '2. Script Editor & Pacing Metrics',
    draftTitlePlaceholder: 'Draft title (e.g., Clara & Mateo Reception Toast)',
    customBadge: 'Edited manually',
    generatedBadge: 'Generated structure',
    wordsLabel: 'Words',
    readingTimeLabel: 'Est. aloud time',
    targetLabel: 'Target',
    paceOnTarget: 'On target pace',
    paceSlightlyLong: 'Slightly over target — trim 1–2 lines or slow lightly',
    paceSlightlyShort: 'Slightly under target — leaves comfortable room for pauses',
    copyTextBtn: 'Copy script',
    copiedBtn: 'Copied',
    copyLinkBtn: 'Copy link',
    linkCopiedBtn: 'Link copied',
    printBtn: 'Print / PDF',
    readingViewBtn: 'Rehearse aloud',
    speakerNotesLabel: 'Private podium / rehearsal notes',
    speakerNotesPlaceholder: 'e.g., Make eye contact with parents before Act 3; pause for clinking glasses.',
  },
  readingModal: {
    title: 'Clean Reading & Rehearsal View',
    closeBtn: 'Close',
    fontSizeLabel: 'Text size',
    timerLabel: 'Elapsed',
    targetLabel: 'Target',
    startTimer: 'Start timer',
    pauseTimer: 'Pause',
    resetTimer: 'Reset',
    printFromModal: 'Print sheet',
    rehearsalTip: 'Read at an unhurried conversational pace. Treat every [pause] cue as two quiet breaths.',
  },
  draftsPanel: {
    title: 'Saved Drafts & JSON Backup',
    emptyState: 'No saved drafts yet. Save your current script to keep variants for later.',
    loadBtn: 'Open',
    deleteBtn: 'Delete',
    favoriteFilterAll: 'All',
    favoriteFilterOnly: 'Favorites',
    exportJsonBtn: 'Export JSON',
    importJsonBtn: 'Import JSON',
    importSuccess: 'Backup imported into local library.',
    importError: 'Invalid JSON backup file.',
    savedToast: 'Draft saved locally in your browser.',
  },
  ads: {
    sponsoredLabel: 'Advertisement',
    midSlotNote: 'Reserved 728×90 / Responsive Media.net Placement',
    bottomSlotNote: 'Reserved Footer Media.net Placement',
  },
  toolkit: {
    title: 'Speaker & Rehearsal Toolkit',
    subtitle: 'Practical physical and study tools for preparing talks without staring at a phone.',
    disclosure: 'Contextual resource links (rel="sponsored nofollow noopener").',
    items: [
      {
        title: 'Pocket Speech Cue Cards (3×5 Heavyweight)',
        category: 'Podium Cards',
        description: 'Thick matte index cards that will not curl under sweaty hands or stage lights.',
        ctaLabel: 'Explore cue cards',
        href: 'https://www.amazon.com/s?k=3x5+heavyweight+blank+index+cards',
      },
      {
        title: 'Hardcover Lay-Flat Rehearsal Notebook',
        category: 'Writing Craft',
        description: 'Thread-bound A5 notebook for outlining anecdotes, edits, and margin pacing marks.',
        ctaLabel: 'View notebooks',
        href: 'https://www.amazon.com/s?k=hardcover+lay+flat+a5+notebook',
      },
      {
        title: 'Talk Like TED / Rhetoric & Toast Guides',
        category: 'Oratory Guide',
        description: 'Concise books on narrative hooks, vocal pauses, and structuring memorable toasts.',
        ctaLabel: 'Browse guides',
        href: 'https://www.amazon.com/s?k=public+speaking+and+toast+writing+books',
      },
      {
        title: 'Silent Desk Timer & Voice Recorder',
        category: 'Rehearsal Gear',
        description: 'Dedicated pocket recorder and visual timer to test cadence away from phone notifications.',
        ctaLabel: 'Check timers',
        href: 'https://www.amazon.com/s?k=digital+voice+recorder+visual+timer',
      },
    ],
  },
  guide: {
    mainTitle: 'How to Write & Deliver Remarks That Fit the Moment',
    mainLead:
      'Great speeches and difficult conversations rarely fail from lack of vocabulary—they fail when tone clashes with the room or pacing runs twice as long as intended.',
    sections: [
      {
        title: '1. Calibrating Tone: Emotion, Serenity, Humor & Measured Sarcasm',
        lead: 'Match your register to the emotional gravity of the room before writing the first sentence.',
        cards: [
          {
            heading: 'When Emotion or Serenity Works Best',
            body: 'Weddings, memorials, and high-stakes personal conversations reward grounded sincerity. Instead of stacking abstract compliments, name one observable habit or moment. Let a quiet pause carry the emotional weight rather than over-explaining.',
          },
          {
            heading: 'Using Humor & Dry Irony Safely',
            body: 'Humor relieves tension when it unites the room around a shared truth. Keep sarcastic or wry observations strictly affectionate—aim them at yourself, minor mishaps, or universal quirks, and always close on genuine warmth.',
          },
        ],
      },
      {
        title: '2. The 3-Act Micro-Structure for Any Spoken Moment',
        lead: 'Whether you have 45 seconds for a dinner toast or 3 minutes at a podium, three clear beats keep listeners with you.',
        cards: [
          {
            heading: 'Act 1 (20%) · Opening Hook',
            body: 'Establish why everyone is gathered or why you asked to talk in one crisp, human sentence. Skip apologetic throat-clearing like "I am not good at speeches."',
          },
          {
            heading: 'Act 2 (55%) · Concrete Story or Core Point',
            body: 'Zoom into one specific memory, turning point, or clear request. Specific details—a rainy drive, a quiet favor, a late-night launch—make listeners trust the feeling.',
          },
          {
            heading: 'Act 3 (25%) · Memorable Closing',
            body: 'Bridge from the story to a clear wish, toast, or next step. End cleanly on your strongest line rather than trailing off with "so yeah, that is all."',
          },
        ],
      },
      {
        title: '3. Rehearsing Aloud: Rhythm, Pauses & Eye Contact',
        lead: 'Written prose reads faster silently than it lands aloud in a real room.',
        cards: [
          {
            heading: 'Read at 125–135 Words Per Minute',
            body: 'Nervous speakers speed up by 25%. Practicing twice with SpeechCue’s reading timer teaches your ear what a calm, audible cadence feels like.',
          },
          {
            heading: 'Print Your Sheet & Mark Eye-Contact Beats',
            body: 'Use the print button to bring paper cue notes instead of scrolling a glowing phone screen. Look up at the end of Act 1 and right before your final line.',
          },
        ],
      },
    ],
    faqTitle: 'Frequently Asked Questions',
    privacyBanner:
      '100% client-side speech, toast, and conversation draft generator. All drafts, names, and notes remain stored locally in your browser without AI API calls or server uploads.',
  },
  footer: {
    tagline: 'SpeechCue — Deterministic Occasion & Tone Script Studio',
    canonicalLabel: 'Canonical home',
    localNotice: 'All drafts stay in your browser localStorage.',
  },
  templates: {
    pauseCue: '[pause 2s]',
    breatheCue: '[breathe]',
    actHeaders: {
      opening: 'Opening',
      core: 'Core Story',
      closing: 'Closing',
    },
    defaultNames: {
      recipient: 'Alex',
      speaker: 'Sam',
      relationship: 'close friend',
      anecdote: 'the afternoon we turned an unexpected setback into one of our favorite memories',
    },
    openings: {
      wedding: {
        emotional: [
          'Looking around this room tonight, you can feel how long everyone has waited to celebrate {recipient}.',
          'For those who do not know me, I am {speaker}, {relationship}, and standing here for {recipient} means more than I can easily put into a microphone.',
          'Some days arrive quietly, and others—like tonight—make every mile that brought {recipient} here feel unmistakably worth it.',
        ],
        humorous: [
          'Good evening everyone—I am {speaker}, {relationship}, which technically makes me responsible for keeping this toast shorter than the wait for the bar.',
          'When {recipient} asked me to say a few words, I promised myself two things: stay under three minutes, and avoid crying before the dessert arrives.',
          'Love is patient, love is kind, and if you know {recipient}, love also requires an impressive tolerance for last-minute plans.',
        ],
        sarcastic: [
          'I am {speaker}, {relationship}, and yes, against all statistical odds and several questionable group-chat decisions, {recipient} actually made it to this evening.',
          'They told me to keep this dignified, which is bold coming from {recipient}, considering how many chaotic chapters got us to this table.',
          'Let us pause and admire the miracle tonight: {recipient} agreed on a schedule, dressed up on time, and still looks genuinely thrilled.',
        ],
        serene: [
          'There is a rare calm in watching two people find their footing together, and tonight belongs to {recipient}.',
          'Thank you all for gathering so warmly. As {relationship}, it is a privilege to pause for a quiet moment and honor {recipient}.',
          'In the middle of all the music and celebration, it feels good to take one unhurried minute to appreciate what {recipient} have built.',
        ],
        conversational: [
          'Hi everyone, I am {speaker}—{relationship}—and I just want to take a quick moment to talk about {recipient}.',
          'If you have spent even ten minutes around {recipient}, you already know why tonight feels less like a formal event and more like home.',
          'I did not want to overthink this tonight, because being around {recipient} has always been refreshingly simple.',
        ],
      },
      funeral: {
        emotional: [
          'Words feel small on a day like today, yet standing together to remember {recipient} reminds us how deeply one life can shape so many others.',
          'I am {speaker}, {relationship}, and the hardest part of today is realizing how much quiet warmth {recipient} carried into every room.',
          'We gather with heavy hearts, but also with unmistakable gratitude for every year we had with {recipient}.',
        ],
        humorous: [
          'Anyone who truly knew {recipient} knows they would have gently rolled their eyes if we spent today looking purely grim.',
          'I am {speaker}, {relationship}, and before anything else, I can almost hear {recipient} reminding us not to take ourselves too seriously.',
          'Even in grief, remembering {recipient} brings an involuntary smile—because joy was never far behind whenever they walked in.',
        ],
        sarcastic: [
          'If {recipient} could see us all dressed up and behaving this politely, they would already have one eyebrow raised and a dry remark ready.',
          'As {relationship}, I know {recipient} had zero patience for fake solemnity, so I will keep this honest, sharp, and true to who they were.',
          '{recipient} never asked for saintly speeches—they preferred straight talk, good company, and a well-timed piece of wit.',
        ],
        serene: [
          'We are here in stillness and gratitude to honor the life and steadiness of {recipient}.',
          'As {relationship}, what stays with me most today is the quiet peace {recipient} brought to ordinary days.',
          'Let us take a calm breath together and remember {recipient} not only in loss, but in the enduring grace they left behind.',
        ],
        conversational: [
          'Thank you all for being here today. I am {speaker}, {relationship}, and I simply want to share a small slice of who {recipient} was to us.',
          'When I think about {recipient}, I do not think of grand speeches—I think of everyday moments that made life gentler.',
          'It means a great deal to look out and see so many people whose lives crossed paths with {recipient}.',
        ],
      },
      meal: {
        emotional: [
          'Before we lift our forks, I wanted to pause for just a second and say how rare it feels to have everyone gathered like this.',
          'Calendars pull us in ten directions all year, which makes looking around this table tonight feel genuinely precious.',
          'Meals pass quickly, yet nights like this with {recipient} stay anchored in memory long after the plates are cleared.',
        ],
        humorous: [
          'I promise to keep this brief, because nothing tests human friendship faster than speaking between people and hot food.',
          'Welcome everyone—as {relationship}, my primary duty tonight is making sure nobody leaves hungry or mildly under-caffeinated.',
          'Before anyone reaches for the bread basket, let us take thirty seconds to appreciate that we all coordinated a single evening without rescheduling twice.',
        ],
        sarcastic: [
          'After only four calendar polls and three mild scheduling miracles, we have actually assembled {recipient} in the same room.',
          'Please hold your applause until we confirm nobody burnt the main course—until then, welcome to the table.',
          'I know everyone came strictly for the food, so I will keep the sentimentality mercifully short.',
        ],
        serene: [
          'It is a quiet gift to slow down, share a warm table, and leave the rush of the week outside the door.',
          'Thank you to everyone who helped bring this evening together. May tonight move at an unhurried pace.',
          'Before we begin, let us take a moment to appreciate the warmth of good company and unhurried conversation.',
        ],
        conversational: [
          'Hey everyone—before we dive into dinner, I just wanted to say how glad I am that we pulled tonight together.',
          'Thanks so much for making the time to be here tonight, especially with how busy everyone has been.',
          'Nothing fancy here—just a quick thank-you to {recipient} for making tonight feel so easy and welcome.',
        ],
      },
      conversation: {
        emotional: [
          'Hey {recipient}, thank you for making time to sit down—I asked to talk because what is between us matters too much to leave unspoken.',
          'I wanted to speak openly with you, {recipient}, because I value our trust enough to be honest rather than polite and distant.',
          'I know this is not the easiest conversation to start, {recipient}, yet I care too much about where we stand to keep avoiding it.',
        ],
        humorous: [
          'Thanks for meeting me, {recipient}—I promise this is not an ambush, just an overdue human check-in without hiding behind text messages.',
          'Okay, {recipient}, let us skip the awkward small talk about the weather and talk like two people who actually want things to work.',
          'I figured talking face to face beats writing a three-paragraph message and staring at the typing dots.',
        ],
        sarcastic: [
          'Look, {recipient}, clearly our strategy of pretending everything is totally fine has been working wonders—so maybe let us try honesty instead.',
          'I know we both love an unspoken tension as much as the next person, {recipient}, yet it might be time to actually say the quiet part out loud.',
          'Before either of us writes another overly polite message, {recipient}, let us just put the real issue on the table.',
        ],
        serene: [
          'Thank you for sitting down with me, {recipient}. I want to share my perspective calmly and hear yours without rushing.',
          'I asked for a quiet moment together, {recipient}, so we can look at things clearly and find steady ground.',
          'There is no rush here, {recipient}—I simply want us to talk honestly, stay grounded, and listen well.',
        ],
        conversational: [
          'Hey {recipient}, thanks for taking a few minutes—I wanted to check in directly about something that has been on my mind.',
          'I appreciate you making space for this chat, {recipient}. It feels much better to talk through this in plain language.',
          'Let us talk openly for a few minutes, {recipient}, because I think we can sort this out cleanly together.',
        ],
      },
      milestone: {
        emotional: [
          'Milestones have a way of making us pause and see not just how many years have passed, but how deeply {recipient} has lived them.',
          'As {relationship}, watching {recipient} reach this chapter fills me with real pride and gratitude.',
          'Tonight is not merely about a date on the calendar—it is about celebrating the steady character of {recipient}.',
        ],
        humorous: [
          'Happy milestone to {recipient}—proof that wisdom arrives slowly, usually right after a few questionable decisions.',
          'I am {speaker}, {relationship}, and I was expressly forbidden from mentioning exact numbers tonight, so let us just say {recipient} has aged like fine Wi-Fi: mysteriously stronger in some rooms than others.',
          'Celebrating {recipient} tonight is easy; pretending we all remember twenty years ago accurately is the harder part.',
        ],
        sarcastic: [
          'Congratulations to {recipient} for surviving another major lap around the sun without losing either their dry humor or their patience.',
          'I was told to write something inspiring about {recipient}, which felt ambitious until I remembered how entertaining their detours have been.',
          'Let us raise a glass to {recipient}, who still acts mildly surprised whenever their own hard work pays off.',
        ],
        serene: [
          'There is something deeply grounding about marking a milestone surrounded by people who know your story.',
          'Tonight we honor {recipient} with quiet admiration for the patience, grace, and steadiness that brought them here.',
          'A milestone is a pause on the ridge—a moment to look back gratefully before stepping into what comes next.',
        ],
        conversational: [
          'Hey everyone—I am {speaker}, {relationship}, and I could not let tonight pass without saying a few words about {recipient}.',
          'Thanks for coming out to celebrate {recipient}. When you look around this room, it says everything about how well-loved they are.',
          'It feels great to celebrate {recipient} tonight without making it overly stiff or formal.',
        ],
      },
      farewell: {
        emotional: [
          'Goodbyes rarely feel tidy when a team becomes more than names on a calendar, and stepping away from {recipient} comes with real gratitude.',
          'As {relationship}, I wanted to pause before everything wraps up and thank {recipient} for what we built together.',
          'Projects end and roles shift, yet the kindness and trust I experienced with {recipient} will stay with me wherever I go.',
        ],
        humorous: [
          'Before anyone checks my calendar for one last quick sync, I just want to say thank you to {recipient}.',
          'As {relationship}, I have survived enough shared deadlines with {recipient} to qualify us all for minor medals.',
          'They say leaving a great team is bittersweet—mostly sweet when you remember the inbox, and genuinely bitter when you leave people like {recipient}.',
        ],
        sarcastic: [
          'I promise I will not send a five-page farewell manifesto—just a brief thank-you to {recipient} before I gracefully vanish from the group chat.',
          'To {recipient}: thank you for making even the most questionable Monday mornings oddly survivable.',
          'Yes, I am really leaving, and no, you cannot retroactively assign me one final ticket during this toast.',
        ],
        serene: [
          'Every good chapter deserves a thoughtful closing, and today I want to express sincere appreciation to {recipient}.',
          'As {relationship}, I leave with a quiet sense of pride in what {recipient} accomplished together.',
          'Transitions bring natural reflection, and my overriding feeling today toward {recipient} is calm gratitude.',
        ],
        conversational: [
          'Hey everyone—I just wanted to take a quick minute before logging off for good to say thank you to {recipient}.',
          'Working alongside {recipient} as {relationship} has genuinely been one of the highlights of my time here.',
          'I wanted to keep this simple and personal, because {recipient} made coming to work feel straightforward and human.',
        ],
      },
    },
    cores: {
      wedding: {
        emotional: [
          'Whenever I think of {recipient}, I come back to {anecdote}. In that ordinary moment, you could see how naturally they look out for each other without needing applause.',
          'As {relationship}, what moves me most about {recipient} is not just the big milestones, but {anecdote}—that quiet loyalty is what lasts long after the music fades.',
        ],
        humorous: [
          'If you ever doubted how well {recipient} balance each other, just remember {anecdote}. Somehow they turned chaos into teamwork and still managed to grin about it.',
          'Being {relationship} gave me a front-row seat to {anecdote}, which proved beyond any doubt that if they can survive that together, marriage is going to be a breeze.',
        ],
        sarcastic: [
          'Nobody writes poetry about {anecdote}, yet watching {recipient} navigate it with deadpan calm told me they might actually pull off lifelong partnership.',
          'Take {anecdote}, for instance: any normal pair would have filed for separate vacations, whereas {recipient} turned it into an inside joke.',
        ],
        serene: [
          'One memory stays clear to me: {anecdote}. There was no drama in it, only steady care and mutual respect.',
          'When I reflect on {recipient} as {relationship}, I think of {anecdote}—a quiet reminder that lasting love lives in patience and presence.',
        ],
        conversational: [
          'The moment that sums them up best for me is {anecdote}. It showed how comfortable {recipient} are just being completely themselves together.',
          'Think about {anecdote}. That is the exact energy {recipient} bring into every room—grounded, warm, and genuinely fun to be around.',
        ],
      },
      funeral: {
        emotional: [
          'My clearest memory of {recipient} is {anecdote}. Looking back now, that single detail says everything about their generosity of spirit.',
          'As {relationship}, I keep returning to {anecdote}. That is who {recipient} was when nobody was keeping score—present, steady, and deeply kind.',
        ],
        humorous: [
          'I still laugh thinking about {anecdote}. {recipient} had a gift for cutting through stiffness and making everyone around them breathe easier.',
          'Ask anyone who spent real time with {recipient}, and a story like {anecdote} comes straight to mind—warm, human, and slightly unforgettable.',
        ],
        sarcastic: [
          'Remember {anecdote}? That dry spark was classic {recipient}—never phony, always observant, and somehow caring underneath every sharp line.',
          'Even in {anecdote}, {recipient} refused to do anything halfway or pretend to be someone they were not.',
        ],
        serene: [
          'I hold onto {anecdote} with quiet gratitude. {recipient} taught by example more than by lecture, leaving a steady mark on everyone here.',
          'In remembering {recipient}, {anecdote} captures their calm strength—a life lived with dignity and care.',
        ],
        conversational: [
          'What I will miss most is simple things like {anecdote}. Those everyday moments with {recipient} added up to something irreplaceable.',
          'If you knew {recipient}, you probably have your own version of {anecdote}—a moment where they showed up right when it mattered.',
        ],
      },
      meal: {
        emotional: [
          'Looking at {recipient} tonight, I keep thinking about {anecdote}. That kind of shared warmth is what turns an ordinary meal into something we carry with us.',
          'As {relationship}, moments like {anecdote} remind me why making time for this table matters far more than any errand waiting tomorrow.',
        ],
        humorous: [
          'Honestly, after {anecdote}, just sitting here together feels like a victory worth celebrating.',
          'Between {anecdote} and the fact that everyone actually arrived within twenty minutes of the invite, tonight is already ahead of schedule.',
        ],
        sarcastic: [
          'Considering {anecdote}, the fact that we are all smiling at the same table shows remarkable short-term memory—and great cooking.',
          'We survived {anecdote}, which frankly makes sharing dessert together feel well earned.',
        ],
        serene: [
          'Think of {anecdote}—it shows how much lighter life feels when we pause together and listen without checking the clock.',
          'Having {recipient} here tonight after {anecdote} brings a welcome sense of stillness and gratitude.',
        ],
        conversational: [
          'Especially after {anecdote}, it just feels good to sit down, pass the plates, and catch up properly.',
          'Seeing {recipient} here tonight brings back {anecdote}—good people, zero pretense, and real conversation.',
        ],
      },
      conversation: {
        emotional: [
          'Specifically, I have been carrying {anecdote}, and it left me feeling disconnected when what I really want is honesty between us.',
          'When {anecdote} came up, I realized I had not explained clearly how much it affected me—not to blame you, {recipient}, but so we can move forward cleanly.',
        ],
        humorous: [
          'Clearly {anecdote} was not our smoothest chapter, {recipient}, and neither of us deserves to keep tiptoeing around it like an uninvited houseplant.',
          'When I look at {anecdote}, I think we both tried to stay polite instead of saying what we actually needed.',
        ],
        sarcastic: [
          'Because {anecdote} proved that mind-reading is still an unreliable communication tool, {recipient}, I figured I would try actual words today.',
          'After {anecdote}, pretending nothing happened would win an award for stubbornness, not teamwork.',
        ],
        serene: [
          'My goal in bringing up {anecdote} is clarity, not blame. I want to share what I noticed and hear how it looked from your side, {recipient}.',
          'Looking calmly at {anecdote}, I think we missed a simple chance to align expectations early on.',
        ],
        conversational: [
          'The main thing on my mind is {anecdote}. I want to be straightforward about what I need going forward and make sure we are on the same page, {recipient}.',
          'Bringing up {anecdote} is really just about resetting clearly so neither of us has to guess where things stand.',
        ],
      },
      milestone: {
        emotional: [
          'When I think about how {recipient} got here, I always picture {anecdote}. That spirit—showing up consistently with heart—defines this milestone.',
          'As {relationship}, watching {anecdote} unfold showed me the quiet resilience behind everything {recipient} celebrate tonight.',
        ],
        humorous: [
          'Of course, no tribute to {recipient} would be complete without mentioning {anecdote}—proof that optimism and mild stubbornness can carry anyone far.',
          'Think back to {anecdote}. Only {recipient} could make a moment like that look half-planned and totally charming.',
        ],
        sarcastic: [
          'Take {anecdote}: most people would have quietly abandoned the plan by noon, whereas {recipient} doubled down and somehow made it work.',
          'Sure, {recipient} likes to pretend it was all effortless, even though {anecdote} proved otherwise.',
        ],
        serene: [
          'Looking back at {anecdote}, you can trace a steady thread of integrity in everything {recipient} has built.',
          'What makes this milestone meaningful is moments like {anecdote}—quietly done, deeply felt, and lasting.',
        ],
        conversational: [
          'One story says it all for me: {anecdote}. That is {recipient} in a nutshell—reliable, generous, and always bringing people along.',
          'Whenever someone asks what {recipient} is really like, I point straight to {anecdote}.',
        ],
      },
      farewell: {
        emotional: [
          'What I will remember longest is {anecdote}. Those moments turned daily work into genuine camaraderie with {recipient}.',
          'As {relationship}, seeing {recipient} handle {anecdote} taught me more about trust and teamwork than any handbook ever could.',
        ],
        humorous: [
          'Looking back at {anecdote}, I am genuinely amazed we kept straight faces—and even more grateful I got to share it with {recipient}.',
          'If there is one memory I am taking with me, it is {anecdote}. No future job description will ever match that.',
        ],
        sarcastic: [
          'Naturally, I will miss {recipient} far more than the endless status updates—especially after surviving {anecdote} together.',
          'Whenever someone asks what teamwork looks like, I will fondly recall {anecdote} and smile silently.',
        ],
        serene: [
          'Reflecting on {anecdote}, I am grateful for the steadiness, fairness, and respect {recipient} brought to every week.',
          'Good work is built on trust, and {anecdote} showed the best of {recipient}.',
        ],
        conversational: [
          'From {anecdote} to all the small daily check-ins, working with {recipient} made hard weeks feel lighter.',
          'I will always appreciate {anecdote}—that kind of support from {recipient} makes a real difference.',
        ],
      },
    },
    expansions: {
      wedding: {
        emotional: [
          'What makes a marriage endure is rarely grand speeches; it is how two people treat each other on an ordinary Tuesday when nobody else is watching.',
          'You both bring out a steadier, braver version of each other, and everyone in this room is lucky to witness it.',
        ],
        humorous: [
          'My one piece of unsolicited advice as {relationship}: never stop laughing at the small misunderstandings, and always keep snacks in the car.',
          'Honestly, seeing how effortlessly you two handle each other’s quirks gives the rest of us unrealistic expectations.',
        ],
        sarcastic: [
          'Notice how neither of them ran for the exit during the planning phase—if that is not proof of devotion, nothing is.',
          'May your shared calendar stay mercifully light and your tolerance for each other’s coffee orders stay infinite.',
        ],
        serene: [
          'Keep guarding time for quiet mornings, honest conversation, and patience when seasons get loud.',
          'Love grows strongest in small daily choices made quietly and consistently.',
        ],
        conversational: [
          'It is obvious to anyone watching you two that you genuinely like each other, which turns out to be the best foundation of all.',
          'Here is to keeping things honest, playful, and completely yours as the years roll forward.',
        ],
      },
      funeral: {
        emotional: [
          'Grief stays with us precisely because love went deep; carrying their stories forward is how we keep that light practical and alive.',
          'In the quieter weeks ahead, may every small reminder of their voice bring comfort alongside the ache.',
        ],
        humorous: [
          'They taught us that warmth and wit belong together, even when life gets complicated.',
          'The best tribute we can pay is refusing to let small worries steal the joy they knew how to spot.',
        ],
        sarcastic: [
          'They had zero use for empty flattery, which is why remembering their real voice—flaws, sharp jokes, and giant heart—feels right.',
          'Wherever they are now, they are probably grading our timing and hoping the reception has decent food.',
        ],
        serene: [
          'May we carry forward their patience, their steadiness, and their willingness to listen without haste.',
          'What is truly given in love is never lost; it settles quietly into the way we treat one another.',
        ],
        conversational: [
          'Let us keep telling the ordinary stories—the recipes, the advice, the funny detours—because that is where their spirit lives.',
          'Take care of one another in the days ahead just as {recipient} would have wanted.',
        ],
      },
      meal: {
        emotional: [
          'Good food nourishes the body, yet being truly known around a table is what steadies the heart.',
          'I hope tonight gives everyone one calm hour to feel completely at ease.',
        ],
        humorous: [
          'If anyone still leaves hungry tonight, please blame the pacing, not the kitchen.',
          'Consider this your official permission to ignore every unread email until tomorrow morning.',
        ],
        sarcastic: [
          'Phones stay face down, unsolicited life advice stays optional, and seconds remain strongly encouraged.',
          'Let us eat while it is warm before someone brings up politics or next quarter.',
        ],
        serene: [
          'May the conversation stay unhurried and every seat at this table feel welcoming.',
          'Let us savor both the meal and the rare luxury of not needing to be anywhere else.',
        ],
        conversational: [
          'Take your time, pass everything around twice, and enjoy catching up without watching the clock.',
          'Nights like this remind me how little it takes to feel connected when the right people show up.',
        ],
      },
      conversation: {
        emotional: [
          'I am not looking for a perfect answer tonight—just a fair space where both of us feel heard and respected.',
          'Clear expectations protect goodwill far better than staying silent until frustration builds.',
        ],
        humorous: [
          'Think of this as regular maintenance on a good relationship rather than pulling the emergency brake.',
          'Once we clear this up, we can go back to arguing about normal things like what to eat.',
        ],
        sarcastic: [
          'Saying it plainly now saves both of us roughly six weeks of passive-aggressive sighing.',
          'Consider this my formal resignation from guessing what we both actually meant.',
        ],
        serene: [
          'If either of us needs a minute to think before replying, that space is completely welcome.',
          'Listening with patience matters just as much to me as explaining my side clearly.',
        ],
        conversational: [
          'What matters most to me is agreeing on one practical change we can both stick to this week.',
          'Tell me honestly how you see it from your end so we can meet in the middle.',
        ],
      },
      milestone: {
        emotional: [
          'Years add numbers, yet character is measured in the people who show up to celebrate you when it counts.',
          'You have earned every ounce of goodwill in this room through steady kindness and grit.',
        ],
        humorous: [
          'At this stage in life, wisdom mostly means knowing which invitations to decline before 9 PM.',
          'Whatever comes next, keep the same curiosity—and maybe slightly better backup plans.',
        ],
        sarcastic: [
          'Let the record show you have officially outlasted several questionable trends and still look remarkably composed.',
          'May your next decade feature fewer dramatic plot twists and much better sleep.',
        ],
        serene: [
          'Step into this next chapter without hurry, trusting everything you have already learned.',
          'May the years ahead bring deeper calm, meaningful work, and unhurried mornings.',
        ],
        conversational: [
          'Here is to keeping the best parts of who you are while leaving room for fresh surprises.',
          'We are all rooting for what you tackle next—and ready to celebrate along the way.',
        ],
      },
      farewell: {
        emotional: [
          'Good teams leave a permanent imprint on how you think, listen, and care about craft.',
          'Thank you for every patient explanation, honest review, and shared win along the way.',
        ],
        humorous: [
          'I promise only to reach out when I truly miss our inside jokes—or forget a password.',
          'Keep the standards high, keep the snacks stocked, and keep laughing when things get weird.',
        ],
        sarcastic: [
          'Try not to miss my commentary in long meetings too much—you will adapt eventually.',
          'Remember me fondly whenever someone schedules a Friday afternoon brainstorm.',
        ],
        serene: [
          'I wish every person here steady growth, rewarding projects, and calm focus ahead.',
          'Thank you for making this chapter one I look back on with genuine respect.',
        ],
        conversational: [
          'Do not be strangers—my contact details stay open, and I am always cheering for what you ship next.',
          'It has been a real pleasure sharing the work and the laughs with {recipient}.',
        ],
      },
    },
    closings: {
      wedding: {
        emotional: ['Please raise your glasses with me: to {recipient}, to a lifetime of kindness, and to every chapter waiting ahead. Cheers!'],
        humorous: ['Raise your glasses high for {recipient}—may your love stay deeper than your laundry pile. Cheers!'],
        sarcastic: ['Please raise your glasses to {recipient}: proof that good humor and sheer stubbornness conquer all. Cheers!'],
        serene: ['With deepest warmth, let us raise a glass to {recipient}—may your home always hold peace and laughter.'],
        conversational: ['Everyone raise a glass with me to {recipient}—wishing you both the happiest, easiest years ahead!'],
      },
      funeral: {
        emotional: ['Rest peacefully, {recipient}. You are deeply loved, never forgotten, and carried forward in every life you touched.'],
        humorous: ['Here is to {recipient}—thank you for the wisdom, the stories, and every laugh we will keep retelling.'],
        sarcastic: ['Safe travels, {recipient}—we promise to keep it honest, keep it sharp, and tell your best stories right.'],
        serene: ['May {recipient} rest in peace, and may their quiet grace stay steady with all of us.'],
        conversational: ['Thank you for everything, {recipient}. We will carry your stories with us always.'],
      },
      meal: {
        emotional: ['To good food, true warmth, and {recipient}—thank you for making tonight unforgettable. Cheers!'],
        humorous: ['Glasses up for {recipient}—now let us eat before anything gets cold. Cheers!'],
        sarcastic: ['Raise your glasses to {recipient} for actually showing up—bon appétit!'],
        serene: ['To a calm evening, nourishing food, and the gift of {recipient} around this table.'],
        conversational: ['Cheers to {recipient} and a wonderful night together—dig in, everyone!'],
      },
      conversation: {
        emotional: ['Thank you for hearing me out, {recipient}. What feels like a fair next step from your side?'],
        humorous: ['Thanks for surviving the honest part with me, {recipient}—how do we want to handle it from here?'],
        sarcastic: ['Alright, cards are on the table, {recipient}—your move, calmly and without subtext.'],
        serene: ['Take a moment if you like, {recipient}; I would really value hearing how you see this.'],
        conversational: ['Thanks for listening, {recipient}. What works best for both of us moving forward?'],
      },
      milestone: {
        emotional: ['Raise your glasses to {recipient}—for everything you have built and the bright years still ahead. Cheers!'],
        humorous: ['Happy milestone, {recipient}—never change, except maybe your bedtime. Cheers!'],
        sarcastic: ['To {recipient}: still thriving, still mildly skeptical, and still worth celebrating. Cheers!'],
        serene: ['Here is to {recipient}—wishing you steady joy, health, and calm in every year ahead.'],
        conversational: ['Everyone raise a glass to {recipient}—so glad to celebrate you tonight!'],
      },
      farewell: {
        emotional: ['Thank you from the heart, {recipient}. Wishing you all the best—until our paths cross again.'],
        humorous: ['Cheers to {recipient}—keep crushing it, and save me a seat at the next celebration!'],
        sarcastic: ['Signing off officially—thank you, {recipient}, and good luck explaining my old spreadsheets!'],
        serene: ['With sincere gratitude to {recipient}, I wish you continued success and calm ahead.'],
        conversational: ['Thanks again for everything, {recipient}—stay in touch and take care!'],
      },
    },
  },
};

export const esBundle: LocaleBundle = {
  seo: {
    title: 'SpeechCue — Generador de Discursos, Brindis y Conversaciones por Tono',
    description:
      'Redacta discursos de boda, homenajes fúnebres, brindis de comida y conversaciones pendientes según el tono: emotivo, humorístico, sarcástico, sereno o conversacional. 100 % privado en tu navegador.',
    keywords:
      'generador de discursos boda funeral comida tono, escribir discursos emotivos humoristicos o sarcasticos, guion brindis boda, estructura discurso 3 actos, ensayo en voz alta',
    howToName: 'Cómo escribir y ensayar un discurso según la situación y el tono',
    howToSteps: [
      {
        name: 'Elige situación y tono',
        text: 'Selecciona entre Boda / Brindis, Funeral / Despedida, Comida / Reunión, Conversación Clave, Cumpleaños / Homenaje o Despedida Laboral, y ajusta el tono (Emotivo, Humorístico, Sarcástico, Sereno o Conversacional).',
      },
      {
        name: 'Personaliza nombres y una anécdota concreta',
        text: 'Introduce el nombre del protagonista, tu relación, un recuerdo específico o punto clave y la duración objetivo (45s, 90s, 2m o 3m).',
      },
      {
        name: 'Revisa el esquema SVG en 3 actos, ensaya e imprime',
        text: 'Consulta palabras y duración de lectura en voz alta, edita libremente, ensaya con el cronómetro limpio e imprime en papel o guarda en JSON.',
      },
    ],
    faqItems: [
      {
        question: '¿SpeechCue envía mis nombres o historias a alguna IA externa?',
        answer:
          'No. SpeechCue funciona 100 % de forma local y determinista en tu navegador, sin API keys ni envíos a servidores. Todo se guarda en localStorage.',
      },
      {
        question: '¿Cómo se evita que el tono sarcástico o humorístico falte al respeto?',
        answer:
          'Cada combinación situación × tono incluye una nota de adecuación al contexto y una redacción calibrada: ironía afectuosa o humor ligero sin cruzar límites sensibles.',
      },
      {
        question: '¿Cómo calcula la duración de lectura en voz alta?',
        answer:
          'Calcula el ritmo natural hablado en voz alta (~135 palabras por minuto en español) sumando pausas de respiración para que no corras al leer.',
      },
      {
        question: '¿Puedo guardar borradores en JSON e imprimir sin menús?',
        answer:
          'Sí. Puedes guardar borradores en tu navegador, exportar/importar copias en JSON e imprimir una hoja limpia lista para llevar en mano mediante @media print.',
      },
    ],
  },
  nav: {
    generator: 'Generador',
    savedDrafts: 'Borradores',
    guide: 'Guía de Oratoria',
    faq: 'Preguntas',
    readingMode: 'Vista Lectura',
  },
  hero: {
    kicker: 'Estudio de Guiones por Situación y Tono',
    h1: 'Redacta discursos, brindis y conversaciones clave adaptados al momento.',
    subtitle:
      'Elige la ocasión, calibra el tono emocional, añade un detalle real y ensaya con un arco narrativo en 3 actos—100 % en tu navegador.',
    privacyBadge:
      'Generador 100 % local en cliente · Sin llamadas a APIs de IA · Guardado privado en tu navegador',
  },
  controls: {
    sectionTitle: '1. Configura Situación, Tono y Detalles',
    occasionLabel: 'Situación / Contexto',
    toneLabel: 'Tono y Matiz',
    contextNoteLabel: 'Nota de adecuación',
    recipientLabel: 'Protagonista / Destinatario',
    speakerLabel: 'Tu nombre',
    relationshipLabel: 'Tu rol o relación',
    anecdoteLabel: 'Anécdota concreta o punto clave',
    durationLabel: 'Duración objetivo',
    pauseToggleLabel: 'Incluir señales de [pausa] y respiración',
    regenerateBtn: 'Variar borrador',
    resetDraftBtn: 'Restaurar generado',
    saveDraftBtn: 'Guardar borrador',
    favoriteBtn: 'Favorito',
    favoritedBtn: 'En favoritos',
    durations: {
      45: '45s · Brindis breve',
      90: '90s · Intervención estándar',
      120: '2m · Discurso medio',
      180: '3m · Homenaje completo',
    },
  },
  occasions: {
    wedding: {
      label: 'Boda / Brindis',
      shortLabel: 'Boda',
      description: 'Discursos de ceremonia, brindis de banquete y palabras cercanas.',
      defaultRecipientPlaceholder: 'ej., Clara y Mateo',
      defaultRelationshipPlaceholder: 'ej., hermana mayor / mejor amigo',
      defaultAnecdotePlaceholder: 'ej., aquel viaje bajo la lluvia en el que no paramos de reír durante horas',
    },
    funeral: {
      label: 'Funeral / Despedida',
      shortLabel: 'Funeral',
      description: 'Palabras de despedida dignas, memoria cercana y homenaje sereno.',
      defaultRecipientPlaceholder: 'ej., el tío Arturo',
      defaultRelationshipPlaceholder: 'ej., sobrino / compañero de toda la vida',
      defaultAnecdotePlaceholder: 'ej., enseñarnos con paciencia infinita a arreglar cualquier cosa los domingos',
    },
    meal: {
      label: 'Comida / Reunión',
      shortLabel: 'Comida',
      description: 'Bienvenida en la mesa, brindis familiar y cenas entre amigos.',
      defaultRecipientPlaceholder: 'ej., todos los que estamos en esta mesa',
      defaultRelationshipPlaceholder: 'ej., anfitrión / amigo agradecido',
      defaultAnecdotePlaceholder: 'ej., lograr por fin una noche entera sin mirar el reloj',
    },
    conversation: {
      label: 'Conversación Pendiente',
      shortLabel: 'Conversación',
      description: 'Límites claros, disculpas sinceras, acuerdos o charlas clave.',
      defaultRecipientPlaceholder: 'ej., Jorge',
      defaultRelationshipPlaceholder: 'ej., pareja / compañero de equipo',
      defaultAnecdotePlaceholder: 'ej., cómo llevamos semanas evitando hablar de lo que pasó con el proyecto',
    },
    milestone: {
      label: 'Cumpleaños / Homenaje',
      shortLabel: 'Cumpleaños',
      description: 'Aniversarios, 30/50 años, graduaciones y celebraciones vitales.',
      defaultRecipientPlaceholder: 'ej., Elena',
      defaultRelationshipPlaceholder: 'ej., amiga de la infancia',
      defaultAnecdotePlaceholder: 'ej., convertir un pequeño proyecto de cocina en algo que admira todo el barrio',
    },
    farewell: {
      label: 'Agradecimiento Laboral',
      shortLabel: 'Laboral',
      description: 'Despedidas de equipo, agradecimientos a mentores y cierres de etapa.',
      defaultRecipientPlaceholder: 'ej., todo el equipo de producto',
      defaultRelationshipPlaceholder: 'ej., compañero / responsable saliente',
      defaultAnecdotePlaceholder: 'ej., mantener la calma en tres lanzamientos difíciles sin perder el buen humor',
    },
  },
  tones: {
    emotional: { label: 'Emotivo', nuanceSummary: 'Cálido, cercano y agradecido' },
    humorous: { label: 'Humorístico', nuanceSummary: 'Ligero, cómplice y amable' },
    sarcastic: { label: 'Sarcástico', nuanceSummary: 'Ironía fina y afectuosa, nunca hiriente' },
    serene: { label: 'Sereno', nuanceSummary: 'Pausado, claro y reconfortante' },
    conversational: { label: 'Conversacional', nuanceSummary: 'Natural, directo y espontáneo' },
  },
  contextNotes: {
    wedding: {
      emotional: 'Ideal para familia cercana y mejores amigos. Ancla la emoción en un recuerdo concreto para que suene auténtico.',
      humorous: 'Brilla en el banquete. Bromea con manías reconocibles y cierra siempre volviendo al cariño genuino.',
      sarcastic: 'Mantén la ironía estrictamente cariñosa sobre anécdotas compartidas; nunca pongas en duda el compromiso de la pareja.',
      serene: 'Elegante y atemporal en bodas íntimas o cenas formales. Haz una pausa breve tras la primera frase.',
      conversational: 'Suena natural y cercano, como hablar en el salón de casa sin rigidez ceremonial.',
    },
    funeral: {
      emotional: 'La sinceridad serena llega más hondo que los grandes adjetivos. Deja que los silencios acompañen el texto.',
      humorous: 'Un guiño de humor suave alivia la tensión si celebra la personalidad real de quien despedimos con ternura.',
      sarcastic: 'Máxima cautela: usa ironía mínima solo si la persona era conocida por su humor seco, y siempre como homenaje afectivo.',
      serene: 'El registro más seguro y reconfortante en un funeral. Respirar despacio ayuda a sostener la voz.',
      conversational: 'Cálido y humano, muy adecuado para ceremonias de recuerdo basadas en vivencias cotidianas.',
    },
    meal: {
      emotional: 'Convierte una comida familiar o reencuentro en un momento memorable antes de empezar a servir.',
      humorous: 'Excelente rompehielos. Sé breve: una mesa con comida caliente agradece el ingenio conciso.',
      sarcastic: 'Una broma seca sobre cuadrar agendas o intentos culinarios funciona genial si rematas con un brindis sincero.',
      serene: 'Invita a bajar el ritmo y conversar sin prisas alrededor de la mesa.',
      conversational: 'Espontáneo y acogedor; evita que la bienvenida parezca un discurso rígido.',
    },
    conversation: {
      emotional: 'Útil para pedir disculpas o abrir una reconciliación. Une honestidad emocional con claridad sobre el siguiente paso.',
      humorous: 'Usa un toque ligero solo para rebajar la tensión inicial y pasa enseguida a hablar claro y con respeto.',
      sarcastic: 'Precaución: el sarcasmo puede sonar defensivo. Aquí se calibra como autoironía suave para abrir el diálogo sin herir.',
      serene: 'El mejor tono para conversaciones difíciles: un ritmo calmado reduce la defensiva y facilita escuchar.',
      conversational: 'Directo, claro y constructivo para pactar límites, pedir cambios o dar feedback entre iguales.',
    },
    milestone: {
      emotional: 'Destaca el recorrido vital y el carácter de la persona homenajeada con gratitud tangible.',
      humorous: 'Celebra la edad o el logro con bromas cómplices que hagan sonreír a quien cumple años.',
      sarcastic: 'Funciona muy bien entre amigos de confianza: combina un dardo amable con respeto inequívoco.',
      serene: 'Reflexivo y elegante, ideal para jubilaciones o aniversarios señalados.',
      conversational: 'Fresco y natural para celebraciones informales en casa o terraza.',
    },
    farewell: {
      emotional: 'Memorable tras etapas largas o hacia mentores clave. Nombra aprendizajes concretos.',
      humorous: 'Guiños suaves sobre reuniones interminables o cafés compartidos mantienen el ánimo arriba.',
      sarcastic: 'La ironía laboral funciona si apunta a rutinas absurdas compartidas, jamás contra compañeros concretos.',
      serene: 'Profesional, agradecido y sobrio para cambios de liderazgo o comidas formales de equipo.',
      conversational: 'Cercano y auténtico para despedidas de equipo o últimas reuniones.',
    },
  },
  diagram: {
    title: 'Esquema en 3 Actos y Arco de Lectura',
    subtitle: 'Proporción visual entre Apertura, Historia Central y Cierre',
    openingLabel: 'Acto 1 · Apertura',
    coreLabel: 'Acto 2 · Historia / Punto Clave',
    closingLabel: 'Acto 3 · Cierre Memorable',
    wordsUnit: 'palabras',
    secondsUnit: 's',
    pauseMarkerLabel: 'Pausas de respiración',
  },
  editor: {
    title: '2. Editor Directo y Métricas de Lectura',
    draftTitlePlaceholder: 'Título del borrador (ej., Brindis boda Clara y Mateo)',
    customBadge: 'Editado manualmente',
    generatedBadge: 'Estructura generada',
    wordsLabel: 'Palabras',
    readingTimeLabel: 'Lectura en voz alta',
    targetLabel: 'Objetivo',
    paceOnTarget: 'En el tiempo objetivo',
    paceSlightlyLong: 'Algo largo — recorta 1 o 2 frases o reduce pausas',
    paceSlightlyShort: 'Algo breve — deja margen cómodo para respirar',
    copyTextBtn: 'Copiar texto',
    copiedBtn: 'Copiado',
    copyLinkBtn: 'Copiar enlace',
    linkCopiedBtn: 'Enlace copiado',
    printBtn: 'Imprimir / PDF',
    readingViewBtn: 'Ensayar en voz alta',
    speakerNotesLabel: 'Notas privadas para el momento de hablar',
    speakerNotesPlaceholder: 'ej., Mirar a los padres antes del Acto 3; pausar al levantar la copa.',
  },
  readingModal: {
    title: 'Vista Limpia de Lectura y Ensayo',
    closeBtn: 'Cerrar',
    fontSizeLabel: 'Tamaño',
    timerLabel: 'Transcurrido',
    targetLabel: 'Objetivo',
    startTimer: 'Iniciar reloj',
    pauseTimer: 'Pausar',
    resetTimer: 'Reiniciar',
    printFromModal: 'Imprimir hoja',
    rehearsalTip: 'Lee con calma conversacional. Toma cada marca [pausa] como dos respiraciones tranquilas.',
  },
  draftsPanel: {
    title: 'Borradores Guardados y Respaldo JSON',
    emptyState: 'Aún no hay borradores guardados. Guarda el guion actual para conservar variaciones.',
    loadBtn: 'Abrir',
    deleteBtn: 'Eliminar',
    favoriteFilterAll: 'Todos',
    favoriteFilterOnly: 'Favoritos',
    exportJsonBtn: 'Exportar JSON',
    importJsonBtn: 'Importar JSON',
    importSuccess: 'Copia JSON importada en tu biblioteca local.',
    importError: 'Archivo JSON no válido.',
    savedToast: 'Borrador guardado localmente en tu navegador.',
  },
  ads: {
    sponsoredLabel: 'Publicidad',
    midSlotNote: 'Espacio reservado Media.net 728×90 / adaptable',
    bottomSlotNote: 'Espacio reservado Media.net pie de guía',
  },
  toolkit: {
    title: 'Equipo Práctico de Oratoria y Ensayo',
    subtitle: 'Material tangible para preparar y leer intervenciones sin depender de la pantalla del móvil.',
    disclosure: 'Enlaces contextuales recomendados (rel="sponsored nofollow noopener").',
    items: [
      {
        title: 'Tarjetas / Fichas de Mano para Discursos',
        category: 'Fichas de atril',
        description: 'Cartulina mate de alto gramaje que no brilla bajo focos ni se dobla al sostenerla.',
        ctaLabel: 'Ver fichas de mano',
        href: 'https://www.amazon.es/s?k=tarjetas+fichas+blancas+cartulina',
      },
      {
        title: 'Cuaderno Tapa Dura Apertura Plana (A5)',
        category: 'Escritura',
        description: 'Cuaderno cosido para anotar anécdotas, correcciones y marcas de ritmo.',
        ctaLabel: 'Ver cuadernos',
        href: 'https://www.amazon.es/s?k=cuaderno+tapa+dura+a5',
      },
      {
        title: 'Guías de Oratoria, Retórica y Brindis',
        category: 'Manuales',
        description: 'Lecturas breves sobre estructura narrativa, silencios y escritura para ser escuchada.',
        ctaLabel: 'Explorar guías',
        href: 'https://www.amazon.es/s?k=libros+oratoria+y+discursos',
      },
      {
        title: 'Temporizador Visual y Grabadora de Ensayo',
        category: 'Ensayo en voz alta',
        description: 'Graba tu lectura y controla el ritmo real sin distracciones ni notificaciones.',
        ctaLabel: 'Ver temporizadores',
        href: 'https://www.amazon.es/s?k=grabadora+voz+temporizador+ensayo',
      },
    ],
  },
  guide: {
    mainTitle: 'Guía Práctica: Cómo Adaptar el Tono, Estructurar en 3 Actos y Ensayar',
    mainLead:
      'Un buen discurso o una conversación delicada rara vez fallan por falta de palabras; fallan cuando el tono desentona con la sala o el texto dura el doble de lo debido.',
    sections: [
      {
        title: '1. Cómo Elegir y Medir el Tono Según el Momento',
        lead: 'Antes de escribir la primera línea, lee la temperatura emocional del encuentro.',
        cards: [
          {
            heading: 'Cuándo Apostar por Emoción o Serenidad',
            body: 'Las bodas, despedidas fúnebres y conversaciones personales importantes ganan fuerza con la honestidad concreta. En lugar de acumular elogios abstractos, describe un gesto real y deja que la pausa haga su trabajo.',
          },
          {
            heading: 'Cómo Usar Humor o Sarcasmo Medido sin Faltar al Respeto',
            body: 'El humor funciona cuando une a la sala en una verdad compartida. Si eliges un matiz sarcástico o irónico, dirígelo hacia anécdotas cotidianas o hacia ti mismo, y cierra siempre con afecto explícito.',
          },
        ],
      },
      {
        title: '2. Estructura Breve en 3 Actos: Apertura, Anécdota y Cierre',
        lead: 'Tanto en 45 segundos de brindis como en 3 minutos de homenaje, tres bloques claros mantienen la atención.',
        cards: [
          {
            heading: 'Acto 1 (20 %) · Gancho de Apertura',
            body: 'Sitúa el motivo de la reunión en una frase clara y humana. Evita empezar pidiendo disculpas con tópicos como "se me da fatal hablar en público".',
          },
          {
            heading: 'Acto 2 (55 %) · Anécdota Concreta o Punto Central',
            body: 'Baja a lo específico: un viaje, un consejo, un desacuerdo concreto. El detalle tangible convierte una idea general en algo creíble.',
          },
          {
            heading: 'Acto 3 (25 %) · Cierre Memorable',
            body: 'Conecta la historia con un deseo claro, un brindis o una pregunta abierta. Termina en tu mejor frase sin alargarlo con despedidas improvisadas.',
          },
        ],
      },
      {
        title: '3. Ensayar en Voz Alta: Ritmo, Pausas y Papel',
        lead: 'Lo que se lee rápido en silencio necesita aire cuando se pronuncia frente a otras personas.',
        cards: [
          {
            heading: 'Calcula unas 130–135 Palabras por Minuto',
            body: 'Con los nervios tendemos a acelerar un 25 %. Ensayar dos veces con el cronómetro de lectura te ayuda a interiorizar un ritmo pausado y natural.',
          },
          {
            heading: 'Lleva Ficha Impresa y Marca Miradas',
            body: 'Imprimir el guion limpio evita reflejos del móvil y notificaciones inesperadas. Señala dónde levantar la vista al terminar la apertura y justo antes del brindis final.',
          },
        ],
      },
    ],
    faqTitle: 'Preguntas Frecuentes',
    privacyBanner:
      'Generador 100 % local en el navegador para discursos, brindis y conversaciones. Todos tus borradores, nombres y notas permanecen en localStorage sin llamadas a APIs de IA ni subidas al servidor.',
  },
  footer: {
    tagline: 'SpeechCue — Estudio Determinista de Discursos por Situación y Tono',
    canonicalLabel: 'Dominio canónico',
    localNotice: 'Tus borradores permanecen en el almacenamiento local del navegador.',
  },
  templates: {
    pauseCue: '[pausa 2s]',
    breatheCue: '[respira]',
    actHeaders: {
      opening: 'Apertura',
      core: 'Historia Central',
      closing: 'Cierre',
    },
    defaultNames: {
      recipient: 'Lucía',
      speaker: 'Carlos',
      relationship: 'amigo cercano',
      anecdote: 'la tarde en que convertimos un imprevisto en uno de nuestros mejores recuerdos',
    },
    openings: {
      wedding: {
        emotional: [
          'Mirando esta sala esta noche, se nota cuántas ganas teníamos todos de celebrar a {recipient}.',
          'Para quien no me conozca, soy {speaker}, {relationship}, y estar hoy aquí por {recipient} me emociona mucho más de lo que cabe en un micrófono.',
          'Hay días que pasan sin más y días como hoy en los que cada paso que trajo hasta aquí a {recipient} cobra todo su sentido.',
        ],
        humorous: [
          'Buenas noches a todos: soy {speaker}, {relationship}, lo que básicamente me convierte en responsable de que este brindis dure menos que la cola de la barra.',
          'Cuando {recipient} me pidió decir unas palabras, me prometí dos cosas: no pasarme de tiempo y aguantar sin llorar al menos hasta el postre.',
          'El amor es paciente, el amor es amable y, conociendo a {recipient}, el amor también exige una paciencia admirable con los planes de última hora.',
        ],
        sarcastic: [
          'Soy {speaker}, {relationship}, y sí: contra todo pronóstico estadístico y varias decisiones cuestionables de grupo de WhatsApp, {recipient} ha llegado a esta noche.',
          'Me pidieron un discurso elegante y solemne, lo cual tiene mérito viniendo de {recipient} después de todo lo que hemos vivido juntos.',
          'Admiremos el verdadero milagro de hoy: {recipient} cumplió el horario, se arregló a tiempo y encima irradia felicidad.',
        ],
        serene: [
          'Hay una calma especial en ver a dos personas encontrar su lugar juntas, y esta noche pertenece por entero a {recipient}.',
          'Gracias a todos por acompañar con tanto cariño. Como {relationship}, es un privilegio detenernos un minuto para celebrar a {recipient}.',
          'En medio de la música y los abrazos, sienta bien regalarse un instante tranquilo para reconocer lo que {recipient} han construido.',
        ],
        conversational: [
          'Hola a todos, soy {speaker}, {relationship}, y solo quería tomarme un minuto sencillo para hablar de {recipient}.',
          'Quien haya pasado diez minutos cerca de {recipient} ya sabe por qué hoy se siente menos como un protocolo y más como estar en casa.',
          'No quise preparar nada rebuscado esta noche, porque estar con {recipient} siempre ha sido así de fácil y honesto.',
        ],
      },
      funeral: {
        emotional: [
          'Las palabras parecen quedarse cortas en un día así, pero reunirnos para recordar a {recipient} nos muestra hasta qué punto una vida deja huella.',
          'Soy {speaker}, {relationship}, y lo más difícil hoy es imaginar los días sin la calidez serena que {recipient} traía a cada encuentro.',
          'Estamos aquí con el corazón encogido, pero también con una gratitud inmensa por cada año compartido con {recipient}.',
        ],
        humorous: [
          'Quien conoció de verdad a {recipient} sabe que nos habría mirado con media sonrisa si pasáramos todo el día hablando únicamente en tono solemne.',
          'Soy {speaker}, {relationship}, y casi puedo oír a {recipient} recordándonos que no nos tomemos tan en serio.',
          'Incluso en medio de la tristeza, pensar en {recipient} despierta una sonrisa inevitable por la alegría que dejaba a su paso.',
        ],
        sarcastic: [
          'Si {recipient} nos viera a todos tan formales y bien portados, ya tendría preparada una ceja levantada y un comentario seco.',
          'Como {relationship}, sé que {recipient} no soportaba los discursos impostados, así que hablaré claro y fiel a su carácter.',
          '{recipient} nunca pidió elogios artificiales: prefería la franqueza, la buena compañía y la ironía bien tirada.',
        ],
        serene: [
          'Nos reunimos hoy en serenidad y gratitud para honrar la vida y la templanza de {recipient}.',
          'Como {relationship}, lo que más permanece conmigo es la paz discreta que {recipient} sabía transmitir en los días cotidianos.',
          'Respiremos hondo juntos para recordar a {recipient} no solo desde la ausencia, sino desde el ejemplo tranquilo que nos deja.',
        ],
        conversational: [
          'Gracias a todos por estar hoy aquí. Soy {speaker}, {relationship}, y quiero compartir un pequeño retrato cotidiano de {recipient}.',
          'Cuando pienso en {recipient}, no me vienen grandes discursos, sino gestos diarios que hacían la vida más amable.',
          'Reconforta mirar alrededor y ver a tanta gente cuya vida se cruzó con la de {recipient}.',
        ],
      },
      meal: {
        emotional: [
          'Antes de empezar a comer, quería frenar diez segundos para decir lo especial que es ver a tanta gente querida alrededor de esta mesa.',
          'Las prisas del año nos dispersan por todas partes, y por eso mirar hoy a {recipient} reunidos aquí tiene un valor enorme.',
          'Las comidas pasan deprisa, pero noches así con {recipient} se quedan guardadas mucho después de recoger los platos.',
        ],
        humorous: [
          'Prometo ser brevísimo, porque nada pone más a prueba la amistad que interponerse entre la gente y un plato caliente.',
          'Bienvenidos todos: como {relationship}, mi misión principal esta noche es evitar que nadie se vaya con hambre ni sin reírse un poco.',
          'Antes de atacar el pan, celebremos durante veinte segundos haber cuadrado una fecha sin aplazarla tres veces.',
        ],
        sarcastic: [
          'Tras apenas cuatro encuestas de disponibilidad y tres pequeños milagros logísticos, hemos conseguido sentar a {recipient} en la misma mesa.',
          'Contened los aplausos hasta comprobar que nada se ha quemado en la cocina; mientras tanto, bienvenidos.',
          'Sé perfectamente que habéis venido por la comida, así que os ahorraré un discurso largo.',
        ],
        serene: [
          'Es un regalo poco frecuente bajar el ritmo, compartir mesa y dejar fuera las prisas de la semana.',
          'Gracias a quienes hicieron posible este encuentro. Ojalá la noche avance sin relojes ni tensiones.',
          'Antes de servir, agradezcamos este rato tranquilo de buena compañía y conversación reposada.',
        ],
        conversational: [
          'Hola a todos: antes de empezar, solo quería decir qué alegría da haber sacado adelante esta cena.',
          'Muchas gracias por hacer hueco en la semana para estar aquí hoy, tal y como vamos todos de tiempo.',
          'Sin solemnidades: un brindis sencillo por {recipient} y por lo bien que sienta juntarse así.',
        ],
      },
      conversation: {
        emotional: [
          'Hola {recipient}, gracias por sentarte conmigo; te pedí hablar porque lo nuestro me importa demasiado como para dejarlo en silencio.',
          'Quería hablarte con franqueza, {recipient}, porque valoro nuestra confianza lo bastante como para ser honesto en lugar de distante.',
          'Sé que no es la charla más cómoda de empezar, {recipient}, pero prefiero cuidarnos hablando claro antes que seguir acumulando ruido.',
        ],
        humorous: [
          'Gracias por venir, {recipient}; prometo que no es un interrogatorio, solo una puesta al día humana sin escondernos tras mensajes cortos.',
          'Bueno, {recipient}, saltémonos la charla incómoda del tiempo y hablemos como dos personas que de verdad quieren entenderse.',
          'Pensé que vernos cara a cara era mejor que escribir tres párrafos y quedarnos mirando si alguien está escribiendo.',
        ],
        sarcastic: [
          'Mira, {recipient}, visto que nuestra estrategia de hacer como si no pasara nada funciona regular, quizá toque probar con la sinceridad.',
          'Sé que ambos dominamos el arte de la tensión silenciosa, {recipient}, pero igual va siendo hora de decir lo obvio en voz alta.',
          'Antes de enviarnos otro mensaje excesivamente educado, {recipient}, pongamos el tema real encima de la mesa.',
        ],
        serene: [
          'Gracias por dedicarme este rato tranquilo, {recipient}. Quiero compartir mi punto de vista con calma y escuchar el tuyo sin prisas.',
          'Te pedí un momento aparte, {recipient}, para mirar esto con serenidad y buscar un terreno común claro.',
          'No hay prisa ninguna, {recipient}; solo quiero que hablemos con claridad, respeto y escucha real.',
        ],
        conversational: [
          'Hola {recipient}, gracias por sacar unos minutos; quería comentarte directamente algo que llevo días pensando.',
          'Te agradezco mucho este rato, {recipient}. Se agradece poder hablarlo con naturalidad y sin rodeos.',
          'Hablemos claro unos minutos, {recipient}, porque estoy seguro de que podemos ordenarlo bien entre los dos.',
        ],
      },
      milestone: {
        emotional: [
          'Las fechas señaladas nos invitan a mirar atrás y ver no solo los años cumplidos, sino la forma en que {recipient} los ha vivido.',
          'Como {relationship}, ver a {recipient} llegar a esta etapa me llena de orgullo y afecto sincero.',
          'Hoy no celebramos solo un número en el calendario, sino el carácter leal y generoso de {recipient}.',
        ],
        humorous: [
          'Feliz celebración a {recipient}, la prueba viviente de que la sabiduría llega despacio y casi siempre después de unas cuantas anécdotas dudosas.',
          'Soy {speaker}, {relationship}, y tengo prohibido decir cifras exactas, así que diremos que {recipient} mejora con los años igual que la buena señal de Wi-Fi: misteriosamente mejor en algunas habitaciones.',
          'Celebrar a {recipient} es facilísimo; ponernos de acuerdo sobre lo que pasó hace veinte años ya cuesta más.',
        ],
        sarcastic: [
          'Enhorabuena a {recipient} por completar otra vuelta seria al sol sin perder ni la ironía fina ni la paciencia con nosotros.',
          'Me pidieron algo inspirador sobre {recipient}, lo cual parecía un reto hasta que recordé lo entretenidos que han sido sus desvíos.',
          'Brindemos por {recipient}, que sigue poniendo cara de sorpresa cada vez que su propio esfuerzo da frutos.',
        ],
        serene: [
          'Resulta muy reconfortante marcar una etapa importante rodeados de quienes conocen tu historia.',
          'Hoy honramos a {recipient} con admiración tranquila por la constancia y serenidad que la han traído hasta aquí.',
          'Un aniversario es una pausa en lo alto del camino para agradecer lo vivido antes de seguir avanzando.',
        ],
        conversational: [
          'Hola a todos: soy {speaker}, {relationship}, y no podía dejar pasar la noche sin decir unas palabras sobre {recipient}.',
          'Gracias por venir a celebrar a {recipient}. Ver esta sala llena ya resume lo mucho que se hace querer.',
          'Da gusto celebrar a {recipient} así, sin discursos encorsetados ni protocolos pesados.',
        ],
      },
      farewell: {
        emotional: [
          'Las despedidas nunca quedan del todo ordenadas cuando un equipo se convierte en algo cercano, y despedirme de {recipient} me deja una gratitud enorme.',
          'Como {relationship}, quería hacer una pausa antes de cerrar etapa para dar las gracias de corazón a {recipient}.',
          'Los proyectos terminan y los puestos cambian, pero el respeto y el trato vividos con {recipient} me acompañarán siempre.',
        ],
        humorous: [
          'Antes de que nadie me mande una última reunión rápida de cinco minutos, solo quiero dar las gracias a {recipient}.',
          'Como {relationship}, he sobrevivido junto a {recipient} a suficientes entregas límite como para merecernos una medalla discreta.',
          'Dicen que marcharse de un gran equipo es agridulce: dulce al cerrar el correo, y de verdad amargo al dejar atrás a gente como {recipient}.',
        ],
        sarcastic: [
          'Prometo ahorraros un manifiesto laboral de cinco páginas; solo un gracias directo a {recipient} antes de salir silenciosamente del grupo.',
          'Para {recipient}: gracias por hacer que incluso los lunes más cuestionables resultaran sorprendentemente llevaderos.',
          'Sí, me voy de verdad, y no: no podéis asignarme una última tarea retroactiva durante este brindis.',
        ],
        serene: [
          'Toda buena etapa merece un cierre pensado con calma, y hoy quiero expresar mi sincero aprecio a {recipient}.',
          'Como {relationship}, me marcho con orgullo sereno por todo lo que {recipient} sacamos adelante.',
          'Los cambios traen balance natural, y mi sentimiento principal hacia {recipient} es gratitud tranquila.',
        ],
        conversational: [
          'Hola a todos: quería tomarme un minuto antes de cerrar sesión definitivamente para dar las gracias a {recipient}.',
          'Trabajar codo con codo con {recipient} como {relationship} ha sido de lo mejor de toda esta etapa.',
          'Quise mantenerlo sencillo y cercano, porque {recipient} hizo que el día a día fuera humano y fácil.',
        ],
      },
    },
    cores: {
      wedding: {
        emotional: [
          'Cada vez que pienso en {recipient}, vuelvo a {anecdote}. En ese detalle cotidiano se veía con qué naturalidad se cuidan sin necesitar aplausos.',
          'Como {relationship}, lo que más me conmueve de {recipient} no son las grandes fotos, sino {anecdote}: esa lealtad silenciosa es la que perdura.',
        ],
        humorous: [
          'Si alguien dudaba de lo bien que encajan {recipient}, basta recordar {anecdote}. Convirtieron el lío en trabajo en equipo y encima se rieron.',
          'Ser {relationship} me dio asiento en primera fila para ver {anecdote}, prueba definitiva de que tras aquello el matrimonio será pan comido.',
        ],
        sarcastic: [
          'Nadie escribe sonetos sobre {anecdote}, pero ver a {recipient} resolverlo con humor impasible me confirmó que iban en serio.',
          'Pensemos en {anecdote}: cualquier otra pareja habría pedido vacaciones por separado, y {recipient} lo convirtió en broma interna.',
        ],
        serene: [
          'Guardo con nitidez un recuerdo: {anecdote}. No hubo estridencias, solo cuidado mutuo y respeto tranquilo.',
          'Al pensar en {recipient} como {relationship}, me viene {anecdote}: un recordatorio sereno de que el amor duradero vive en la paciencia.',
        ],
        conversational: [
          'El momento que mejor los define para mí es {anecdote}. Demuestra lo cómodos que están {recipient} siendo tal cual son.',
          'Recordad {anecdote}. Esa es justo la energía que {recipient} llevan a cualquier lugar: cercanía y ganas de disfrutar.',
        ],
      },
      funeral: {
        emotional: [
          'Mi recuerdo más claro de {recipient} es {anecdote}. Visto hoy, ese gesto sencillo resume toda su generosidad.',
          'Como {relationship}, vuelvo una y otra vez a {anecdote}. Así era {recipient} cuando nadie miraba: presente, firme y bondadoso.',
        ],
        humorous: [
          'Todavía me hace sonreír pensar en {anecdote}. {recipient} tenía el don de rebajar cualquier rigidez en segundos.',
          'Preguntad a quien compartiera tiempo con {recipient} y saldrá algo como {anecdote}: cercano, humano e imposible de olvidar.',
        ],
        sarcastic: [
          '¿Os acordáis de {anecdote}? Esa chispa seca era pura marca de {recipient}: cero postureo y mucho corazón debajo.',
          'Incluso en {anecdote}, {recipient} se negó a fingir o hacer nada a medias.',
        ],
        serene: [
          'Conservo {anecdote} con profunda gratitud. {recipient} enseñaba más con su ejemplo sereno que con largos sermones.',
          'Al recordar a {recipient}, {anecdote} refleja su fuerza tranquila y su dignidad cotidiana.',
        ],
        conversational: [
          'Lo que más echaré de menos son cosas sencillas como {anecdote}. Esos ratos cotidianos con {recipient} construyeron algo insustituible.',
          'Quien trató a {recipient} guarda su propia versión de {anecdote}: ese momento en que apareció justo cuando hacía falta.',
        ],
      },
      meal: {
        emotional: [
          'Viendo hoy a {recipient}, pienso en {anecdote}. Ese calor compartido convierte una cena cualquiera en memoria viva.',
          'Como {relationship}, detalles como {anecdote} recuerdan por qué cuidar esta mesa importa más que cualquier prisa de mañana.',
        ],
        humorous: [
          'Sinceramente, después de {anecdote}, vernos todos aquí sentados ya merece un aplauso.',
          'Entre {anecdote} y haber llegado casi a la hora prevista, esta velada ya va ganando por goleada.',
        ],
        sarcastic: [
          'Teniendo en cuenta {anecdote}, que estemos sonriendo en la misma mesa demuestra buena memoria selectiva y mejor cocina.',
          'Sobrevivimos a {anecdote}, así que el postre de hoy está más que justificado.',
        ],
        serene: [
          'Pienso en {anecdote}: muestra lo ligero que se vuelve todo cuando paramos un rato a escucharnos sin mirar el reloj.',
          'Tener aquí a {recipient} tras {anecdote} aporta una calma muy agradecida.',
        ],
        conversational: [
          'Sobre todo después de {anecdote}, sienta de maravilla sentarse, pasar los platos y hablar sin prisas.',
          'Ver a {recipient} esta noche recuerda a {anecdote}: buena gente, cero poses y charla de verdad.',
        ],
      },
      conversation: {
        emotional: [
          'En concreto, llevo tiempo dándole vueltas a {anecdote}, y me hizo sentir distancia cuando lo que quiero es sinceridad entre nosotros.',
          'Cuando ocurrió {anecdote}, me di cuenta de que no expresé cómo me afectó—no para reprocharte nada, {recipient}, sino para avanzar limpios.',
        ],
        humorous: [
          'Claramente {anecdote} no fue nuestro mejor capítulo, {recipient}, y ninguno merece seguir esquivándolo como un mueble incómodo.',
          'Viendo {anecdote}, creo que ambos intentamos ser demasiado correctos en vez de decir lo que necesitábamos.',
        ],
        sarcastic: [
          'Como {anecdote} demostró que la telepatía sigue fallando bastante, {recipient}, pensé que probar con palabras reales sería útil.',
          'Después de {anecdote}, hacer como si nada ganaría un premio a la terquedad, no al entendimiento.',
        ],
        serene: [
          'Mi intención al mencionar {anecdote} es aclarar, no culpar. Quiero contarte cómo lo viví y escuchar tu visión, {recipient}.',
          'Mirando con calma {anecdote}, creo que perdimos una oportunidad sencilla de alinear expectativas a tiempo.',
        ],
        conversational: [
          'El punto principal es {anecdote}. Quiero explicarte con claridad qué necesito ahora y ver cómo encaja contigo, {recipient}.',
          'Sacar {anecdote} busca simplemente poner el contador a cero para no andar adivinando.',
        ],
      },
      milestone: {
        emotional: [
          'Cuando pienso en cómo llegó hasta aquí {recipient}, siempre veo {anecdote}. Esa entrega constante explica todo lo que hoy celebramos.',
          'Como {relationship}, ver {anecdote} me enseñó la entereza discreta detrás de los logros de {recipient}.',
        ],
        humorous: [
          'Ningún homenaje a {recipient} estaría completo sin citar {anecdote}, prueba de que el optimismo y cierta cabezonería llegan lejos.',
          'Acordaos de {anecdote}. Solo {recipient} consigue que algo así parezca medio planeado y encantador.',
        ],
        sarcastic: [
          'Fijaos en {anecdote}: cualquiera habría dejado el plan a mediodía, mientras {recipient} insistió y encima le salió bien.',
          'Claro, {recipient} disimula como si todo saliera solo, aunque {anecdote} demostró lo contrario.',
        ],
        serene: [
          'Mirando atrás hacia {anecdote}, se dibuja una línea coherente de integridad en todo lo que ha construido {recipient}.',
          'Lo valioso de esta fecha vive en momentos como {anecdote}: hechos sin ruido y recordados con cariño.',
        ],
        conversational: [
          'Una escena lo resume todo para mí: {anecdote}. Así es {recipient}: fiable, generosa y siempre sumando gente.',
          'Cuando alguien pregunta cómo es {recipient} de verdad, siempre cuento {anecdote}.',
        ],
      },
      farewell: {
        emotional: [
          'Lo que guardaré más tiempo es {anecdote}. Esos días convirtieron la rutina en verdadero compañerismo con {recipient}.',
          'Como {relationship}, ver a {recipient} en {anecdote} me enseñó más sobre confianza que cualquier manual.',
        ],
        humorous: [
          'Recordando {anecdote}, aún me sorprende que mantuviéramos la compostura—y agradezco haberlo compartido con {recipient}.',
          'Si me llevo un recuerdo imborrable es {anecdote}. Ningún futuro puesto igualará ese nivel.',
        ],
        sarcastic: [
          'Lógicamente echaré mucho más de menos a {recipient} que a las reuniones de seguimiento—sobre todo tras sobrevivir juntos a {anecdote}.',
          'Cuando hablen de trabajo en equipo, recordaré {anecdote} con una sonrisa discreta.',
        ],
        serene: [
          'Al repasar {anecdote}, agradezco la templanza, justicia y respeto que {recipient} aportó cada semana.',
          'El buen trabajo nace de la confianza, y {anecdote} mostró lo mejor de {recipient}.',
        ],
        conversational: [
          'Desde {anecdote} hasta los cafés rápidos de media mañana, trabajar con {recipient} hizo más ligeras las semanas intensas.',
          'Siempre valoraré {anecdote}; ese respaldo de {recipient} marca la diferencia.',
        ],
      },
    },
    expansions: {
      wedding: {
        emotional: [
          'Lo que sostiene una pareja no son los grandes discursos, sino cómo os tratáis un martes cualquiera cuando nadie mira.',
          'Sacas lo mejor el uno del otro con una calma que da gusto ver.',
        ],
        humorous: [
          'Mi único consejo no solicitado como {relationship}: no dejéis nunca de reíros de los malentendidos pequeños y llevad siempre algo de comer en el coche.',
          'Ver lo bien que manejáis vuestras manías mutuas nos deja al resto el listón altísimo.',
        ],
        sarcastic: [
          'Nadie salió corriendo durante los preparativos de la boda, lo cual ya cuenta como prueba irrefutable de amor.',
          'Os deseo calendarios tranquilos y paciencia infinita con los pedidos de café.',
        ],
        serene: [
          'Seguid protegiendo mañanas tranquilas, charla honesta y paciencia en los meses intensos.',
          'El cariño firme crece en gestos pequeños repetidos sin prisa.',
        ],
        conversational: [
          'Se nota a distancia que además de quereros os caéis genial, y esa resulta ser la mejor base.',
          'Por seguir cuidando esa complicidad fresca durante muchos años.',
        ],
      },
      funeral: {
        emotional: [
          'El duelo duele porque el cariño fue hondo; contar sus historias es la forma más justa de mantener viva su luz.',
          'Que en los días más silenciosos su recuerdo os abrace con calma.',
        ],
        humorous: [
          'Nos enseñó que la ternura y el buen humor caben en la misma frase.',
          'El mejor homenaje será no dejar que las preocupaciones menores nos roben la alegría que sabía ver.',
        ],
        sarcastic: [
          'No soportaba la adulación vacía, por eso recordarle tal como era—con su humor afilado y su enorme corazón—es lo más honesto.',
          'Seguro que desde algún sitio está evaluando nuestra puntualidad y deseando que el café esté bueno.',
        ],
        serene: [
          'Llevemos con nosotros su paciencia, su equilibrio y su forma pausada de escuchar.',
          'Lo dado con amor nunca desaparece del todo: se queda en cómo nos tratamos.',
        ],
        conversational: [
          'Sigamos compartiendo sus historias cotidianas, sus recetas y sus consejos, porque ahí sigue presente.',
          'Cuidémonos unos a otros en los próximos días, exactamente como habría querido {recipient}.',
        ],
      },
      meal: {
        emotional: [
          'La buena comida alimenta el cuerpo, pero sentirse escuchado en la mesa serena el ánimo.',
          'Ojalá esta noche nos regale una hora tranquila para respirar a gusto.',
        ],
        humorous: [
          'Si alguien se queda con hambre hoy, echadle la culpa a mi discurso y no a la cocina.',
          'Queda oficialmente permitido ignorar el correo hasta mañana por la mañana.',
        ],
        sarcastic: [
          'Móviles boca abajo, consejos no pedidos opcionales y repetir plato muy recomendable.',
          'Comamos caliente antes de que alguien saque un tema polémico.',
        ],
        serene: [
          'Que la conversación fluya despacio y cada silla se sienta como en casa.',
          'Disfrutemos del lujo sencillo de no tener que ir a ningún otro sitio.',
        ],
        conversational: [
          'Servíos sin prisa, pasad las fuentes dos veces y disfrutad del rato.',
          'Noches así demuestran lo poco que hace falta para sentirse acompañado.',
        ],
      },
      conversation: {
        emotional: [
          'No busco una respuesta perfecta hoy, sino un espacio justo donde ambos nos sintamos escuchados.',
          'Hablar claro a tiempo cuida mucho mejor la relación que callar hasta desgastarse.',
        ],
        humorous: [
          'Tómalo como revisión de mantenimiento a tiempo, no como alarma de emergencia.',
          'En cuanto aclaremos esto, volvemos a discutir cosas normales como qué cenar.',
        ],
        sarcastic: [
          'Decirlo claro hoy nos ahorra fácilmente seis semanas de suspiros pasivo-agresivos.',
          'Presento oficialmente mi dimisión de adivinar qué queríamos decir ambos.',
        ],
        serene: [
          'Si alguno necesita unos segundos para pensar antes de responder, ese silencio es bienvenido.',
          'Escuchar con calma me importa tanto como explicarme con claridad.',
        ],
        conversational: [
          'Lo más útil para mí es acordar un cambio práctico que podamos cumplir esta misma semana.',
          'Cuéntame con franqueza cómo lo ves tú para encontrarnos en un punto justo.',
        ],
      },
      milestone: {
        emotional: [
          'Los años suman cifras, pero la talla real se mide en quienes vienen a celebrar contigo.',
          'Te has ganado cada palabra de cariño de esta sala a base de constancia y nobleza.',
        ],
        humorous: [
          'A estas alturas, la madurez consiste básicamente en saber qué planes rechazar antes de las nueve.',
          'Venga lo que venga, conserva esa curiosidad—y quizá planes B ligeramente mejores.',
        ],
        sarcastic: [
          'Conste en acta que has sobrevivido a varias modas cuestionables manteniendo intacta la compostura.',
          'Que tu próxima década traiga menos giros dramáticos y muchas más horas de sueño.',
        ],
        serene: [
          'Entra en esta nueva etapa sin prisa, confiando en todo lo que ya has aprendido.',
          'Que los próximos años traigan calma profunda, proyectos con sentido y mañanas tranquilas.',
        ],
        conversational: [
          'Brindemos por mantener lo mejor de quien eres dejando sitio para buenas sorpresas.',
          'Aquí estamos todos apoyando lo que venga ahora.',
        ],
      },
      farewell: {
        emotional: [
          'Los buenos equipos dejan huella duradera en cómo piensas, escuchas y cuidas tu oficio.',
          'Gracias por cada explicación paciente, cada revisión honesta y cada logro compartido.',
        ],
        humorous: [
          'Prometo escribir solo cuando eche mucho de menos nuestras bromas—o olvide una contraseña.',
          'Mantened el listón alto, la despensa llena y las ganas de reír cuando toque.',
        ],
        sarcastic: [
          'Intentad no echar demasiado de menos mis comentarios en las reuniones largas.',
          'Acordaos de mí con cariño la próxima vez que alguien convoque un viernes por la tarde.',
        ],
        serene: [
          'Os deseo a todos crecimiento sereno, proyectos gratificantes y buen equilibrio.',
          'Gracias por hacer de esta etapa un recuerdo que guardo con auténtico respeto.',
        ],
        conversational: [
          'No perdamos el contacto: mi teléfono sigue abierto y seguiré celebrando lo que lancéis.',
          'Ha sido un placer enorme compartir el trabajo y las risas con {recipient}.',
        ],
      },
    },
    closings: {
      wedding: {
        emotional: ['Levantad vuestras copas conmigo: por {recipient}, por una vida llena de cariño y por todo lo bueno que os espera. ¡Salud!'],
        humorous: ['Copas arriba por {recipient}: que vuestro amor dure siempre más que la pila de ropa por doblar. ¡Salud!'],
        sarcastic: ['Brindemos por {recipient}: la prueba de que el buen humor y la cabezonería todo lo pueden. ¡Salud!'],
        serene: ['Con todo el afecto, brindemos por {recipient}: que en vuestra casa nunca falten la paz ni la risa.'],
        conversational: ['¡Brindad conmigo por {recipient} y por unos años felices y sencillos juntos!'],
      },
      funeral: {
        emotional: ['Descansa en paz, {recipient}. Te queremos profundamente y vivirás en cada persona a la que ayudaste.'],
        humorous: ['Por {recipient}: gracias por las historias, el ingenio y cada sonrisa que seguiremos contando.'],
        sarcastic: ['Buen viaje, {recipient}: prometemos hablar claro y contar tus mejores anécdotas como merecen.'],
        serene: ['Que descanses en paz, {recipient}, y que tu serenidad nos acompañe siempre.'],
        conversational: ['Gracias por todo, {recipient}. Llevaremos tus historias con nosotros siempre.'],
      },
      meal: {
        emotional: ['Por la buena mesa, el calor de hogar y {recipient}. ¡Salud y feliz velada!'],
        humorous: ['Copas arriba por {recipient}, y ahora a comer antes de que se enfríe. ¡Salud!'],
        sarcastic: ['Brindemos por {recipient} por haber aparecido hoy: ¡buen provecho!'],
        serene: ['Por una noche serena, buena comida y el regalo de compartir mesa con {recipient}.'],
        conversational: ['¡Salud por {recipient} y por una gran noche juntos—a disfrutar!'],
      },
      conversation: {
        emotional: ['Gracias por escucharme, {recipient}. ¿Qué paso siguiente te parecería justo desde tu lado?'],
        humorous: ['Gracias por aguantar la parte sincera, {recipient}; ¿cómo lo enfocamos ahora?'],
        sarcastic: ['Cartas encima de la mesa, {recipient}: tu turno, con calma y sin indirectas.'],
        serene: ['Tómate el momento que necesites, {recipient}; me importa mucho saber cómo lo ves.'],
        conversational: ['Gracias por escuchar, {recipient}. ¿Qué solución ves cómoda para ambos?'],
      },
      milestone: {
        emotional: ['Copas arriba por {recipient}: por todo lo construido y los años luminosos que vienen. ¡Salud!'],
        humorous: ['¡Feliz etapa nueva, {recipient}! No cambies nunca, salvo quizá la hora de dormir. ¡Salud!'],
        sarcastic: ['Por {recipient}: igual de brillante, igual de escéptica y siempre digna de brindis. ¡Salud!'],
        serene: ['Por {recipient}: que cada año te traiga salud, alegría tranquila y plenitud.'],
        conversational: ['¡Todos arriba por {recipient}—qué alegría celebrarte esta noche!'],
      },
      farewell: {
        emotional: ['Gracias de corazón, {recipient}. Os deseo lo mejor hasta que volvamos a coincidir.'],
        humorous: ['¡Salud por {recipient}! Seguid rompiéndola y guardadme sitio en la próxima celebración.'],
        sarcastic: ['Cierro sesión oficialmente: gracias, {recipient}, y mucha suerte descifrando mis hojas de cálculo.'],
        serene: ['Con gratitud sincera hacia {recipient}, os deseo calma y éxito continuo.'],
        conversational: ['Gracias otra vez por todo, {recipient}—seguimos en contacto y cuidaos mucho.'],
      },
    },
  },
};
