// Comprehensive English Vocabulary Database
const VOCABULARY_DATABASE = {
    words: [
        {
            id: 1,
            word: "Ephemeral",
            pronunciation: "/ɪˈfem.ər.əl/",
            meanings: [
                { pos: "adjective", definition: "Lasting for a very short time; transitory" }
            ],
            verbForms: null,
            etymology: "From Greek 'ephemeros' meaning 'lasting only a day', from 'epi' (on) + 'hemera' (day)",
            examples: [
                "The ephemeral beauty of cherry blossoms draws millions of visitors each spring.",
                "Fame can be ephemeral in the age of social media.",
                "The artist captured the ephemeral moment of sunrise over the mountains."
            ],
            synonyms: ["fleeting", "transient", "momentary", "brief", "short-lived"],
            antonyms: ["permanent", "enduring", "eternal", "lasting", "perpetual"]
        },
        {
            id: 2,
            word: "Serendipity",
            pronunciation: "/ˌser.ənˈdɪp.ɪ.ti/",
            meanings: [
                { pos: "noun", definition: "The occurrence of events by chance in a happy or beneficial way" }
            ],
            verbForms: null,
            etymology: "Coined by Horace Walpole in 1754, from the Persian fairy tale 'The Three Princes of Serendip'",
            examples: [
                "Meeting my best friend was pure serendipity—we sat next to each other on a delayed flight.",
                "The discovery of penicillin was a case of scientific serendipity.",
                "By serendipity, she found a rare first edition at a garage sale."
            ],
            synonyms: ["chance", "luck", "fortune", "providence", "happenstance"],
            antonyms: ["misfortune", "design", "plan", "intention"]
        },
        {
            id: 3,
            word: "Ubiquitous",
            pronunciation: "/juːˈbɪk.wɪ.təs/",
            meanings: [
                { pos: "adjective", definition: "Present, appearing, or found everywhere" }
            ],
            verbForms: null,
            etymology: "From Latin 'ubique' meaning 'everywhere', from 'ubi' (where) + 'que' (and)",
            examples: [
                "Smartphones have become ubiquitous in modern society.",
                "The company's logo is ubiquitous in major cities worldwide.",
                "Coffee shops are ubiquitous in urban neighborhoods."
            ],
            synonyms: ["omnipresent", "pervasive", "universal", "everywhere", "widespread"],
            antonyms: ["rare", "scarce", "uncommon", "limited"]
        },
        {
            id: 4,
            word: "Eloquent",
            pronunciation: "/ˈel.ə.kwənt/",
            meanings: [
                { pos: "adjective", definition: "Fluent or persuasive in speaking or writing" },
                { pos: "adjective", definition: "Clearly expressing or indicating something" }
            ],
            verbForms: null,
            etymology: "From Latin 'eloquens', present participle of 'eloqui' meaning 'to speak out'",
            examples: [
                "The politician delivered an eloquent speech that moved the audience to tears.",
                "Her eloquent essay won first place in the competition.",
                "His silence was more eloquent than any words could be."
            ],
            synonyms: ["articulate", "fluent", "expressive", "persuasive", "silver-tongued"],
            antonyms: ["inarticulate", "tongue-tied", "halting", "ineloquent"]
        },
        {
            id: 5,
            word: "Resilient",
            pronunciation: "/rɪˈzɪl.i.ənt/",
            meanings: [
                { pos: "adjective", definition: "Able to withstand or recover quickly from difficult conditions" },
                { pos: "adjective", definition: "Able to recoil or spring back into shape after bending or stretching" }
            ],
            verbForms: null,
            etymology: "From Latin 'resilire' meaning 'to leap back', from 're-' (back) + 'salire' (to jump)",
            examples: [
                "Children are remarkably resilient and can adapt to new situations quickly.",
                "The resilient economy bounced back faster than economists predicted.",
                "This resilient material can withstand extreme temperatures."
            ],
            synonyms: ["tough", "hardy", "adaptable", "flexible", "strong"],
            antonyms: ["fragile", "weak", "vulnerable", "brittle", "delicate"]
        },
        {
            id: 6,
            word: "Ameliorate",
            pronunciation: "/əˈmiː.li.ə.reɪt/",
            meanings: [
                { pos: "verb", definition: "To make something bad or unsatisfactory better" }
            ],
            verbForms: {
                present: "ameliorate/ameliorates",
                past: "ameliorated",
                pastParticiple: "ameliorated",
                gerund: "ameliorating"
            },
            etymology: "From Latin 'ameliorare', from 'ad-' (to) + 'melior' (better)",
            examples: [
                "The new policies aim to ameliorate living conditions in rural areas.",
                "Steps were taken to ameliorate the effects of the economic downturn.",
                "Nothing could ameliorate her sense of loss after the accident."
            ],
            synonyms: ["improve", "enhance", "better", "upgrade", "reform"],
            antonyms: ["worsen", "aggravate", "deteriorate", "exacerbate"]
        },
        {
            id: 7,
            word: "Surreptitious",
            pronunciation: "/ˌsʌr.əpˈtɪʃ.əs/",
            meanings: [
                { pos: "adjective", definition: "Kept secret, especially because it would not be approved of" }
            ],
            verbForms: null,
            etymology: "From Latin 'surrepticius', from 'surripere' meaning 'to snatch secretly'",
            examples: [
                "He cast a surreptitious glance at her diary when she left the room.",
                "The spy made surreptitious copies of the classified documents.",
                "They exchanged surreptitious smiles across the crowded room."
            ],
            synonyms: ["secret", "stealthy", "covert", "furtive", "clandestine"],
            antonyms: ["open", "overt", "public", "blatant", "obvious"]
        },
        {
            id: 8,
            word: "Cogitate",
            pronunciation: "/ˈkɒdʒ.ɪ.teɪt/",
            meanings: [
                { pos: "verb", definition: "To think deeply about something; to meditate or reflect" }
            ],
            verbForms: {
                present: "cogitate/cogitates",
                past: "cogitated",
                pastParticiple: "cogitated",
                gerund: "cogitating"
            },
            etymology: "From Latin 'cogitare' meaning 'to think', from 'co-' (together) + 'agitare' (to turn over)",
            examples: [
                "He spent the weekend cogitating on the meaning of life.",
                "The philosopher cogitated deeply before answering the question.",
                "Let me cogitate on your proposal and get back to you tomorrow."
            ],
            synonyms: ["ponder", "contemplate", "meditate", "muse", "deliberate"],
            antonyms: ["ignore", "disregard", "neglect"]
        },
        {
            id: 9,
            word: "Ineffable",
            pronunciation: "/ɪnˈef.ə.bəl/",
            meanings: [
                { pos: "adjective", definition: "Too great or extreme to be expressed or described in words" },
                { pos: "adjective", definition: "Not to be uttered; taboo" }
            ],
            verbForms: null,
            etymology: "From Latin 'ineffabilis', from 'in-' (not) + 'effabilis' (utterable)",
            examples: [
                "The ineffable beauty of the sunset left us speechless.",
                "She felt an ineffable sense of peace in the ancient temple.",
                "Some experiences are simply ineffable—you have to be there."
            ],
            synonyms: ["indescribable", "inexpressible", "unspeakable", "unutterable", "beyond words"],
            antonyms: ["describable", "expressible", "utterable"]
        },
        {
            id: 10,
            word: "Obfuscate",
            pronunciation: "/ˈɒb.fʌs.keɪt/",
            meanings: [
                { pos: "verb", definition: "To make obscure, unclear, or unintelligible" },
                { pos: "verb", definition: "To confuse or bewilder someone" }
            ],
            verbForms: {
                present: "obfuscate/obfuscates",
                past: "obfuscated",
                pastParticiple: "obfuscated",
                gerund: "obfuscating"
            },
            etymology: "From Latin 'obfuscare', from 'ob-' (over) + 'fuscare' (to darken)",
            examples: [
                "Politicians often obfuscate the facts to avoid difficult questions.",
                "The technical jargon only served to obfuscate the simple truth.",
                "Don't try to obfuscate the issue with irrelevant details."
            ],
            synonyms: ["confuse", "obscure", "muddle", "blur", "complicate"],
            antonyms: ["clarify", "illuminate", "explain", "elucidate"]
        },
        {
            id: 11,
            word: "Perspicacious",
            pronunciation: "/ˌpɜː.spɪˈkeɪ.ʃəs/",
            meanings: [
                { pos: "adjective", definition: "Having a ready insight into and understanding of things; shrewd" }
            ],
            verbForms: null,
            etymology: "From Latin 'perspicax' meaning 'sharp-sighted', from 'perspicere' (to look through)",
            examples: [
                "The perspicacious detective noticed a clue everyone else had missed.",
                "Her perspicacious analysis of the market trends proved invaluable.",
                "A perspicacious reader will catch the subtle irony in the story."
            ],
            synonyms: ["astute", "shrewd", "perceptive", "insightful", "discerning"],
            antonyms: ["obtuse", "dull", "unperceptive", "dim-witted"]
        },
        {
            id: 12,
            word: "Vicissitude",
            pronunciation: "/vɪˈsɪs.ɪ.tjuːd/",
            meanings: [
                { pos: "noun", definition: "A change of circumstances or fortune, typically one that is unwelcome" }
            ],
            verbForms: null,
            etymology: "From Latin 'vicissitudo', from 'vicis' meaning 'turn, change'",
            examples: [
                "The vicissitudes of life taught her to appreciate every moment.",
                "The company weathered many vicissitudes before achieving success.",
                "His career was marked by numerous vicissitudes of fortune."
            ],
            synonyms: ["change", "fluctuation", "shift", "variation", "uncertainty"],
            antonyms: ["stability", "constancy", "steadiness", "permanence"]
        },
        {
            id: 13,
            word: "Pernicious",
            pronunciation: "/pəˈnɪʃ.əs/",
            meanings: [
                { pos: "adjective", definition: "Having a harmful effect, especially in a gradual or subtle way" }
            ],
            verbForms: null,
            etymology: "From Latin 'perniciosus', from 'pernicies' meaning 'destruction'",
            examples: [
                "The pernicious influence of fake news undermines democratic institutions.",
                "Smoking has a pernicious effect on long-term health.",
                "The pernicious rumours damaged her reputation irreparably."
            ],
            synonyms: ["harmful", "destructive", "damaging", "detrimental", "injurious"],
            antonyms: ["beneficial", "harmless", "benign", "helpful"]
        },
        {
            id: 14,
            word: "Laconic",
            pronunciation: "/ləˈkɒn.ɪk/",
            meanings: [
                { pos: "adjective", definition: "Using very few words; brief and to the point" }
            ],
            verbForms: null,
            etymology: "From Greek 'Lakonikos' meaning 'Spartan', as Spartans were known for their terse speech",
            examples: [
                "His laconic reply—'Fine'—told me nothing about his actual feelings.",
                "The laconic message simply read: 'Come now.'",
                "She was laconic by nature, preferring actions to words."
            ],
            synonyms: ["terse", "concise", "brief", "succinct", "pithy"],
            antonyms: ["verbose", "wordy", "long-winded", "loquacious"]
        },
        {
            id: 15,
            word: "Magnanimous",
            pronunciation: "/mæɡˈnæn.ɪ.məs/",
            meanings: [
                { pos: "adjective", definition: "Generous or forgiving, especially towards a rival or less powerful person" }
            ],
            verbForms: null,
            etymology: "From Latin 'magnanimus', from 'magnus' (great) + 'animus' (soul, spirit)",
            examples: [
                "The magnanimous winner congratulated his opponent graciously.",
                "She was magnanimous in victory, refusing to gloat.",
                "His magnanimous gesture of forgiveness moved everyone present."
            ],
            synonyms: ["generous", "noble", "benevolent", "gracious", "charitable"],
            antonyms: ["petty", "mean-spirited", "vindictive", "grudging"]
        },
        {
            id: 16,
            word: "Esoteric",
            pronunciation: "/ˌes.əˈter.ɪk/",
            meanings: [
                { pos: "adjective", definition: "Intended for or likely to be understood by only a small number of people with specialized knowledge" }
            ],
            verbForms: null,
            etymology: "From Greek 'esoterikos' meaning 'belonging to an inner circle'",
            examples: [
                "The professor's lecture on quantum physics was too esoteric for most students.",
                "She developed an interest in esoteric religious traditions.",
                "The esoteric terminology made the manual nearly incomprehensible."
            ],
            synonyms: ["obscure", "arcane", "abstruse", "recondite", "cryptic"],
            antonyms: ["common", "familiar", "accessible", "exoteric"]
        },
        {
            id: 17,
            word: "Sycophant",
            pronunciation: "/ˈsɪk.ə.fænt/",
            meanings: [
                { pos: "noun", definition: "A person who acts obsequiously towards someone important to gain advantage" }
            ],
            verbForms: null,
            etymology: "From Greek 'sykophantes' meaning 'informer', literally 'one who shows the fig'",
            examples: [
                "The CEO was surrounded by sycophants who never challenged his ideas.",
                "She despised sycophants and valued honest feedback.",
                "The sycophant's excessive flattery was obvious to everyone."
            ],
            synonyms: ["flatterer", "toady", "yes-man", "bootlicker", "lackey"],
            antonyms: ["critic", "detractor", "opponent"]
        },
        {
            id: 18,
            word: "Quixotic",
            pronunciation: "/kwɪkˈsɒt.ɪk/",
            meanings: [
                { pos: "adjective", definition: "Extremely idealistic; unrealistic and impractical" }
            ],
            verbForms: null,
            etymology: "From Don Quixote, the idealistic hero of Cervantes' novel",
            examples: [
                "His quixotic quest to eliminate all world poverty was admirable but unrealistic.",
                "The startup had a quixotic vision of revolutionizing the entire industry.",
                "Critics dismissed her quixotic campaign as a waste of resources."
            ],
            synonyms: ["idealistic", "romantic", "visionary", "impractical", "unrealistic"],
            antonyms: ["practical", "realistic", "pragmatic", "sensible"]
        },
        {
            id: 19,
            word: "Fastidious",
            pronunciation: "/fæsˈtɪd.i.əs/",
            meanings: [
                { pos: "adjective", definition: "Very attentive to and concerned about accuracy and detail" },
                { pos: "adjective", definition: "Very concerned about matters of cleanliness" }
            ],
            verbForms: null,
            etymology: "From Latin 'fastidiosus' meaning 'disdainful', from 'fastidium' (loathing)",
            examples: [
                "The fastidious editor caught every typo in the manuscript.",
                "He was fastidious about his appearance, never leaving home without ironing.",
                "Her fastidious attention to detail made her an excellent surgeon."
            ],
            synonyms: ["meticulous", "particular", "fussy", "finicky", "scrupulous"],
            antonyms: ["careless", "sloppy", "negligent", "lax"]
        },
        {
            id: 20,
            word: "Aplomb",
            pronunciation: "/əˈplɒm/",
            meanings: [
                { pos: "noun", definition: "Self-confidence or assurance, especially when in a demanding situation" }
            ],
            verbForms: null,
            etymology: "From French 'aplomb', literally 'according to the plumb line', meaning perfectly upright",
            examples: [
                "She handled the crisis with remarkable aplomb.",
                "Despite his young age, he spoke to the executives with aplomb.",
                "The diplomat maintained his aplomb throughout the tense negotiations."
            ],
            synonyms: ["poise", "composure", "self-assurance", "confidence", "equanimity"],
            antonyms: ["awkwardness", "nervousness", "discomposure", "gaucheness"]
        },
        {
            id: 21,
            word: "Exacerbate",
            pronunciation: "/ɪɡˈzæs.ə.beɪt/",
            meanings: [
                { pos: "verb", definition: "To make a problem, bad situation, or negative feeling worse" }
            ],
            verbForms: {
                present: "exacerbate/exacerbates",
                past: "exacerbated",
                pastParticiple: "exacerbated",
                gerund: "exacerbating"
            },
            etymology: "From Latin 'exacerbare', from 'ex-' (thoroughly) + 'acerbus' (harsh, bitter)",
            examples: [
                "His comments only exacerbated the already tense situation.",
                "The drought exacerbated the food shortage in the region.",
                "Stress can exacerbate existing health conditions."
            ],
            synonyms: ["worsen", "aggravate", "intensify", "compound", "inflame"],
            antonyms: ["alleviate", "ease", "relieve", "mitigate"]
        },
        {
            id: 22,
            word: "Gregarious",
            pronunciation: "/ɡrɪˈɡeə.ri.əs/",
            meanings: [
                { pos: "adjective", definition: "Fond of company; sociable" },
                { pos: "adjective", definition: "(Of animals) living in flocks or loosely organized communities" }
            ],
            verbForms: null,
            etymology: "From Latin 'gregarius', from 'grex' meaning 'flock, herd'",
            examples: [
                "His gregarious personality made him the life of every party.",
                "Unlike her shy brother, Maria was naturally gregarious.",
                "Elephants are gregarious animals that live in complex social groups."
            ],
            synonyms: ["sociable", "outgoing", "convivial", "companionable", "extroverted"],
            antonyms: ["introverted", "antisocial", "reclusive", "solitary"]
        },
        {
            id: 23,
            word: "Taciturn",
            pronunciation: "/ˈtæs.ɪ.tɜːn/",
            meanings: [
                { pos: "adjective", definition: "Reserved or uncommunicative in speech; saying little" }
            ],
            verbForms: null,
            etymology: "From Latin 'taciturnus', from 'tacere' meaning 'to be silent'",
            examples: [
                "The taciturn man sat in the corner, observing but never speaking.",
                "She became taciturn after the tragedy, withdrawing from social life.",
                "Despite his taciturn demeanour, he was a kind and thoughtful friend."
            ],
            synonyms: ["reserved", "reticent", "silent", "uncommunicative", "quiet"],
            antonyms: ["talkative", "loquacious", "garrulous", "chatty"]
        },
        {
            id: 24,
            word: "Insouciant",
            pronunciation: "/ɪnˈsuː.si.ənt/",
            meanings: [
                { pos: "adjective", definition: "Showing a casual lack of concern; carefree" }
            ],
            verbForms: null,
            etymology: "From French 'insouciant', from 'in-' (not) + 'soucier' (to worry)",
            examples: [
                "He walked with an insouciant swagger that suggested nothing bothered him.",
                "Her insouciant attitude towards exams frustrated her parents.",
                "The cat gave an insouciant yawn and went back to sleep."
            ],
            synonyms: ["carefree", "nonchalant", "unconcerned", "casual", "breezy"],
            antonyms: ["anxious", "worried", "concerned", "troubled"]
        },
        {
            id: 25,
            word: "Capricious",
            pronunciation: "/kəˈprɪʃ.əs/",
            meanings: [
                { pos: "adjective", definition: "Given to sudden and unaccountable changes of mood or behaviour" }
            ],
            verbForms: null,
            etymology: "From Italian 'capriccio' meaning 'sudden startle', possibly from 'capro' (goat)",
            examples: [
                "The capricious weather made it difficult to plan outdoor events.",
                "Her capricious boss changed his mind about the project daily.",
                "Spring is known for its capricious shifts between warm and cold."
            ],
            synonyms: ["fickle", "changeable", "unpredictable", "volatile", "mercurial"],
            antonyms: ["stable", "constant", "steady", "predictable"]
        },
        {
            id: 26,
            word: "Pragmatic",
            pronunciation: "/præɡˈmæt.ɪk/",
            meanings: [
                { pos: "adjective", definition: "Dealing with things sensibly and realistically; practical rather than idealistic" }
            ],
            verbForms: null,
            etymology: "From Greek 'pragmatikos' meaning 'relating to fact', from 'pragma' (deed, act)",
            examples: [
                "We need a pragmatic approach to solving this budget crisis.",
                "She was too pragmatic to believe in fairy-tale romances.",
                "The pragmatic decision was to cut losses and move on."
            ],
            synonyms: ["practical", "realistic", "sensible", "matter-of-fact", "hardheaded"],
            antonyms: ["idealistic", "impractical", "unrealistic", "theoretical"]
        },
        {
            id: 27,
            word: "Platitude",
            pronunciation: "/ˈplæt.ɪ.tjuːd/",
            meanings: [
                { pos: "noun", definition: "A remark or statement that has been used too often to be interesting or thoughtful" }
            ],
            verbForms: null,
            etymology: "From French 'platitude', from 'plat' meaning 'flat, dull'",
            examples: [
                "The politician's speech was full of platitudes about family values.",
                "'Time heals all wounds' is a platitude that offers little real comfort.",
                "He avoided platitudes and spoke from genuine personal experience."
            ],
            synonyms: ["cliché", "truism", "banality", "bromide", "commonplace"],
            antonyms: ["originality", "profundity", "insight"]
        },
        {
            id: 28,
            word: "Enigmatic",
            pronunciation: "/ˌen.ɪɡˈmæt.ɪk/",
            meanings: [
                { pos: "adjective", definition: "Difficult to interpret or understand; mysterious" }
            ],
            verbForms: null,
            etymology: "From Greek 'ainigma' meaning 'riddle', from 'ainissesthai' (to speak in riddles)",
            examples: [
                "The Mona Lisa's enigmatic smile has fascinated viewers for centuries.",
                "He was an enigmatic figure whose past remained a mystery.",
                "Her enigmatic reply left us wondering what she really meant."
            ],
            synonyms: ["mysterious", "puzzling", "cryptic", "inscrutable", "obscure"],
            antonyms: ["straightforward", "clear", "obvious", "transparent"]
        },
        {
            id: 29,
            word: "Recalcitrant",
            pronunciation: "/rɪˈkæl.sɪ.trənt/",
            meanings: [
                { pos: "adjective", definition: "Having an obstinately uncooperative attitude towards authority or discipline" }
            ],
            verbForms: null,
            etymology: "From Latin 'recalcitrare' meaning 'to kick back', from 're-' (back) + 'calcitrare' (to kick)",
            examples: [
                "The recalcitrant student refused to follow the classroom rules.",
                "Recalcitrant members of the committee blocked every reform proposal.",
                "The horse became recalcitrant and refused to cross the bridge."
            ],
            synonyms: ["uncooperative", "defiant", "rebellious", "obstinate", "stubborn"],
            antonyms: ["compliant", "docile", "obedient", "amenable"]
        },
        {
            id: 30,
            word: "Panacea",
            pronunciation: "/ˌpæn.əˈsiː.ə/",
            meanings: [
                { pos: "noun", definition: "A solution or remedy for all difficulties or diseases" }
            ],
            verbForms: null,
            etymology: "From Greek 'panakeia', from 'pan' (all) + 'akos' (remedy)",
            examples: [
                "Technology is often mistakenly viewed as a panacea for all educational problems.",
                "There is no panacea for the complex issue of climate change.",
                "Some believe exercise is a panacea for both physical and mental health."
            ],
            synonyms: ["cure-all", "universal remedy", "elixir", "magic bullet"],
            antonyms: ["poison", "disease", "problem"]
        },
        {
            id: 31,
            word: "Ostentatious",
            pronunciation: "/ˌɒs.tenˈteɪ.ʃəs/",
            meanings: [
                { pos: "adjective", definition: "Characterized by vulgar or pretentious display; designed to impress" }
            ],
            verbForms: null,
            etymology: "From Latin 'ostentare' meaning 'to display', frequentative of 'ostendere' (to show)",
            examples: [
                "The ostentatious mansion featured gold-plated everything.",
                "His ostentatious display of wealth made guests uncomfortable.",
                "She avoided ostentatious jewellery, preferring simple elegance."
            ],
            synonyms: ["showy", "flashy", "pretentious", "gaudy", "flamboyant"],
            antonyms: ["modest", "understated", "humble", "unassuming"]
        },
        {
            id: 32,
            word: "Meticulous",
            pronunciation: "/məˈtɪk.jə.ləs/",
            meanings: [
                { pos: "adjective", definition: "Showing great attention to detail; very careful and precise" }
            ],
            verbForms: null,
            etymology: "From Latin 'meticulosus' meaning 'fearful', from 'metus' (fear)",
            examples: [
                "The meticulous craftsman spent hours perfecting every detail.",
                "Her meticulous research uncovered previously unknown facts.",
                "The crime scene investigation required meticulous attention to evidence."
            ],
            synonyms: ["thorough", "careful", "precise", "painstaking", "scrupulous"],
            antonyms: ["careless", "sloppy", "haphazard", "negligent"]
        },
        {
            id: 33,
            word: "Ebullient",
            pronunciation: "/ɪˈbʌl.i.ənt/",
            meanings: [
                { pos: "adjective", definition: "Cheerful and full of energy; enthusiastic" }
            ],
            verbForms: null,
            etymology: "From Latin 'ebullire' meaning 'to boil up', from 'e-' (out) + 'bullire' (to boil)",
            examples: [
                "The ebullient children couldn't contain their excitement on Christmas morning.",
                "Her ebullient personality lit up every room she entered.",
                "Despite the setback, the team remained ebullient about their chances."
            ],
            synonyms: ["exuberant", "enthusiastic", "buoyant", "vivacious", "effervescent"],
            antonyms: ["depressed", "melancholic", "subdued", "gloomy"]
        },
        {
            id: 34,
            word: "Complacent",
            pronunciation: "/kəmˈpleɪ.sənt/",
            meanings: [
                { pos: "adjective", definition: "Showing smug or uncritical satisfaction with oneself or one's achievements" }
            ],
            verbForms: null,
            etymology: "From Latin 'complacere' meaning 'to please greatly', from 'com-' (with) + 'placere' (to please)",
            examples: [
                "Success made the company complacent, and they failed to innovate.",
                "We cannot become complacent about cyber security threats.",
                "A complacent attitude towards safety led to preventable accidents."
            ],
            synonyms: ["self-satisfied", "smug", "unconcerned", "content", "self-congratulatory"],
            antonyms: ["dissatisfied", "ambitious", "vigilant", "concerned"]
        },
        {
            id: 35,
            word: "Venerate",
            pronunciation: "/ˈven.ə.reɪt/",
            meanings: [
                { pos: "verb", definition: "To regard with great respect; to revere" }
            ],
            verbForms: {
                present: "venerate/venerates",
                past: "venerated",
                pastParticiple: "venerated",
                gerund: "venerating"
            },
            etymology: "From Latin 'venerari' meaning 'to worship, revere'",
            examples: [
                "The ancient Greeks venerated their gods through elaborate rituals.",
                "She is venerated as a pioneer in the field of medicine.",
                "Many cultures venerate their ancestors and elders."
            ],
            synonyms: ["revere", "worship", "honour", "adore", "esteem"],
            antonyms: ["despise", "scorn", "disrespect", "disdain"]
        },
        {
            id: 36,
            word: "Discern",
            pronunciation: "/dɪˈsɜːn/",
            meanings: [
                { pos: "verb", definition: "To perceive or recognize something" },
                { pos: "verb", definition: "To distinguish with difficulty by sight or with the other senses" }
            ],
            verbForms: {
                present: "discern/discerns",
                past: "discerned",
                pastParticiple: "discerned",
                gerund: "discerning"
            },
            etymology: "From Latin 'discernere' meaning 'to separate, distinguish', from 'dis-' (apart) + 'cernere' (to sift)",
            examples: [
                "It was difficult to discern the truth among conflicting reports.",
                "She could discern a faint outline in the darkness.",
                "A trained eye can discern subtle differences in wine quality."
            ],
            synonyms: ["perceive", "detect", "distinguish", "recognize", "notice"],
            antonyms: ["overlook", "miss", "confuse", "ignore"]
        },
        {
            id: 37,
            word: "Candid",
            pronunciation: "/ˈkæn.dɪd/",
            meanings: [
                { pos: "adjective", definition: "Truthful and straightforward; frank" },
                { pos: "adjective", definition: "(Of a photograph) taken informally, without the subject's knowledge" }
            ],
            verbForms: null,
            etymology: "From Latin 'candidus' meaning 'white, pure, sincere'",
            examples: [
                "I appreciate your candid assessment of my work.",
                "In a candid interview, she revealed her struggles with fame.",
                "The candid photographs captured genuine moments of joy."
            ],
            synonyms: ["frank", "honest", "direct", "forthright", "straightforward"],
            antonyms: ["dishonest", "evasive", "deceitful", "secretive"]
        },
        {
            id: 38,
            word: "Arduous",
            pronunciation: "/ˈɑː.dʒu.əs/",
            meanings: [
                { pos: "adjective", definition: "Involving or requiring strenuous effort; difficult and tiring" }
            ],
            verbForms: null,
            etymology: "From Latin 'arduus' meaning 'steep, difficult'",
            examples: [
                "The arduous climb to the summit took three days.",
                "Learning a new language is an arduous but rewarding task.",
                "The arduous negotiations finally resulted in a peace treaty."
            ],
            synonyms: ["difficult", "hard", "demanding", "strenuous", "laborious"],
            antonyms: ["easy", "effortless", "simple", "undemanding"]
        },
        {
            id: 39,
            word: "Alleviate",
            pronunciation: "/əˈliː.vi.eɪt/",
            meanings: [
                { pos: "verb", definition: "To make suffering, deficiency, or a problem less severe" }
            ],
            verbForms: {
                present: "alleviate/alleviates",
                past: "alleviated",
                pastParticiple: "alleviated",
                gerund: "alleviating"
            },
            etymology: "From Latin 'alleviare', from 'ad-' (to) + 'levis' (light)",
            examples: [
                "The medication helped alleviate her chronic pain.",
                "Governments are working to alleviate poverty in rural areas.",
                "A warm bath can alleviate muscle tension."
            ],
            synonyms: ["relieve", "ease", "reduce", "lessen", "mitigate"],
            antonyms: ["aggravate", "worsen", "intensify", "exacerbate"]
        },
        {
            id: 40,
            word: "Tenuous",
            pronunciation: "/ˈten.ju.əs/",
            meanings: [
                { pos: "adjective", definition: "Very weak or slight" },
                { pos: "adjective", definition: "Very slender or fine; insubstantial" }
            ],
            verbForms: null,
            etymology: "From Latin 'tenuis' meaning 'thin, slender'",
            examples: [
                "The connection between the two events seemed tenuous at best.",
                "His hold on power was becoming increasingly tenuous.",
                "She maintained a tenuous grip on reality after the trauma."
            ],
            synonyms: ["weak", "flimsy", "fragile", "dubious", "questionable"],
            antonyms: ["strong", "substantial", "solid", "firm"]
        }
    ],
    phrases: [
        {
            id: 1,
            phrase: "A penny for your thoughts",
            meaning: "Used to ask someone what they are thinking about",
            origin: "This phrase dates back to the 16th century when the English penny had considerable value. It was first recorded in John Heywood's 'Dialogue Conteynyng Prouerbes and Epigrammes' (1546).",
            examples: [
                "You've been staring out the window for ages. A penny for your thoughts?",
                "She seemed lost in contemplation, so I offered a penny for her thoughts.",
                "He looked troubled, prompting me to say, 'A penny for your thoughts, old friend.'"
            ],
            relatedPhrases: ["penny wise, pound foolish", "in for a penny, in for a pound"]
        },
        {
            id: 2,
            phrase: "Bite the bullet",
            meaning: "To endure a painful or otherwise unpleasant situation that is unavoidable",
            origin: "This phrase originated from battlefield surgery before anaesthesia, when patients would literally bite on a bullet to cope with the pain of surgery.",
            examples: [
                "I hate going to the dentist, but I'll just have to bite the bullet.",
                "We need to bite the bullet and have that difficult conversation.",
                "She bit the bullet and started her diet on Monday."
            ],
            relatedPhrases: ["take the bull by the horns", "face the music"]
        },
        {
            id: 3,
            phrase: "The ball is in your court",
            meaning: "It is your turn to take action or make a decision",
            origin: "This metaphor comes from tennis, where the ball being in your court means it's your turn to play.",
            examples: [
                "I've made my offer. The ball is in your court now.",
                "We've done everything we can; the ball is in their court.",
                "She told him how she felt—now the ball is in his court."
            ],
            relatedPhrases: ["your move", "over to you"]
        },
        {
            id: 4,
            phrase: "Break the ice",
            meaning: "To initiate social interaction or conversation in a tense or awkward situation",
            origin: "In the days of sailing ships, if a ship became stuck in ice, smaller icebreaker vessels would be sent to break the ice and create a path.",
            examples: [
                "To break the ice at the party, she started a group game.",
                "His joke helped break the ice during the tense meeting.",
                "The host used music to break the ice among the guests."
            ],
            relatedPhrases: ["warm up to", "get the ball rolling"]
        },
        {
            id: 5,
            phrase: "Burning the midnight oil",
            meaning: "Working late into the night; studying or working hard",
            origin: "Before electricity, people used oil lamps for light. Working until midnight meant keeping the lamp burning, hence 'burning the midnight oil'.",
            examples: [
                "She's been burning the midnight oil to finish her dissertation.",
                "The developers were burning the midnight oil before the launch.",
                "I'll be burning the midnight oil preparing for tomorrow's presentation."
            ],
            relatedPhrases: ["burn the candle at both ends", "pull an all-nighter"]
        },
        {
            id: 6,
            phrase: "Cost an arm and a leg",
            meaning: "To be extremely expensive",
            origin: "There are several theories, including that portrait painters charged more for larger paintings that included arms and legs. Another suggests it came from WWI and WWII when soldiers literally lost limbs.",
            examples: [
                "That designer handbag cost an arm and a leg.",
                "Repairing the vintage car cost an arm and a leg.",
                "Good quality childcare costs an arm and a leg these days."
            ],
            relatedPhrases: ["break the bank", "pay through the nose"]
        },
        {
            id: 7,
            phrase: "Let the cat out of the bag",
            meaning: "To reveal a secret carelessly or by mistake",
            origin: "In medieval markets, dishonest sellers would substitute a cat for a more valuable pig in a bag. When the bag was opened, the secret was revealed.",
            examples: [
                "I accidentally let the cat out of the bag about the surprise party.",
                "Don't let the cat out of the bag—it's supposed to be a secret!",
                "She let the cat out of the bag when she mentioned the promotion."
            ],
            relatedPhrases: ["spill the beans", "give the game away"]
        },
        {
            id: 8,
            phrase: "Once in a blue moon",
            meaning: "Very rarely; almost never",
            origin: "A 'blue moon' is the second full moon in a calendar month, which occurs roughly every 2.7 years. The phrase has been used since at least the 1800s.",
            examples: [
                "My brother only calls home once in a blue moon.",
                "She goes to the cinema once in a blue moon these days.",
                "Once in a blue moon, he would cook dinner for the family."
            ],
            relatedPhrases: ["few and far between", "when pigs fly"]
        },
        {
            id: 9,
            phrase: "Raining cats and dogs",
            meaning: "Raining very heavily",
            origin: "The most popular theory is that in 17th century England, heavy rains would wash dead animals through the streets, making it appear as if it had rained cats and dogs.",
            examples: [
                "We had to cancel the picnic because it was raining cats and dogs.",
                "Take an umbrella—it's raining cats and dogs outside!",
                "The match was postponed as it was raining cats and dogs."
            ],
            relatedPhrases: ["bucketing down", "coming down in sheets"]
        },
        {
            id: 10,
            phrase: "Spill the beans",
            meaning: "To reveal secret information unintentionally or indiscreetly",
            origin: "Some believe it originates from ancient Greece, where beans were used to vote. Spilling the beans would reveal the vote before it was official.",
            examples: [
                "Come on, spill the beans—what happened at the meeting?",
                "He accidentally spilled the beans about their engagement.",
                "Don't spill the beans about the surprise until tomorrow!"
            ],
            relatedPhrases: ["let the cat out of the bag", "blow the whistle"]
        },
        {
            id: 11,
            phrase: "The elephant in the room",
            meaning: "An obvious problem or difficult situation that people avoid discussing",
            origin: "First used by The New York Times in 1959. The metaphor is based on the idea that an elephant in a room would be impossible to ignore, yet people pretend it's not there.",
            examples: [
                "The company's financial troubles were the elephant in the room.",
                "Let's address the elephant in the room—the project is behind schedule.",
                "Everyone ignored the elephant in the room during dinner."
            ],
            relatedPhrases: ["beat around the bush", "sweep under the carpet"]
        },
        {
            id: 12,
            phrase: "Burn bridges",
            meaning: "To destroy relationships or connections, making reconciliation impossible",
            origin: "The phrase comes from the military strategy of burning bridges behind an advancing army to prevent retreat and to keep the enemy from following.",
            examples: [
                "Don't burn bridges with your old employer—you might need a reference.",
                "She burned bridges when she quit without notice.",
                "He's known for burning bridges in the industry."
            ],
            relatedPhrases: ["point of no return", "cut ties"]
        },
        {
            id: 13,
            phrase: "Hit the nail on the head",
            meaning: "To describe exactly what is causing a situation or problem",
            origin: "This phrase comes from carpentry—hitting a nail precisely on its head drives it in correctly and efficiently.",
            examples: [
                "You've hit the nail on the head—that's exactly the problem.",
                "Her analysis really hit the nail on the head.",
                "When he mentioned trust issues, he hit the nail on the head."
            ],
            relatedPhrases: ["spot on", "right on the money"]
        },
        {
            id: 14,
            phrase: "Back to square one",
            meaning: "To start again from the beginning after a setback",
            origin: "Possibly originated from board games like Snakes and Ladders, or from early BBC football commentary where the pitch was divided into numbered squares.",
            examples: [
                "The experiment failed, so we're back to square one.",
                "After the deal fell through, negotiations were back to square one.",
                "I lost all my work and had to start back to square one."
            ],
            relatedPhrases: ["start from scratch", "go back to the drawing board"]
        },
        {
            id: 15,
            phrase: "Piece of cake",
            meaning: "Something very easy to do",
            origin: "The phrase emerged in the 1930s, possibly from the idea that eating cake is easy and pleasurable. It was popularized by American soldiers in WWII.",
            examples: [
                "Don't worry about the exam—it'll be a piece of cake.",
                "Fixing the bug was a piece of cake for the experienced developer.",
                "Once you learn the basics, it becomes a piece of cake."
            ],
            relatedPhrases: ["easy as pie", "walk in the park"]
        },
        {
            id: 16,
            phrase: "A blessing in disguise",
            meaning: "Something that seems bad at first but results in something good",
            origin: "First appeared in the 18th century, the phrase suggests that blessings can come in unexpected or initially unwelcome forms.",
            examples: [
                "Losing that job was a blessing in disguise—I found my true calling.",
                "The delayed flight was a blessing in disguise; we missed the traffic.",
                "Her illness was a blessing in disguise, forcing her to slow down."
            ],
            relatedPhrases: ["silver lining", "every cloud has a silver lining"]
        },
        {
            id: 17,
            phrase: "Beat around the bush",
            meaning: "To avoid talking about what is important; to approach a topic indirectly",
            origin: "From hunting, where beaters would flush game birds from bushes. If someone beat around the bush rather than directly, they were avoiding the real action.",
            examples: [
                "Stop beating around the bush and tell me what you really think.",
                "He kept beating around the bush instead of asking for a raise.",
                "Don't beat around the bush—just give me the bad news."
            ],
            relatedPhrases: ["cut to the chase", "get to the point"]
        },
        {
            id: 18,
            phrase: "Bury the hatchet",
            meaning: "To make peace; to end a conflict or argument",
            origin: "This phrase comes from Native American tradition, where tribes would literally bury weapons as a sign of peace after a conflict.",
            examples: [
                "After years of feuding, the families finally buried the hatchet.",
                "Let's bury the hatchet and work together on this project.",
                "The two politicians buried the hatchet before the election."
            ],
            relatedPhrases: ["make amends", "let bygones be bygones"]
        },
        {
            id: 19,
            phrase: "Add insult to injury",
            meaning: "To make a bad situation worse by doing something additional that is offensive or hurtful",
            origin: "The phrase comes from the Aesop fable about a man who, after being bitten by a fly, kills it—only to be mocked by the fly that he added insult to injury.",
            examples: [
                "Losing the match was bad enough, but the referee's decision added insult to injury.",
                "To add insult to injury, they charged us for the faulty product.",
                "He was fired and, adding insult to injury, escorted out by security."
            ],
            relatedPhrases: ["rub salt in the wound", "twist the knife"]
        },
        {
            id: 20,
            phrase: "Actions speak louder than words",
            meaning: "What someone does is more important than what they say",
            origin: "This proverb has been traced back to 1628, though the sentiment dates back to ancient times. It emphasizes the importance of deeds over promises.",
            examples: [
                "He promised to change, but actions speak louder than words.",
                "The company claims to care about the environment—let's see if actions speak louder than words.",
                "Rather than telling her you love her, show it—actions speak louder than words."
            ],
            relatedPhrases: ["put your money where your mouth is", "practice what you preach"]
        },
        {
            id: 21,
            phrase: "Bark up the wrong tree",
            meaning: "To pursue a mistaken or misguided course of action",
            origin: "This phrase comes from hunting dogs that would chase prey up a tree, sometimes barking at the wrong tree after the prey had escaped to another.",
            examples: [
                "If you think I'm the one who complained, you're barking up the wrong tree.",
                "The police were barking up the wrong tree when they suspected him.",
                "She's barking up the wrong tree if she thinks flattery will work on me."
            ],
            relatedPhrases: ["on the wrong track", "backing the wrong horse"]
        },
        {
            id: 22,
            phrase: "Between a rock and a hard place",
            meaning: "Facing two equally difficult or unpleasant choices",
            origin: "This American phrase originated in the early 20th century, possibly from miners' strikes in Arizona where workers were caught between harsh working conditions and unemployment.",
            examples: [
                "She was between a rock and a hard place—take the job or lose her benefits.",
                "The company found itself between a rock and a hard place during the recession.",
                "He felt trapped between a rock and a hard place in the custody dispute."
            ],
            relatedPhrases: ["caught between two stools", "on the horns of a dilemma"]
        },
        {
            id: 23,
            phrase: "The best of both worlds",
            meaning: "A situation where you can enjoy the advantages of two different things at the same time",
            origin: "This phrase was popularized in the 18th century and implies having all the benefits of two different situations without any of the drawbacks.",
            examples: [
                "Working from home gives me the best of both worlds—career and family time.",
                "The hybrid car offers the best of both worlds—efficiency and power.",
                "Living in the suburbs near the city gives you the best of both worlds."
            ],
            relatedPhrases: ["have your cake and eat it too", "win-win situation"]
        },
        {
            id: 24,
            phrase: "Cut corners",
            meaning: "To do something in the easiest or cheapest way, often sacrificing quality",
            origin: "The phrase originated from taking shortcuts by 'cutting' around corners rather than going the proper longer way around.",
            examples: [
                "The contractor cut corners on materials, causing structural problems.",
                "We can't afford to cut corners on safety.",
                "They cut corners to meet the deadline, and the quality suffered."
            ],
            relatedPhrases: ["penny wise, pound foolish", "take shortcuts"]
        },
        {
            id: 25,
            phrase: "Devil's advocate",
            meaning: "Someone who expresses a contentious opinion in order to provoke debate or test the strength of opposing arguments",
            origin: "From the Roman Catholic Church, where the 'advocatus diaboli' would argue against the canonization of a candidate for sainthood.",
            examples: [
                "Let me play devil's advocate—what if this approach fails?",
                "She often serves as devil's advocate in our meetings.",
                "Being a devil's advocate helps us see the flaws in our plan."
            ],
            relatedPhrases: ["challenging the status quo", "taking the opposite view"]
        },
        {
            id: 26,
            phrase: "Every cloud has a silver lining",
            meaning: "Even difficult situations have some positive aspect",
            origin: "The phrase was first used by John Milton in his 1634 poem 'Comus': 'Was I deceived, or did a sable cloud / Turn forth her silver lining on the night?'",
            examples: [
                "Losing my job led me to a better career—every cloud has a silver lining.",
                "The pandemic proved every cloud has a silver lining with families spending more time together.",
                "Remember, every cloud has a silver lining—you'll find something good in this."
            ],
            relatedPhrases: ["a blessing in disguise", "look on the bright side"]
        },
        {
            id: 27,
            phrase: "Get out of hand",
            meaning: "To become out of control",
            origin: "This phrase likely originated from horseracing or handling, where a horse that got 'out of hand' was no longer under the rider's control.",
            examples: [
                "The party got out of hand when gatecrashers arrived.",
                "We need to stop this situation before it gets out of hand.",
                "The argument got out of hand and turned into a shouting match."
            ],
            relatedPhrases: ["spin out of control", "beyond control"]
        },
        {
            id: 28,
            phrase: "Kill two birds with one stone",
            meaning: "To accomplish two things with a single action",
            origin: "This phrase dates back to the 17th century and uses the metaphor of achieving two goals with a single effort.",
            examples: [
                "By cycling to work, I kill two birds with one stone—exercise and commuting.",
                "The meeting killed two birds with one stone, addressing both budget and strategy.",
                "Shopping online kills two birds with one stone—saves time and compares prices."
            ],
            relatedPhrases: ["hit two targets with one arrow", "accomplish two goals at once"]
        },
        {
            id: 29,
            phrase: "Miss the boat",
            meaning: "To miss an opportunity; to fail to take advantage of something",
            origin: "This phrase literally refers to arriving too late to board a departing vessel, symbolizing a missed opportunity.",
            examples: [
                "If you don't apply soon, you'll miss the boat on this job opening.",
                "They missed the boat on investing in that technology.",
                "Don't miss the boat—sign up for the course while spaces are available."
            ],
            relatedPhrases: ["miss the bus", "let the opportunity slip"]
        },
        {
            id: 30,
            phrase: "Under the weather",
            meaning: "Feeling ill or unwell",
            origin: "This nautical phrase originated from sailors who became sick during rough seas. They would go below deck ('under the weather rail') to recover.",
            examples: [
                "I'm feeling under the weather, so I'll stay home today.",
                "She's been under the weather since catching that cold.",
                "He cancelled the meeting because he was under the weather."
            ],
            relatedPhrases: ["out of sorts", "not feeling oneself"]
        }
    ]
};

// Export for use in app.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = VOCABULARY_DATABASE;
}
