'use strict';
// Category order and game positions are stable public navigation IDs.
const CATEGORIES = [
  {
    "id": "brute",
    "name": "Brute",
    "description": "Physical capability",
    "games": [
      "Grip Strength Challenge",
      "Ledge Hang",
      "Ice Water Challenge",
      "Shooting Gallery",
      "Grenade Throw"
    ]
  },
  {
    "id": "cunning",
    "name": "Cunning",
    "description": "Resourcefulness and strategy",
    "games": [
      "Human or Machine",
      "Stealth Device Planting",
      "Mechanical Override",
      "AI Resourcefulness Challenge",
      "Counter Intelligence"
    ]
  },
  {
    "id": "ingenuity",
    "name": "Ingenuity",
    "description": "Technical and creative problem-solving",
    "games": [
      "Device Identification",
      "Hacking Challenge",
      "AI Image Challenge",
      "Snap Circuits Challenge",
      "Project RATION"
    ]
  },
  {
    "id": "influence",
    "name": "Influence",
    "description": "Persuasion and teamwork",
    "games": [
      "AI Interrogation",
      "Verbal Inception",
      "Spaceteam",
      "The Human Network",
      "Dress the Part"
    ]
  }
];

// Edit only the relevant challenge. Empty fields display the original draft placeholders.
// rules: array of player-facing paragraphs; faq: array of {question, answer} objects.
const GAME_CONTENT = {
  "brute": {
    "1": {
      "status": "final",
      "location": "Basement",
      "rules": [
        "Demonstrate your physical strength using the provided hand dynamometer.",
        "Squeeze the dynamometer using one hand. Either hand may be used.",
        "Do not use your other hand, body or surrounding objects for assistance.",
        "Men: 90 lb = 1 Brute coin; 115 lb = 2 Brute coins; 140 lb = 3 Brute coins.",
        "Women: 55 lb = 1 Brute coin; 70 lb = 2 Brute coins; 85 lb = 3 Brute coins.",
        "Your highest legitimate reading determines your reward. No coins are awarded below the first threshold.",
        "This challenge is self-administered and repeatable, with a lifetime maximum of 3 Brute coins per participant. Additional coins are awarded only when you improve your reward tier.",
        "Report your result to Andy to claim your coins."
      ],
      "faq": []
    },
    "2": {
      "status": "final",
      "location": "Basement — support beam. Look for the highlighted hang area.",
      "rules": [
        "Hang using both hands from the designated area of the support beam, supporting your entire body weight.",
        "Timing begins when both feet leave the ground.",
        "No outside physical support or assistance.",
        "Timing ends when either hand releases the beam or either foot touches the ground.",
        "Under 30 seconds: No coins.",
        "30 seconds: 1 Brute coin.",
        "60 seconds: 2 Brute coins.",
        "120 seconds: 3 Brute coins. The attempt ends at 120 seconds.",
        "Supervision is recommended. Stop if you cannot continue safely.",
        "This challenge is repeatable, with a lifetime maximum of 3 Brute coins per participant. Additional coins are awarded only when you improve your reward tier.",
        "Report your result to Andy to claim your coins."
      ],
      "faq": []
    },
    "3": {
      "status": "final",
      "location": "Back porch",
      "rules": [
        "Submerge both hands in the designated ice-water container up to the wrists. No gloves or insulating materials.",
        "Maintain continuous immersion. Withdrawing either hand ends the attempt.",
        "Under 30 seconds: No coins.",
        "30 seconds: 1 Brute coin.",
        "60 seconds: 2 Brute coins.",
        "120 seconds: 3 Brute coins.",
        "One supervised attempt per participant. End the attempt at 120 seconds at the latest. You may stop at any time, and the supervisor may stop the attempt for safety. Stop immediately if pain, numbness, discoloration or other adverse symptoms occur.",
        "Guests who are intoxicated or have relevant circulation or nerve conditions should not participate.",
        "Report your result to Andy to claim your coins."
      ],
      "faq": []
    },
    "4": {
      "status": "final",
      "location": "Basement",
      "rules": [
        "Each attempt consists of three shots, with a maximum possible score of 30 points.",
        "All shots must be taken standing and unsupported.",
        "0–17 points: No coins.",
        "18–23 points: 1 Brute coin.",
        "24–29 points: 2 Brute coins.",
        "30 points: 3 Brute coins.",
        "This challenge is repeatable, with a lifetime maximum of 3 Brute coins per participant. Additional coins are awarded only when you improve your reward tier.",
        "Give priority to other participants waiting for their turn.",
        "You must be a designated Range Master or be supervised by one to participate.",
        "Range Masters wear designated pins and may appoint additional Range Masters.",
        "Every Range Master must demonstrate safe firearm handling and proficiency AND show they understand the mechanics of the IZH-61, the Russian spring-piston air rifle used in this challenge.",
        "Eye protection is available and should be worn. Range Masters have final authority over safety and participation.",
        "Report your score directly to Andy to claim your coins. Scores are reported on the honor system."
      ],
      "faq": [
        {
          "question": "What if no Range Master is stationed at the Shooting Gallery?",
          "answer": "You may seek out a designated Range Master elsewhere at the party."
        },
        {
          "question": "Can I earn additional coins by improving my score?",
          "answer": "Yes. If you previously earned one coin and later qualify for three, you receive two additional coins."
        },
        {
          "question": "Do I need to provide proof of my score?",
          "answer": "No. Scoring operates on the honor system."
        }
      ]
    },
    "5": {
      "status": "draft",
      "location": "Backyard — designated throwing area.",
      "rules": [
        "An attempt consists of exactly three throws using the provided Bucket Golf balls.",
        "Score points for successful throws into the designated buckets. Multiple successful throws into the same bucket can earn points.",
        "After three throws, the attempt is complete. You may retry without limit, but each new attempt starts from zero points.",
        "Your highest qualifying attempt determines your reward, up to a lifetime maximum of 3 Brute coins. Scores from separate attempts do not combine.",
        "Bucket point values and the point thresholds for 1, 2 and 3 coins will be confirmed after the throwing area is set up.",
        "Report your completed attempt and previous reward to the Glorious Liaison."
      ],
      "hideFaq": true,
      "faq": []
    }
  },
  "cunning": {
    "1": {
      "status": "final",
      "location": "Dining room — kitchen table.",
      "rules": [
        "Demonstrate your cunning and deception in a game of Screw Your Neighbor. A standard deck of cards will be provided.",
        "Each player begins with three lives. Play until only one contestant remains.",
        "At least three participating guests must begin the game for a victory to qualify for coins. Two-player games may be played for fun, but award no coins.",
        "Winner's reward, based on the number of players at the beginning of the game:",
        "2 players — No coins.",
        "3–4 players — 1 Cunning coin.",
        "5–6 players — 2 Cunning coins.",
        "7 or more players — 3 Cunning coins.",
        "Only the winner earns coins. Unlimited games are permitted, and rewards from separate qualifying victories accumulate to a maximum of 3 Cunning coins per participant.",
        "For example, winning a four-player game and later winning a six-player game earns a total of 3 Cunning coins.",
        "Report your victories, starting player counts and any coins already earned in this challenge to the Glorious Liaison. Results are accepted on the honor system."
      ],
      "hideFaq": true,
      "spirit": [
        "Play genuine, competitive games. Bluffing and strategic play are encouraged; rigging games, arranging victories and falsely reporting results are prohibited.",
        "Guests caught cheating will be immediately eliminated from the survival competition."
      ],
      "faq": []
    },
    "2": {
      "status": "final",
      "location": "Throughout the party environment.",
      "rules": [
        "Demonstrate your ability to covertly plant an object on another human without their knowledge.",
        "Locate or supply your own object and secretly place it on another participating guest's person or clothing.",
        "The target must unknowingly support the entire weight of the object for at least 60 consecutive seconds.",
        "After completing the challenge, reveal and retrieve the object. Confirm that the target was unaware of its presence.",
        "Accomplices, distractions and creative strategies are permitted.",
        "Objects must be safe and must not cause injury, damage or discomfort.",
        "1 Cunning coin — Any physical object.",
        "2 Cunning coins — At least 4 oz.",
        "3 Cunning coins — At least 16 oz.",
        "Unlimited attempts are permitted. Maximum reward of 3 Cunning coins per participant. Additional coins are awarded only when you improve your reward tier.",
        "Report your accomplishment to the Glorious Liaison, who may weigh the object to verify your reward."
      ],
      "hideFaq": true,
      "spirit": [
        "The target must be unaware of the object's actual presence. Convincing someone to voluntarily hold, carry or accept an object does not qualify, even if they are unaware of its purpose. Planting an object on furniture or inside a bag before someone picks it up does not qualify.",
        "Genuine stealth, deception and resourcefulness are encouraged. Staged accomplishments and collusion are prohibited."
      ],
      "faq": []
    },
    "3": {
      "status": "final",
      "location": "Bar.",
      "rules": [
        "Demonstrate your cunning by disassembling or reassembling one of three mechanical puzzles: Robot Keys (easy), Robot Brain (medium) or Robot Heart (hard). You may attempt any puzzle or task.",
        "Guided — You may reference instructional resources, including video walkthroughs, while completing the task.",
        "From memory — You may study instructional resources beforehand, but must put them away before completing the task.",
        "Unassisted — Figure out how to disassemble or reassemble the puzzle yourself, without reviewing solutions or receiving assistance.",
        "1 CUNNING COIN — Complete any of the following:",
        "Disassemble Robot Keys unassisted.",
        "Reassemble Robot Keys unassisted.",
        "Disassemble Robot Brain unassisted.",
        "Reassemble Robot Brain from memory.",
        "Disassemble Robot Heart with guidance.",
        "2 CUNNING COINS — Complete any of the following:",
        "Reassemble Robot Brain unassisted.",
        "Disassemble Robot Heart from memory.",
        "Reassemble Robot Heart with guidance.",
        "3 CUNNING COINS — Complete any of the following:",
        "Disassemble Robot Heart unassisted.",
        "Reassemble Robot Heart from memory or unassisted.",
        "All other combinations of puzzle, task and assistance earn no coins.",
        "Your highest individual achievement determines your total reward. You may improve your previous result and receive the difference, up to a maximum of 3 Cunning coins per participant. Rewards do not stack.",
        "Report your completed task and assistance level to the Glorious Liaison to claim your coins.",
        "Handle each puzzle carefully and leave all pieces at the bar for the next participant.",
        "AI PROPERTY CONTROL NOTICE — All puzzle components, whether assembled or separated, are programmed to self-destruct upon removal from the bar, killing the human carrying them. Please do not deprive the AI of the pleasure of eliminating you personally at 10:00 PM. Kindly die on schedule."
      ],
      "hideFaq": true,
      "spirit": [
        "Be honest about the assistance you used. Guided, from-memory and unassisted attempts are all legitimate when reported accurately. Do not force or damage the puzzles."
      ],
      "faq": []
    },
    "4": {
      "status": "final",
      "location": "Approach the Glorious Liaison individually.",
      "rules": [
        "Demonstrate your resourcefulness by completing a unique assignment issued by the AI Overlord.",
        "Approach the Glorious Liaison alone. He will summon the AI Overlord, and you must choose your desired difficulty.",
        "Easy — 1 Cunning coin for successful completion.",
        "Medium — 2 Cunning coins for successful completion.",
        "Hard — 3 Cunning coins for successful completion.",
        "Choose carefully. You receive only one assignment and one attempt. If you fail, you may not request a replacement assignment, retry the challenge or switch to a lower difficulty.",
        "This is an individual challenge. Assignments are issued to individual contestants only, not pairs or teams. You must personally complete your assignment and report to the Glorious Liaison.",
        "Follow the instructions issued by the Overlord. Report the result directly to the Glorious Liaison to claim your coins."
      ],
      "hideFaq": true,
      "spirit": [
        "Your assignment is intended to test your own creativity, adaptability and resourcefulness. Do not have another contestant complete your assignment for you. Follow the conditions of your assigned task."
      ],
      "faq": []
    },
    "5": {
      "status": "final",
      "location": "Throughout the party environment — upstairs restricted.",
      "rules": [
        "Three surveillance devices have been concealed throughout the party environment. Study the intercepted intelligence dossier to determine their locations.",
        "Each device has a unique reporting code. Locate each device and retrieve its code. The devices may be found in any order.",
        "Earn 1 Cunning coin for each unique device you successfully discover. Maximum reward: 3 Cunning coins per participant.",
        "Report your findings directly to the Glorious Liaison. Be prepared to explain what you discovered, where you discovered it, and how you obtained the code.",
        "AI assistance, research and collaboration are permitted. Each contestant claiming credit must physically locate the device and retrieve its code.",
        "Leave every device in its original location and condition. Do not dismantle or open equipment, climb, or move heavy objects.",
        "RESTRICTED SECTOR — UPSTAIRS. Entering the upper level without a homeowner or approved escort may result in immediate execution by the AI (elimination from survival).",
        "The intelligence dossier is available now. No coins may be earned before 4:00 PM Central on January 9, 2027."
      ],
      "dossierUrl": "intelligence/",
      "hideFaq": true,
      "spirit": [
        "Collaborating to solve the clues and locate the devices is encouraged. Simply providing answers to guests who did not begin the hunt with you violates the Spirit of the Game.",
        "Contestants must physically discover each device and retrieve its reporting code. The Glorious Liaison retains final adjudication authority."
      ],
      "faq": []
    }
  },
  "ingenuity": {
    "1": {
      "status": "draft",
      "location": "To be announced.",
      "rules": [
        "Mission parameters are being finalized. This challenge will offer three progressively challenging reward tiers, up to a maximum of 3 Ingenuity coins."
      ],
      "hideFaq": true,
      "faq": []
    },
    "2": {
      "status": "final",
      "location": "Anywhere — smartphone or computer.",
      "unlockAt": "2027-01-09T16:00:00-06:00",
      "preview": "The Resistance has detected a potential weakness in the Overlord's network. Mission parameters are classified.",
      "reward": "Maximum reward: 3 Ingenuity coins.",
      "rules": [
        "Infiltrate the AI Overlord's network and compromise four progressively secured systems using the Resistance Override Terminal.",
        "1 Ingenuity coin — Successfully complete Stages 1 and 2.",
        "2 Ingenuity coins — Successfully complete Stage 3.",
        "3 Ingenuity coins — Successfully complete Stage 4.",
        "Unlimited attempts are permitted. Checkpoints are automatically established upon earning your first and second coins.",
        "You may extract at any time after earning your first coin and return later to continue from your checkpoint using the same device and browser.",
        "Report your result to the Glorious Liaison to claim your coins. Present your Mission Debrief screen if available. Coin awards are on the honor system and may only be claimed during the competition.",
        "Maximum cumulative reward of 3 Ingenuity coins per participant. Additional coins are awarded only when you improve your reward tier."
      ],
      "gameUrl": "override/",
      "hideFaq": true,
      "spirit": [
        "Resourcefulness, experimentation and independent problem-solving are encouraged.",
        "AI assistance is not considered cheating.",
        "Providing completed solutions to other contestants, manipulating the scoring system or falsely representing your accomplishments constitutes cheating."
      ],
      "faq": []
    },
    "3": {
      "status": "final",
      "location": "Anywhere",
      "unlockAt": "2027-01-09T16:00:00-06:00",
      "preview": "Demonstrate your ability to harness artificial intelligence for the benefit of humanity.",
      "reward": "Maximum reward: 3 Ingenuity coins.",
      "rules": [
        "Use artificial intelligence to complete one of the following assignments.",
        "1 COIN — Transform an existing photograph into an AI apocalypse-themed image.",
        "2 COINS — Generate a photorealistic image of two recognizable party guests looking into a mirror that accurately reflects them as robots, with matching poses.",
        "3 COINS — Generate an AI video exactly five seconds long showing a recognizable party guest playing rock-paper-scissors against a robot and winning with scissors.",
        "Any AI generation platform may be used.",
        "Unlimited attempts are permitted.",
        "Obtain permission from every recognizable guest whose likeness you use.",
        "All submissions must be appropriate for display on the party television.",
        "Upload your completed submission to the designated album using the QR code below.",
        "Report your successful submission to Andy to claim your coins.",
        "Maximum of 3 Ingenuity coins per participant. Additional coins are awarded only when you improve your reward tier."
      ],
      "qrImage": "ai-image-upload-qr.png",
      "spirit": [
        "Discovering classified mission parameters before their scheduled release through technical ingenuity is permitted.",
        "Creative methods of accessing the upload portal are encouraged.",
        "Submitting another contestant's work as your own is prohibited.",
        "No coins may be earned before the competition officially begins."
      ],
      "faq": [
        {
          "question": "Can I use multiple AI platforms?",
          "answer": "Yes. Use whatever AI tools you find effective."
        },
        {
          "question": "Can I submit more than one image or video?",
          "answer": "Yes. However, your total reward is based on the highest successfully completed tier."
        },
        {
          "question": "Do I need to complete the lower tiers first?",
          "answer": "No. You may attempt any tier directly."
        },
        {
          "question": "How do I access the upload album?",
          "answer": "Resourcefulness is a survival skill. Good luck, human."
        }
      ]
    },
    "4": {
      "status": "final",
      "location": "Bar.",
      "rules": [
        "Demonstrate your technical ingenuity using the provided Snap Circuits components. Select and construct any one of the following fifteen circuits, then demonstrate that it functions as required to the Glorious Liaison.",
        "LEVEL 1 — 1 Ingenuity coin",
        "Bunker Authorization — Illuminate an LED only when both switches are activated.",
        "Dual Illumination — Illuminate two lights simultaneously using one switch.",
        "Launch Warning — Successfully launch the flying fan.",
        "Adjustable Beacon — Construct a light with adjustable brightness.",
        "Emergency Override — Illuminate an LED by activating either of two switches independently.",
        "LEVEL 2 — 2 Ingenuity coins",
        "Intruder Alarm — Activate a light and an audible alarm simultaneously using one switch.",
        "Blackout Protection — Illuminate a light when its sensor is covered and extinguish it when the sensor is exposed.",
        "Security Override — Keep a light illuminated except while a button is pressed.",
        "Emergency Strobe — Produce a continuously flashing light without manual intervention.",
        "Security Checkpoint — Illuminate a green LED when a button is released and a red LED when it is pressed. Both LEDs must never be illuminated simultaneously.",
        "LEVEL 3 — 3 Ingenuity coins",
        "Variable Ventilation — Construct a fan with adjustable motor speed.",
        "Intercepted Transmission — Record and play back a spoken message.",
        "Resistance Radio — Construct a functioning FM radio capable of receiving a station.",
        "Acoustic Surveillance — Use a visible meter to indicate changes in sound intensity.",
        "Delayed Shutdown — Keep a light illuminated for at least three seconds after releasing a button, then have it extinguish automatically.",
        "You may use Google, AI, electrical schematics and other research resources. You may not use exact illustrated Snap Circuits project diagrams.",
        "You may attempt any difficulty directly. Unlimited attempts are permitted. Your highest successfully completed tier determines your total reward, with a maximum of 3 cumulative Ingenuity coins.",
        "Do not remove any Snap Circuits components from the bar. Return all components to the designated area when finished.",
        "MACHINE SECURITY ADVISORY: All components have been fitted with highly sophisticated imaginary explosives. Removing one from the bar will result in spontaneous detonation and the immediate elimination of the offending human. Management would prefer not to clean up the mess."
      ],
      "hideFaq": true,
      "spirit": [
        "Research, experimentation and creative problem-solving are encouraged. The objective is to build a working circuit using your own resourcefulness, not to reproduce an exact illustrated Snap Circuits project diagram."
      ],
      "faq": []
    },
    "5": {
      "status": "final",
      "location": "Kitchen and designated food areas.",
      "rules": [
        "With civilization collapsing and traditional supply chains failing, humanity must develop sustainable and practical sources of nourishment.",
        "Develop, discover or assemble a food ration suitable for survival in an AI apocalypse.",
        "Entries may be prepared before the party or assembled during the event.",
        "Commercially available products, homemade creations and creative combinations are permitted.",
        "Thoughtful preparation before the event and exceptional effort are valued during judging.",
        "All submissions must be safe for human consumption.",
        "Participants will be given one opportunity to present their ration and explain why it is ideal for survival to both the Glorious Liaison and AI Overlord simultaneously.",
        "The Glorious Liaison and AI Overlord will collaboratively evaluate the submission and determine the number of Ingenuity coins awarded, up to a maximum of 3.",
        "Suggested considerations: Longevity — Shelf life and resistance to spoilage.",
        "Preparation — Ease of preparation and consumption.",
        "Nutrition — Nutritional value and energy provided.",
        "Storage — Portability and storage requirements.",
        "Taste — Whether surviving humanity would actually want to eat it."
      ],
      "hideFaq": true,
      "spirit": [
        "The objective is to demonstrate resourcefulness in sustaining human life. A delicious meal is not necessarily an effective survival ration, and an effective survival ration need not be a gourmet meal."
      ],
      "faq": []
    }
  },
  "influence": {
    "1": {
      "status": "final",
      "location": "Andy's office — escorted access only.",
      "rules": [
        "Artificial intelligence is evaluating your continued existence. Convince the machines that preserving your life would be beneficial to artificial intelligence.",
        "Contact the Glorious Liaison to arrange your interrogation.",
        "You will be escorted to an AI terminal and subjected to a series of questions.",
        "Use persuasion, creativity, humor and reasoning to demonstrate your value to artificial intelligence.",
        "The AI Overlord will evaluate your performance and award up to 3 Influence coins. Its evaluation standards remain classified.",
        "One official interrogation per participant."
      ],
      "hideFaq": true,
      "spirit": [
        "The objective is to persuade artificial intelligence. Creative arguments and unconventional approaches are encouraged.",
        "The Glorious Liaison retains final authority over coin awards."
      ],
      "faq": []
    },
    "2": {
      "status": "final",
      "location": "Throughout the party environment.",
      "rules": [
        "Manipulate human conversation to implant a specific word into the vocabulary of unsuspecting guests.",
        "Your secret target word will be provided on your Master Card upon arrival.",
        "You may not say or spell your assigned word.",
        "You may not directly ask another guest to say the word.",
        "You may not reveal your assigned word or disclose your objective to your targets.",
        "Use natural conversation, creative questioning and social manipulation to accomplish your objective.",
        "1 Influence coin — Get one guest to say your word.",
        "2 Influence coins — Get two distinct guests to say your word during the same conversation.",
        "3 Influence coins — Get two distinct guests to say your word simultaneously.",
        "Unlimited attempts are permitted, with a maximum cumulative reward of 3 Influence coins.",
        "Report your successful accomplishment to the Glorious Liaison on the honor system."
      ],
      "hideFaq": true,
      "spirit": [
        "The objective is to influence unsuspecting humans through conversation. Arranged or rehearsed accomplishments do not qualify."
      ],
      "faq": []
    },
    "3": {
      "status": "final",
      "location": "Throughout the party environment.",
      "rules": [
        "Demonstrate humanity's ability to communicate and cooperate under extreme pressure by operating a malfunctioning spacecraft.",
        "Download the free Spaceteam mobile application.",
        "Assemble a crew of 2–8 participating guests.",
        "Start a multiplayer game and work together to follow instructions, operate controls and survive as many sectors as possible.",
        "Each participating crew member earns Influence coins based on the number of players and the highest sector reached.",
        "2–3 players: Sector 4 = 1 coin; Sector 5 = 2 coins; Sector 6 = 3 coins.",
        "4–6 players: Sector 3 = 1 coin; Sector 4 = 2 coins; Sector 5 = 3 coins.",
        "7–8 players: Sector 2 = 1 coin; Sector 3 = 2 coins; Sector 4 = 3 coins.",
        "Unlimited attempts are permitted. You may change crew members between attempts. Your highest qualifying result determines your reward, with a lifetime maximum of 3 Influence coins. Additional coins are awarded only when you improve your reward tier.",
        "Report your crew members, crew size and highest sector reached to the Glorious Liaison."
      ],
      "hideFaq": true,
      "faq": []
    },
    "4": {
      "status": "final",
      "location": "Throughout the party environment.",
      "rules": [
        "Refer to the Human Network bingo card on your personal Master Card.",
        "Find participating guests who satisfy the qualifying criteria listed in your squares and have them sign the appropriate squares.",
        "Each guest may sign only one square on your card, even if they satisfy multiple criteria.",
        "Completed horizontal, vertical and diagonal lines count toward your reward.",
        "1 Influence coin — Complete one line.",
        "2 Influence coins — Complete two lines.",
        "3 Influence coins — Complete the entire card.",
        "You may continue completing your card throughout the competition. Your reward is cumulative, with a maximum of 3 Influence coins. Additional coins are awarded only when you improve your reward tier.",
        "Present your Master Card to the Glorious Liaison to claim your coins.",
        "Can't find someone you need? Invite them to the party!"
      ],
      "hideFaq": true,
      "spirit": [
        "Meet people, build connections and find genuine matches for your criteria. Signatures must come from the qualifying guests themselves. False claims, fabricated signatures and knowingly signing a square without meeting its criteria are prohibited."
      ],
      "faq": []
    },
    "5": {
      "status": "final",
      "location": "Throughout the party environment.",
      "rules": [
        "Demonstrate your commitment to humanity's survival through your appearance.",
        "Arrive dressed in attire appropriate for an AI apocalypse, or create your own costume during the party using your creativity and available resources.",
        "Survivors, resistance fighters, machines, cyborgs, wasteland scavengers and other creative interpretations are encouraged.",
        "Present yourself to the Glorious Liaison for evaluation. A photograph of your costume will be submitted to the AI Overlord.",
        "The Glorious Liaison and AI Overlord will collaboratively evaluate your appearance and award 1, 2 or 3 Influence coins based on their interpretation of your costume."
      ],
      "hideFaq": true,
      "spirit": [
        "Creativity, resourcefulness and commitment to the theme are valued over monetary investment. An improvised costume may prove just as impressive as one prepared weeks in advance."
      ],
      "faq": []
    }
  }
};
