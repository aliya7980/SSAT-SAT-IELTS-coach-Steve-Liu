window.SAT_PREP_LESSONS = window.SAT_PREP_LESSONS || {};
window.SAT_PREP_LESSONS["march2026-practice1"] = {
  "m2q10": {
    "title": "Same fossil age interval, different relative ages",
    "domain": "Information and Ideas",
    "skill": "Command of Evidence · Quantitative",
    "pattern": "Calibrate two measurements; compare ages and interval membership",
    "task": "Use both the numerical table and the Hh4 boundaries; distinguish younger from older in millions of years ago.",
    "independentAnswer": "D",
    "keyAtReview": "D",
    "breakdown": [
      {
        "anchor": "Hh4 spans 6 to 4.75 Ma",
        "role": "Constraint",
        "meaning": "Defines the interval that each new estimate must fall within to corroborate the earlier dating."
      },
      {
        "anchor": "Mammalian fossils place both sites in Hh4",
        "role": "Existing conclusion",
        "meaning": "The prior evidence gives a broad interval, not a claim that the two sites formed at exactly the same time."
      },
      {
        "anchor": "MFS = 0.709000; PFBV = 0.709028",
        "role": "Measurements",
        "meaning": "‘Respectively’ pairs each site with its own ratio. Swap them and the relative-age conclusion reverses."
      },
      {
        "anchor": "Seawater curve converts ratios to ages",
        "role": "Calibration",
        "meaning": "MFS matches a table row. PFBV falls between two rows, so a bracket is sufficient; an exact interpolated date is unnecessary."
      }
    ],
    "prediction": "Expect an answer saying both sites still fit Hh4, but PFBV is more recent. MFS maps to 5.86 Ma; PFBV lies between 5.40 and 4.75 Ma. A smaller ‘millions of years ago’ value means a younger site.",
    "reason": "D satisfies both requirements. MFS’s 5.86 Ma lies within Hh4, and PFBV’s ratio is between the rows for 5.40 and 4.75 Ma, also within Hh4. That makes PFBV younger than MFS while confirming, rather than contradicting, the previous broad interval.",
    "visual": {
      "kind": "calibration",
      "caption": "Teaching read-off from the supplied table — bracketed ages, not a new measurement or an interpolated date.",
      "headers": [
        "Site",
        "Measured ratio",
        "Table read-off",
        "Interpretation"
      ],
      "rows": [
        [
          "MFS",
          "0.709000",
          "5.86 Ma (exact row)",
          "Older; inside Hh4"
        ],
        [
          "PFBV",
          "0.709028",
          "Between 5.40 and 4.75 Ma",
          "Younger; inside Hh4"
        ]
      ],
      "foot": "In the relevant rows: ratio ↑ → age in Ma ↓ → more recent. Hh3–Hh4 boundary = 6 Ma."
    },
    "distractors": {
      "A": {
        "appeal": "Its claim about improved precision sounds reasonable, so the full answer can seem trustworthy.",
        "connection": "Uses both dating methods and the Hh3–Hh4 boundary.",
        "error": "Its second claim reverses the comparison: 5.86 Ma is closer to 6 Ma than PFBV’s younger bracket is.",
        "test": "A true-sounding first half cannot rescue a false ‘and’ clause. It is MFS, not PFBV, that is closer to the boundary.",
        "tag": "Half-right + reversed order"
      },
      "B": {
        "appeal": "Both sites are in Hh4, which sounds like ‘at the same time.’",
        "connection": "Retains the shared broad dating interval.",
        "error": "Confuses membership in the same interval with contemporaneous deposition.",
        "test": "The two distinct calibrated ages resolve a relative difference rather than establish equality.",
        "tag": "Same category ≠ same date"
      },
      "C": {
        "appeal": "Newly refined dates might seem to revise or partly overturn older estimates.",
        "connection": "Compares the isotope results with the mammalian fossil evidence.",
        "error": "Invents a conflict: neither new estimate falls outside Hh4.",
        "test": "Greater precision within the original range supports that range; it does not make the earlier evidence only partially correct.",
        "tag": "Precision mistaken for conflict"
      }
    },
    "tempting": "A",
    "strategy": {
      "name": "Split a compound data answer into separate checks",
      "steps": [
        "Map each named group to its measurement before comparing; use bounds when the exact value is absent.",
        "Check interval membership and relative order separately. Reject a compound answer if either claim fails."
      ],
      "transfer": "Translate ‘years ago’ into older/younger before reading directional language in the options."
    },
    "trim": "MFS 5.86 Ma; PFBV 5.40–4.75 Ma → both Hh4 → PFBV younger; MFS nearer 6 Ma boundary.",
    "teacher": {
      "method": "Write ‘respectively’ as two site–ratio pairs. Circle the two rows bracketing PFBV; then check Hh4 membership before comparing age.",
      "misconception": "A larger isotope ratio does not mean an older site in these rows. Students may also mistake one age interval for one exact date.",
      "prompt": "Which is more recent: 5 million years ago or 6 million years ago? Which site is closer to the 6 Ma boundary?",
      "check": "Have students explain why A fails even if they accept its first claim. No interpolation calculation is needed."
    },
    "sourceSnapshotHash": "c206cfaf0a91253d9114c7afad3f2c34a687fd698e76a3832daa85500ce5a94b",
    "related": {
      "testId": "march2026-practice1",
      "questionId": "m1q12",
      "label": "Match labels before reading values",
      "why": "Try the fish-population graph: find zero in the correct series and months."
    },
    "correctEvidence": "Checks both clauses: both calibrated ages remain within Hh4, and the PFBV bracket is younger than MFS’s 5.86 Ma."
  },
  "m1q1": {
    "title": "Domestication produces a different plant",
    "domain": "Craft and Structure",
    "skill": "Words in Context",
    "pattern": "Comparison with an ancestor",
    "task": "Predict “differs from”: the ancestor and cultivated squash have contrasting rind and flesh traits.",
    "independentAnswer": "C",
    "keyAtReview": "C",
    "breakdown": [
      {
        "role": "Parallel",
        "anchor": "Lima beans no longer match wild plants",
        "meaning": "Sets up a comparison the word also extends to squash."
      },
      {
        "role": "Contrast",
        "anchor": "Hard/bitter ancestor ↔ soft/mild crop",
        "meaning": "The two descriptions establish a difference, not cooperation or a reaction."
      },
      {
        "role": "Required meaning",
        "anchor": "Squash differs from its ancestor",
        "meaning": "The blank needs a relational phrase expressing that difference."
      }
    ],
    "prediction": "Predict “differs from”: the ancestor and cultivated squash have contrasting rind and flesh traits.",
    "reason": "C: Domestication changed the squash’s rind and flavor, just as it changed lima beans. “Varies from” expresses difference from a wild ancestor; the other verbs do not describe that comparison.",
    "visual": null,
    "distractors": {
      "A": {
        "tag": "Reaction instead of comparison",
        "appeal": "Reacts to connects the two plants, so it can look relational.",
        "error": "No ancestor-triggered response is described; the result of breeding differs in traits."
      },
      "B": {
        "tag": "Invented benefit",
        "appeal": "Helps with sounds cooperative and involves the ancestor.",
        "error": "The ancestor is not a task being helped; the evidence compares physical characteristics."
      },
      "D": {
        "tag": "Literal conflict invented",
        "appeal": "Argues with can figuratively express opposition.",
        "error": "The plants do not dispute a claim; the text describes biological differences."
      }
    },
    "tempting": "A",
    "strategy": {
      "name": "Predict the relation before naming the word",
      "steps": [
        "Translate the local clue into a simple meaning before looking at options.",
        "Substitute each candidate in the full sentence; test the relation and grammatical fit, not familiarity."
      ],
      "transfer": "A plausible topic word still fails if it changes the relationship."
    },
    "trim": "Wild ancestor — hard, bitter → selective breeding → soft, mild; squash varies from ancestor.",
    "teacher": {
      "method": "Build the labeled chain: Lima beans no longer match wild plants → Hard/bitter ancestor ↔ soft/mild crop → Squash differs from its ancestor. Then ask students to predict the required relationship before revealing choices.",
      "misconception": "Reacts to connects the two plants, so it can look relational. No ancestor-triggered response is described; the result of breeding differs in traits.",
      "prompt": "Which two paired traits tell us the needed meaning without using any answer option?",
      "check": "Ask students to reject A by identifying its exact failed condition, then explain the deciding evidence for C."
    },
    "correctEvidence": "Squash differs from its ancestor — The blank needs a relational phrase expressing that difference.",
    "reviewStatus": "reviewed",
    "sourceSnapshotHash": "fe1f7f384145503ed008cad9c0612e2d83b993fc3fa1ae806f38e36ffab253dc"
  },
  "m1q2": {
    "title": "Context makes unfamiliar words understandable",
    "domain": "Craft and Structure",
    "skill": "Words in Context",
    "pattern": "Infer a meaning from its stated effect",
    "task": "Predict “hints at” or “indicates”: the English context lets readers infer the Spanish meaning.",
    "independentAnswer": "D",
    "keyAtReview": "D",
    "breakdown": [
      {
        "role": "Challenge",
        "anchor": "Spanish phrases in an English story",
        "meaning": "Readers may not know those expressions."
      },
      {
        "role": "Clue",
        "anchor": "Surrounding English makes reading easy",
        "meaning": "The context must provide access to meaning rather than obscure it."
      },
      {
        "role": "Required action",
        "anchor": "Context hints at meaning",
        "meaning": "Suggests can describe an implication conveyed by surrounding words."
      }
    ],
    "prediction": "Predict “hints at” or “indicates”: the English context lets readers infer the Spanish meaning.",
    "reason": "D: The English context lets readers infer the Spanish expressions’ meanings. It therefore “suggests” those meanings, rather than losing, buying, or suspecting them.",
    "visual": null,
    "distractors": {
      "A": {
        "tag": "Reverses the effect",
        "appeal": "Loses concerns meaning, which is the topic.",
        "error": "Losing the meaning would obstruct understanding, contradicting the stated ease of reading."
      },
      "B": {
        "tag": "Wrong semantic action",
        "appeal": "Purchases is an ordinary verb that fits after a singular noun.",
        "error": "Buying cannot describe how surrounding text conveys the meaning of Spanish expressions."
      },
      "C": {
        "tag": "Unwarranted uncertainty",
        "appeal": "Suspects can mean thinking something may be true.",
        "error": "The English context supplies clues; it is not a person doubting or conjecturing about a meaning."
      }
    },
    "tempting": "C",
    "strategy": {
      "name": "Predict the relation before naming the word",
      "steps": [
        "Translate the local clue into a simple meaning before looking at options.",
        "Substitute each candidate in the full sentence; test the relation and grammatical fit, not familiarity."
      ],
      "transfer": "A plausible topic word still fails if it changes the relationship."
    },
    "trim": "Spanish phrases + surrounding English → suggested meaning → story remains accessible.",
    "teacher": {
      "method": "Build the labeled chain: Spanish phrases in an English story → Surrounding English makes reading easy → Context hints at meaning. Then ask students to predict the required relationship before revealing choices.",
      "misconception": "Suspects can mean thinking something may be true. The English context supplies clues; it is not a person doubting or conjecturing about a meaning.",
      "prompt": "If the context lost the meaning, would the “so” clause about easy reading still follow?",
      "check": "Ask students to reject C by identifying its exact failed condition, then explain the deciding evidence for D."
    },
    "correctEvidence": "Context hints at meaning — Suggests can describe an implication conveyed by surrounding words.",
    "reviewStatus": "reviewed",
    "reviewNote": "The stored passage spells the author’s surname “C isneros.” This appears to be a transcription artifact. The original question data are unchanged during this explanation upgrade.",
    "sourceSnapshotHash": "5d1cb2da94d491e56965f0c73dcee9e8bfd4e7182520c90ef5b4f8b29255f9d3"
  },
  "m1q3": {
    "title": "An independent streak shown through behavior",
    "domain": "Craft and Structure",
    "skill": "Words in Context",
    "pattern": "Contextual sense of demonstrated",
    "task": "Predict “showed” or “displayed” an independent streak through their actions.",
    "independentAnswer": "B",
    "keyAtReview": "B",
    "breakdown": [
      {
        "role": "Claim",
        "anchor": "Family members demonstrated independence",
        "meaning": "The target word describes a quality made visible in behavior."
      },
      {
        "role": "Illustration",
        "anchor": "They worked hard but bucked convention",
        "meaning": "Their actions show the independent temperament."
      },
      {
        "role": "Meaning",
        "anchor": "Displayed or exhibited",
        "meaning": "This is showing a trait, rather than defining or proving a proposition."
      }
    ],
    "prediction": "Predict “showed” or “displayed” an independent streak through their actions.",
    "reason": "B: The family members showed an independent temperament through their behavior. “Exhibited” means displayed; “protested” would require opposition to a particular issue.",
    "visual": null,
    "distractors": {
      "A": {
        "tag": "Definition mistaken for display",
        "appeal": "Defined can mean making something clear.",
        "error": "The relatives do not give a definition of independence; their actions exhibit it."
      },
      "C": {
        "tag": "Proof sense in the wrong context",
        "appeal": "Confirmed is a plausible synonym for demonstrated when testing a claim.",
        "error": "Here the object is a temperament the people display, not a hypothesis whose truth they establish."
      },
      "D": {
        "tag": "A familiar alternative sense",
        "appeal": "Protested recalls public demonstrations and bucking convention.",
        "error": "Demonstrated an independent streak means showing a trait, not protesting that trait."
      }
    },
    "tempting": "C",
    "strategy": {
      "name": "Predict the relation before naming the word",
      "steps": [
        "Translate the local clue into a simple meaning before looking at options.",
        "Substitute each candidate in the full sentence; test the relation and grammatical fit, not familiarity."
      ],
      "transfer": "A plausible topic word still fails if it changes the relationship."
    },
    "trim": "Family behavior → independence displayed → demonstrated = exhibited.",
    "teacher": {
      "method": "Build the labeled chain: Family members demonstrated independence → They worked hard but bucked convention → Displayed or exhibited. Then ask students to predict the required relationship before revealing choices.",
      "misconception": "Confirmed is a plausible synonym for demonstrated when testing a claim. Here the object is a temperament the people display, not a hypothesis whose truth they establish.",
      "prompt": "What is the grammatical object of demonstrated: a claim to prove, or a trait to display?",
      "check": "Ask students to reject C by identifying its exact failed condition, then explain the deciding evidence for B."
    },
    "correctEvidence": "Displayed or exhibited — This is showing a trait, rather than defining or proving a proposition.",
    "reviewStatus": "reviewed",
    "sourceSnapshotHash": "93b5f0f66fddcb1da10b1f0e3123bb29e5c68d5bda12e29948504166a2b76863"
  },
  "m1q4": {
    "title": "The surprise is how much carbon is recycled",
    "domain": "Craft and Structure",
    "skill": "Words in Context",
    "pattern": "Restate a process described after the blank",
    "task": "Predict “reuse”: the same carbon is produced, reabsorbed and used in photosynthesis.",
    "independentAnswer": "A",
    "keyAtReview": "A",
    "breakdown": [
      {
        "role": "Expectation",
        "anchor": "Some internal carbon recycling expected",
        "meaning": "The action is expected; its extent surprises researchers."
      },
      {
        "role": "Mechanism",
        "anchor": "Algae reabsorb CO₂ they produced",
        "meaning": "Previously released carbon is used again."
      },
      {
        "role": "Extent",
        "anchor": "Nearly 40% harnessed for photosynthesis",
        "meaning": "This quantifies reuse rather than introducing a new process."
      }
    ],
    "prediction": "Predict “reuse”: the same carbon is produced, reabsorbed and used in photosynthesis.",
    "reason": "A: The algae reabsorb carbon dioxide already produced during calcification. That is reuse, which also restates “internal carbon recycling.” The surprise concerns its extent, not its existence.",
    "visual": null,
    "distractors": {
      "B": {
        "tag": "Input confused with recycling",
        "appeal": "Supply relates to the carbon available for photosynthesis.",
        "error": "The passage emphasizes using carbon again, not a source supplying new carbon."
      },
      "C": {
        "tag": "Similarity without repetition",
        "appeal": "Imitation implies copying, which can resemble doing something again.",
        "error": "No algae copy another process; actual carbon dioxide is reabsorbed."
      },
      "D": {
        "tag": "Researchers’ action substituted",
        "appeal": "Examination fits a passage about scientists.",
        "error": "The blank describes what algae do to carbon, not what researchers do when studying it."
      }
    },
    "tempting": "B",
    "strategy": {
      "name": "Predict the relation before naming the word",
      "steps": [
        "Translate the local clue into a simple meaning before looking at options.",
        "Substitute each candidate in the full sentence; test the relation and grammatical fit, not familiarity."
      ],
      "transfer": "A plausible topic word still fails if it changes the relationship."
    },
    "trim": "Calcification releases CO₂ → algae reabsorb 40% → photosynthesis; recycling = reuse.",
    "teacher": {
      "method": "Build the labeled chain: Some internal carbon recycling expected → Algae reabsorb CO₂ they produced → Nearly 40% harnessed for photosynthesis. Then ask students to predict the required relationship before revealing choices.",
      "misconception": "Supply relates to the carbon available for photosynthesis. The passage emphasizes using carbon again, not a source supplying new carbon.",
      "prompt": "Why does “reabsorb” narrow the meaning beyond simply obtaining a carbon supply?",
      "check": "Ask students to reject B by identifying its exact failed condition, then explain the deciding evidence for A."
    },
    "correctEvidence": "Nearly 40% harnessed for photosynthesis — This quantifies reuse rather than introducing a new process.",
    "reviewStatus": "reviewed",
    "sourceSnapshotHash": "fe66fc4de0a57f6038240e6f4f3d61af6261fa4a2b60dd171bd840a1f48f6fc2"
  },
  "m1q5": {
    "title": "Numerous sources establish research rigor",
    "domain": "Craft and Structure",
    "skill": "Words in Context",
    "pattern": "Infer an abstract quality from a concrete explanation",
    "task": "Predict “thoroughness” or “care”: multiple sources were consulted to ensure accuracy.",
    "independentAnswer": "C",
    "keyAtReview": "C",
    "breakdown": [
      {
        "role": "Evaluation",
        "anchor": "Displays notable for research quality",
        "meaning": "The blank names the quality to be explained."
      },
      {
        "role": "Evidence",
        "anchor": "Staff consulted numerous sources",
        "meaning": "Shows thoroughness rather than the age or fame of the work."
      },
      {
        "role": "Purpose",
        "anchor": "Ensure accurate displays",
        "meaning": "Accuracy checking supports careful, rigorous investigation."
      }
    ],
    "prediction": "Predict “thoroughness” or “care”: multiple sources were consulted to ensure accuracy.",
    "reason": "C: Consulting numerous sources to ensure accuracy shows thorough, careful research: rigor. Neither novelty nor obscurity follows from the evidence, and shallowness contradicts it.",
    "visual": null,
    "distractors": {
      "A": {
        "tag": "Newness substituted for quality",
        "appeal": "Novelty sounds like praise for impressive museum research.",
        "error": "Nothing says the research is new; numerous sources and accuracy show rigor, not originality."
      },
      "B": {
        "tag": "Recognition not established",
        "appeal": "Obscurity concerns how well research is known.",
        "error": "Consulting many sources does not show that the research is little known."
      },
      "D": {
        "tag": "Opposite evaluation",
        "appeal": "Shallowness is also a quality of research.",
        "error": "Thorough sourcing to ensure accuracy contradicts superficial investigation."
      }
    },
    "tempting": "A",
    "strategy": {
      "name": "Predict the relation before naming the word",
      "steps": [
        "Translate the local clue into a simple meaning before looking at options.",
        "Substitute each candidate in the full sentence; test the relation and grammatical fit, not familiarity."
      ],
      "transfer": "A plausible topic word still fails if it changes the relationship."
    },
    "trim": "Numerous sources + accuracy checks → rigorous research → credible dinosaur displays.",
    "teacher": {
      "method": "Build the labeled chain: Displays notable for research quality → Staff consulted numerous sources → Ensure accurate displays. Then ask students to predict the required relationship before revealing choices.",
      "misconception": "Novelty sounds like praise for impressive museum research. Nothing says the research is new; numerous sources and accuracy show rigor, not originality.",
      "prompt": "Does the text tell us how new the research is, or how carefully it was checked?",
      "check": "Ask students to reject A by identifying its exact failed condition, then explain the deciding evidence for C."
    },
    "correctEvidence": "Ensure accurate displays — Accuracy checking supports careful, rigorous investigation.",
    "reviewStatus": "reviewed",
    "sourceSnapshotHash": "c76e4730866ce9fe351d56eb5e826035116e19b8e4a4379e68e0a43e9f1ffb23"
  },
  "m1q6": {
    "title": "An introduction supported by an outdoor example",
    "domain": "Craft and Structure",
    "skill": "Text Structure and Purpose",
    "pattern": "Informative overview, not advocacy",
    "task": "Predict an overview of land art: inspiration, outdoor practice and a representative example.",
    "independentAnswer": "D",
    "keyAtReview": "D",
    "breakdown": [
      {
        "role": "Origin",
        "anchor": "Nazca lines inspired land art",
        "meaning": "Provides background for the movement."
      },
      {
        "role": "Definition",
        "anchor": "Artists make outdoor works",
        "meaning": "Explains its distinguishing practice."
      },
      {
        "role": "Example",
        "anchor": "Oppenheim made tree-ring lines in ice",
        "meaning": "Illustrates that practice rather than introducing a new central topic."
      }
    ],
    "prediction": "Predict an overview of land art: inspiration, outdoor practice and a representative example.",
    "reason": "D: The passage introduces land art, names an ancient inspiration, and supplies Oppenheim’s outdoor artwork as an example. It makes no argument about galleries or the benefits of an artistic career.",
    "visual": {
      "kind": "logic",
      "caption": "Conceptual teaching map — summarizes the supplied reasoning; no source data are redrawn.",
      "nodes": [
        {
          "label": "Origin",
          "text": "Nazca lines inspired land art"
        },
        {
          "label": "Definition",
          "text": "Artists make outdoor works"
        },
        {
          "label": "Example",
          "text": "Oppenheim made tree-ring lines in ice"
        }
      ],
      "contrast": "Nazca lines inspire land art → outdoor works → Oppenheim’s ice rings illustrate movement."
    },
    "distractors": {
      "A": {
        "tag": "A general artist topic",
        "appeal": "An artist and a creative work appear in the passage.",
        "error": "No personal or professional benefits of being an artist are discussed."
      },
      "B": {
        "tag": "Direction reversed",
        "appeal": "The location of art outdoors is central.",
        "error": "The text describes outdoor art without arguing against it."
      },
      "C": {
        "tag": "Background detail promoted",
        "appeal": "The 1960s appear as the movement’s starting period.",
        "error": "The text neither discusses galleries nor measures their popularity."
      }
    },
    "tempting": "C",
    "strategy": {
      "name": "Separate the paragraph’s job from one supporting detail",
      "steps": [
        "Label the opening, example and final claim by function.",
        "Choose the purpose that covers their relationship without inventing history, advocacy or a new subject."
      ],
      "transfer": "An example explains the main purpose; it is not automatically the purpose itself."
    },
    "trim": "Nazca lines inspire land art → outdoor works → Oppenheim’s ice rings illustrate movement.",
    "teacher": {
      "method": "Build the labeled chain: Nazca lines inspired land art → Artists make outdoor works → Oppenheim made tree-ring lines in ice. Then ask students to predict the required relationship before revealing choices.",
      "misconception": "The 1960s appear as the movement’s starting period. The text neither discusses galleries nor measures their popularity.",
      "prompt": "What job does the ice-ring example do for the preceding definition?",
      "check": "Ask students to reject C by identifying its exact failed condition, then explain the deciding evidence for D."
    },
    "correctEvidence": "Oppenheim made tree-ring lines in ice — Illustrates that practice rather than introducing a new central topic.",
    "reviewStatus": "reviewed",
    "sourceSnapshotHash": "ad975b354f3cff5394e6e086b7ad1bfc691b181cda11270c1914413ed5aa1300"
  },
  "m1q7": {
    "title": "Filmmaking choices reinforce themes of home",
    "domain": "Craft and Structure",
    "skill": "Text Structure and Purpose",
    "pattern": "Methods → thematic effect",
    "task": "Predict a purpose connecting Zhao’s production decisions with the films’ themes and emotional effect.",
    "independentAnswer": "D",
    "keyAtReview": "D",
    "breakdown": [
      {
        "role": "Methods",
        "anchor": "Real events and local nonprofessional actors",
        "meaning": "Specifies choices that make fictional films feel personally grounded."
      },
      {
        "role": "Participation",
        "anchor": "Actors put themselves into their roles",
        "meaning": "Deepens the connection between performance and lived place."
      },
      {
        "role": "Effect",
        "anchor": "Resonance in themes of place and home",
        "meaning": "Explains why the filmmaking approach matters."
      }
    ],
    "prediction": "Predict a purpose connecting Zhao’s production decisions with the films’ themes and emotional effect.",
    "reason": "D: Real events, local nonprofessional actors, and personal contributions strengthen Zhao’s themes of place and home. The text connects filmmaking decisions to thematic impact, without tracing career changes or calling the films documentaries.",
    "visual": {
      "kind": "logic",
      "caption": "Conceptual teaching map — summarizes the supplied reasoning; no source data are redrawn.",
      "nodes": [
        {
          "label": "Methods",
          "text": "Real events and local nonprofessional actors"
        },
        {
          "label": "Participation",
          "text": "Actors put themselves into their roles"
        },
        {
          "label": "Effect",
          "text": "Resonance in themes of place and home"
        }
      ],
      "contrast": "Real events + local actors + personal experience → stronger themes of place, home, staying/leaving."
    },
    "distractors": {
      "A": {
        "tag": "Invented career timeline",
        "appeal": "Several kinds of actors and settings are mentioned.",
        "error": "These examples do not establish changes across stages of Zhao’s career."
      },
      "B": {
        "tag": "Style confused with biography",
        "appeal": "Documentary-like describes the style explicitly.",
        "error": "The text never states that Zhao has a background in documentary filmmaking or derives her style from that career history."
      },
      "C": {
        "tag": "Concession ignored",
        "appeal": "Real events and nonprofessional actors resemble documentary methods.",
        "error": "The opening explicitly calls the films fictional; the purpose is not to reclassify them as documentaries."
      }
    },
    "tempting": "B",
    "strategy": {
      "name": "Separate the paragraph’s job from one supporting detail",
      "steps": [
        "Label the opening, example and final claim by function.",
        "Choose the purpose that covers their relationship without inventing history, advocacy or a new subject."
      ],
      "transfer": "An example explains the main purpose; it is not automatically the purpose itself."
    },
    "trim": "Real events + local actors + personal experience → stronger themes of place, home, staying/leaving.",
    "teacher": {
      "method": "Build the labeled chain: Real events and local nonprofessional actors → Actors put themselves into their roles → Resonance in themes of place and home. Then ask students to predict the required relationship before revealing choices.",
      "misconception": "Documentary-like describes the style explicitly. The text never states that Zhao has a background in documentary filmmaking or derives her style from that career history.",
      "prompt": "Does documentary-like describe a film’s style or prove the director’s earlier career history?",
      "check": "Ask students to reject B by identifying its exact failed condition, then explain the deciding evidence for D."
    },
    "correctEvidence": "Resonance in themes of place and home — Explains why the filmmaking approach matters.",
    "reviewStatus": "reviewed",
    "sourceSnapshotHash": "a8584609f21c8951fdffce312d5783dabf8e8a2c1ccccb516c0093a6603952c9"
  },
  "m1q8": {
    "title": "A mitigation strategy has an unintended side effect",
    "domain": "Craft and Structure",
    "skill": "Text Structure and Purpose",
    "pattern": "Approach → complication → implication",
    "task": "Predict three moves: methane-reduction approach, unintended N₂O drawback, then a design implication.",
    "independentAnswer": "B",
    "keyAtReview": "B",
    "breakdown": [
      {
        "role": "Approach",
        "anchor": "Reduce methane emissions",
        "meaning": "States the widely used climate strategy."
      },
      {
        "role": "Complication",
        "anchor": "Microbes may produce more nitrous oxide",
        "meaning": "A biological interaction can offset part of the gain."
      },
      {
        "role": "Implication",
        "anchor": "Consider interactions when designing mitigation",
        "meaning": "Calls for a more complete assessment, not an entirely different method."
      }
    ],
    "prediction": "Predict three moves: methane-reduction approach, unintended N₂O drawback, then a design implication.",
    "reason": "B: The text moves from reducing methane, to possible increased nitrous oxide production, to the need to consider microbial interactions. It identifies a drawback and its implication, without replacing methane mitigation with another strategy.",
    "visual": {
      "kind": "logic",
      "caption": "Conceptual teaching map — summarizes the supplied reasoning; no source data are redrawn.",
      "nodes": [
        {
          "label": "Approach",
          "text": "Reduce methane emissions"
        },
        {
          "label": "Complication",
          "text": "Microbes may produce more nitrous oxide"
        },
        {
          "label": "Implication",
          "text": "Consider interactions when designing mitigation"
        }
      ],
      "contrast": "CH₄ reduction → possible N₂O increase → offset gains → consider microbial interactions."
    },
    "distractors": {
      "A": {
        "tag": "Escalation invented",
        "appeal": "The passage addresses an environmental challenge and warns of a drawback.",
        "error": "It does not show the challenge intensifying over time; that invented middle move breaks the structural match."
      },
      "C": {
        "tag": "Wrong sequence and exaggerated tone",
        "appeal": "A strategy and a caution both appear.",
        "error": "The passage first names the approach, then its downside; it does not end by admonishing users for ignorance."
      },
      "D": {
        "tag": "New alternative invented",
        "appeal": "A drawback could suggest the need to change strategy.",
        "error": "The ending recommends accounting for interactions within mitigation, not an overlooked alternative method."
      }
    },
    "tempting": "D",
    "strategy": {
      "name": "Describe moves in order",
      "steps": [
        "Reduce each major sentence to its argumentative job.",
        "Match every move, in sequence; reject a choice that gets the opening right but invents the ending."
      ],
      "transfer": "A description of the topic is weaker than an accurate description of how the argument develops."
    },
    "trim": "CH₄ reduction → possible N₂O increase → offset gains → consider microbial interactions.",
    "teacher": {
      "method": "Build the labeled chain: Reduce methane emissions → Microbes may produce more nitrous oxide → Consider interactions when designing mitigation. Then ask students to predict the required relationship before revealing choices.",
      "misconception": "A drawback could suggest the need to change strategy. The ending recommends accounting for interactions within mitigation, not an overlooked alternative method.",
      "prompt": "What is actually proposed at the end: another mitigation method, or a broader evaluation of the existing one?",
      "check": "Ask students to reject D by identifying its exact failed condition, then explain the deciding evidence for B."
    },
    "correctEvidence": "Consider interactions when designing mitigation — Calls for a more complete assessment, not an entirely different method.",
    "reviewStatus": "reviewed",
    "sourceSnapshotHash": "92e56129e52c1b86bff34b1f306b9c37aab6be5bc2080498890706460aeb4f14"
  },
  "m1q9": {
    "title": "Definition, example and significance share one topic",
    "domain": "Information and Ideas",
    "skill": "Central Ideas and Details",
    "pattern": "Topic recognition across sentence functions",
    "task": "Predict the shared umbrella topic, debut novels, rather than a participant or a benefit mentioned once.",
    "independentAnswer": "A",
    "keyAtReview": "A",
    "breakdown": [
      {
        "role": "Definition",
        "anchor": "A debut novel is an author’s first book",
        "meaning": "Names the category under discussion."
      },
      {
        "role": "Example",
        "anchor": "Freak the Mighty, published in 1993",
        "meaning": "Supplies one member of that category."
      },
      {
        "role": "Significance",
        "anchor": "New literary voices interest critics and readers",
        "meaning": "Explains why the category attracts attention."
      }
    ],
    "prediction": "Predict the shared umbrella topic, debut novels, rather than a participant or a benefit mentioned once.",
    "reason": "A: Definition, example, and reader interest all concern debut novels. Literary critics and publishing are supporting details, not the passage’s organizing topic.",
    "visual": null,
    "distractors": {
      "B": {
        "tag": "A participant becomes the topic",
        "appeal": "Literary critics are explicitly mentioned.",
        "error": "They appear as people interested in debut novels, not as the subject of a discussion of famous critics."
      },
      "C": {
        "tag": "Broadens beyond the category",
        "appeal": "The passage explains why readers find these books interesting.",
        "error": "It does not survey the general benefits of reading."
      },
      "D": {
        "tag": "A related industry inserted",
        "appeal": "Publication connects novels with the publishing industry.",
        "error": "No publishing careers, job duties or professional paths are described."
      }
    },
    "tempting": "B",
    "strategy": {
      "name": "Match subject, central claim and scope",
      "steps": [
        "State the repeated topic and the claim connecting the supporting details.",
        "Reject an answer that substitutes one example, adds an unsupported cause, or broadens beyond the passage."
      ],
      "transfer": "A central idea must explain why the details belong together."
    },
    "trim": "First published novel → Freak the Mighty example → interest in new literary voices.",
    "teacher": {
      "method": "Build the labeled chain: A debut novel is an author’s first book → Freak the Mighty, published in 1993 → New literary voices interest critics and readers. Then ask students to predict the required relationship before revealing choices.",
      "misconception": "Literary critics are explicitly mentioned. They appear as people interested in debut novels, not as the subject of a discussion of famous critics.",
      "prompt": "Which answer covers the definition, Philbrick’s example and the final sentence together?",
      "check": "Ask students to reject B by identifying its exact failed condition, then explain the deciding evidence for A."
    },
    "correctEvidence": "New literary voices interest critics and readers — Explains why the category attracts attention.",
    "reviewStatus": "reviewed",
    "sourceSnapshotHash": "a27a83e81b6416c061771adf58519a69df2bc63ca99497fb59f8a91ad796d5e7"
  },
  "m1q10": {
    "title": "Examples establish Peeters’s influence on still life",
    "domain": "Information and Ideas",
    "skill": "Central Ideas and Details",
    "pattern": "Central claim supported by historical context",
    "task": "Predict a main idea about Peeters’s importance to still-life painting, supported by the circle of influence.",
    "independentAnswer": "A",
    "keyAtReview": "A",
    "breakdown": [
      {
        "role": "Claim",
        "anchor": "Peeters played a crucial role",
        "meaning": "The opening states her significance to still-life painting."
      },
      {
        "role": "Context",
        "anchor": "Historical paintings then preferred",
        "meaning": "Makes her choice of subjects distinctive."
      },
      {
        "role": "Influence",
        "anchor": "Similar painters called circle of Peeters",
        "meaning": "Provides evidence that her impact spread across the genre."
      }
    ],
    "prediction": "Predict a main idea about Peeters’s importance to still-life painting, supported by the circle of influence.",
    "reason": "A: Peeters’s choice of still-life subjects and the subsequent “circle of Peeters” show her influence on the genre. The text does not credit her with inventing its name or working across multiple genres.",
    "visual": null,
    "distractors": {
      "B": {
        "tag": "Plural subjects mistaken for genres",
        "appeal": "Food, flowers, fish and game are different subjects.",
        "error": "They are all presented as still-life subjects; the text does not establish contributions to multiple genres."
      },
      "C": {
        "tag": "Absence of a name misread as coinage",
        "appeal": "The passage says her language lacked a term for the genre.",
        "error": "It never says she introduced that term to Europe."
      },
      "D": {
        "tag": "Circle misread as disputed authorship",
        "appeal": "The phrase circle of Peeters refers to similar painters.",
        "error": "Influence on other artists does not imply that works attributed to her were actually theirs."
      }
    },
    "tempting": "D",
    "strategy": {
      "name": "Match subject, central claim and scope",
      "steps": [
        "State the repeated topic and the claim connecting the supporting details.",
        "Reject an answer that substitutes one example, adds an unsupported cause, or broadens beyond the passage."
      ],
      "transfer": "A central idea must explain why the details belong together."
    },
    "trim": "Unfavored genre → Peeters paints still lifes → widespread influence → important developer.",
    "teacher": {
      "method": "Build the labeled chain: Peeters played a crucial role → Historical paintings then preferred → Similar painters called circle of Peeters. Then ask students to predict the required relationship before revealing choices.",
      "misconception": "The phrase circle of Peeters refers to similar painters. Influence on other artists does not imply that works attributed to her were actually theirs.",
      "prompt": "Does “circle of Peeters” establish influence, disputed attribution, or both?",
      "check": "Ask students to reject D by identifying its exact failed condition, then explain the deciding evidence for A."
    },
    "correctEvidence": "Similar painters called circle of Peeters — Provides evidence that her impact spread across the genre.",
    "reviewStatus": "reviewed",
    "sourceSnapshotHash": "a3674de01c0cb93488a8cbeda71ffc8845b1625bb8e34589d5c0b13447079fb8"
  },
  "m1q11": {
    "title": "The quotation must show power and tenderness",
    "domain": "Information and Ideas",
    "skill": "Command of Evidence · Textual",
    "pattern": "Support both halves of a compound claim",
    "task": "Predict a quotation that explicitly combines strength with delicacy; a reference to strength alone is incomplete.",
    "independentAnswer": "D",
    "keyAtReview": "D",
    "breakdown": [
      {
        "role": "Target",
        "anchor": "Joe combines power AND tenderness",
        "meaning": "Both traits must be supported, not just physical strength."
      },
      {
        "role": "Image",
        "anchor": "Steam-hammer can crush a man",
        "meaning": "Explicitly demonstrates destructive power."
      },
      {
        "role": "Contrast",
        "anchor": "Can also pat an eggshell",
        "meaning": "Pairs that power with gentleness in the same description."
      }
    ],
    "prediction": "Predict a quotation that explicitly combines strength with delicacy; a reference to strength alone is incomplete.",
    "reason": "D: The steam-hammer comparison explicitly combines the power to crush with the delicacy to touch an eggshell. The other quotations show appearance, movement, or strength without the required gentleness. The source’s “uncle” wording is retained for review.",
    "visual": {
      "kind": "logic",
      "caption": "Conceptual teaching map — summarizes the supplied reasoning; no source data are redrawn.",
      "nodes": [
        {
          "label": "Target",
          "text": "Joe combines power AND tenderness"
        },
        {
          "label": "Image",
          "text": "Steam-hammer can crush a man"
        },
        {
          "label": "Contrast",
          "text": "Can also pat an eggshell"
        }
      ],
      "contrast": "Crush a man ↔ pat an eggshell → power + tenderness in one comparison."
    },
    "distractors": {
      "A": {
        "tag": "Appearance substitutes for the traits",
        "appeal": "Blacksmith and well-knit suggest a strong person.",
        "error": "The contrast concerns work clothes and holiday clothes, not tenderness."
      },
      "B": {
        "tag": "Carefulness is overread",
        "appeal": "Weighing a hat carefully and walking on tiptoe can suggest delicacy.",
        "error": "The quoted behavior does not directly establish both great power and gentleness."
      },
      "C": {
        "tag": "Only half the target",
        "appeal": "Health and strength directly match the power requirement.",
        "error": "Nothing in the quotation supports tenderness; one matching trait is insufficient."
      }
    },
    "tempting": "C",
    "strategy": {
      "name": "Test every part of the exact claim",
      "steps": [
        "Turn the claim into separate conditions the evidence must satisfy.",
        "Compare each candidate with those conditions; shared subject matter alone establishes no support."
      ],
      "transfer": "Evidence for half a compound claim is not enough."
    },
    "trim": "Crush a man ↔ pat an eggshell → power + tenderness in one comparison.",
    "teacher": {
      "method": "Build the labeled chain: Joe combines power AND tenderness → Steam-hammer can crush a man → Can also pat an eggshell. Then ask students to predict the required relationship before revealing choices.",
      "misconception": "Health and strength directly match the power requirement. Nothing in the quotation supports tenderness; one matching trait is insufficient.",
      "prompt": "Which two different capabilities does the steam-hammer image combine?",
      "check": "Ask students to reject C by identifying its exact failed condition, then explain the deciding evidence for D."
    },
    "correctEvidence": "Can also pat an eggshell — Pairs that power with gentleness in the same description.",
    "reviewStatus": "reviewed",
    "sourceSnapshotHash": "ac49aa99ced423c0849d014b3443a722e918a8afd1ce71347315938b6084ee5e"
  },
  "m1q12": {
    "title": "Absent means exactly zero in the correct series",
    "domain": "Information and Ideas",
    "skill": "Command of Evidence · Quantitative",
    "pattern": "Series–month intersection with a zero condition",
    "task": "Find a zero-valued species–month pair. For a choice naming two months, both plotted values must be zero.",
    "independentAnswer": "B",
    "keyAtReview": "B",
    "breakdown": [
      {
        "role": "Condition",
        "anchor": "Not even one fish observed",
        "meaning": "Requires a point at zero, not merely a low count."
      },
      {
        "role": "Series",
        "anchor": "Striated rockskipper = dotted circles",
        "meaning": "Identifies the legend marker needed before reading coordinates."
      },
      {
        "role": "Read-off",
        "anchor": "January 0 and April 0",
        "meaning": "Both named months satisfy the required absence condition."
      }
    ],
    "prediction": "Find a zero-valued species–month pair. For a choice naming two months, both plotted values must be zero.",
    "reason": "B: The striated rockskipper’s dotted line with circle markers is at zero in January and April. The other choices identify a species-month combination whose plotted population is above zero.",
    "visual": {
      "kind": "evidence-table",
      "caption": "Conceptual teaching map — summarizes the supplied reasoning; no source data are redrawn.",
      "nodes": [
        {
          "label": "Condition",
          "text": "Not even one fish observed"
        },
        {
          "label": "Series",
          "text": "Striated rockskipper = dotted circles"
        },
        {
          "label": "Read-off",
          "text": "January 0 and April 0"
        }
      ],
      "contrast": "Rockskipper dotted circles → January 0 + April 0 → absent in both months."
    },
    "distractors": {
      "A": {
        "tag": "A low-ish population mistaken for absence",
        "appeal": "Barred flagtail is one of the named graph series.",
        "error": "Its January square lies above zero, so at least one was observed."
      },
      "C": {
        "tag": "Correct species but wrong coordinate",
        "appeal": "The choice gives a valid month and species from the graph.",
        "error": "The October barred-flagtail square is above zero; the sentence demands complete absence."
      },
      "D": {
        "tag": "A prominent series misidentified",
        "appeal": "Combtooth blenny has a sharp drop after January.",
        "error": "Its January triangle is near the top of the graph, not at zero; later decline cannot establish January absence."
      }
    },
    "tempting": "A",
    "strategy": {
      "name": "Match label, coordinate and required condition",
      "steps": [
        "Translate the claim into a concrete test such as zero, greater than, or change over time.",
        "Find the named series and coordinate before comparing values; verify every time or group named."
      ],
      "transfer": "Do not replace “absent” with “small,” or a range with an invented exact value."
    },
    "trim": "Rockskipper dotted circles → January 0 + April 0 → absent in both months.",
    "teacher": {
      "method": "Build the labeled chain: Not even one fish observed → Striated rockskipper = dotted circles → January 0 and April 0. Then ask students to predict the required relationship before revealing choices.",
      "misconception": "Barred flagtail is one of the named graph series. Its January square lies above zero, so at least one was observed.",
      "prompt": "Can “not even one” be completed with a small positive value? Point to both rockskipper zeros.",
      "check": "Ask students to reject A by identifying its exact failed condition, then explain the deciding evidence for B."
    },
    "correctEvidence": "January 0 and April 0 — Both named months satisfy the required absence condition.",
    "reviewStatus": "reviewed",
    "sourceSnapshotHash": "8b16e0776b6c36353d56df36c575ec9acf9d722fba0bb7cb525833fccda32aa5"
  },
  "m1q13": {
    "title": "Correct answers may come from a contextual cue",
    "domain": "Information and Ideas",
    "skill": "Command of Evidence · Textual",
    "pattern": "Support an alternative explanation for observed success",
    "task": "Predict evidence that the answer was inferable from a cue outside the gesture itself, such as visible food.",
    "independentAnswer": "A",
    "keyAtReview": "A",
    "breakdown": [
      {
        "role": "Finding",
        "anchor": "Participants sometimes identify ape gestures",
        "meaning": "Establishes success but not what information produced it."
      },
      {
        "role": "Concern",
        "anchor": "Video context may help them answer",
        "meaning": "The underlined claim questions whether gesture knowledge alone explains performance."
      },
      {
        "role": "Discriminating cue",
        "anchor": "Food visible during food requests",
        "meaning": "A visible target could reveal the answer without understanding the gesture."
      }
    ],
    "prediction": "Predict evidence that the answer was inferable from a cue outside the gesture itself, such as visible food.",
    "reason": "A: Visible food could let participants infer “food request” without understanding the gesture itself. This supports the concern about extra context. Muted, blurred videos with correct responses would instead weaken that concern.",
    "visual": {
      "kind": "logic",
      "caption": "Conceptual teaching map — summarizes the supplied reasoning; no source data are redrawn.",
      "nodes": [
        {
          "label": "Finding",
          "text": "Participants sometimes identify ape gestures"
        },
        {
          "label": "Concern",
          "text": "Video context may help them answer"
        },
        {
          "label": "Discriminating cue",
          "text": "Food visible during food requests"
        }
      ],
      "contrast": "Visible food + correct food-request answer → context cue; gesture understanding remains uncertain."
    },
    "distractors": {
      "B": {
        "tag": "A comparison that sounds experimental",
        "appeal": "It compares videos with and without sound.",
        "error": "Equal success rates provide no positive evidence that sound supplied answers, and do not establish use of visual context either."
      },
      "C": {
        "tag": "Success confused with its cause",
        "appeal": "Performance above chance confirms participants did not simply guess.",
        "error": "Above-chance success cannot distinguish gesture understanding from inference based on other video cues."
      },
      "D": {
        "tag": "Direction of support reversed",
        "appeal": "Muted, blurred videos isolate the gesture and appear scientifically strong.",
        "error": "Correct identification after contextual cues are removed weakens, rather than supports, the claim that context may account for success."
      }
    },
    "tempting": "C",
    "strategy": {
      "name": "Test every part of the exact claim",
      "steps": [
        "Turn the claim into separate conditions the evidence must satisfy.",
        "Compare each candidate with those conditions; shared subject matter alone establishes no support."
      ],
      "transfer": "Evidence for half a compound claim is not enough."
    },
    "trim": "Visible food + correct food-request answer → context cue; gesture understanding remains uncertain.",
    "teacher": {
      "method": "Build the labeled chain: Participants sometimes identify ape gestures → Video context may help them answer → Food visible during food requests. Then ask students to predict the required relationship before revealing choices.",
      "misconception": "Performance above chance confirms participants did not simply guess. Above-chance success cannot distinguish gesture understanding from inference based on other video cues.",
      "prompt": "Could someone answer above chance merely by seeing the food? What would that show about C?",
      "check": "Ask students to reject C by identifying its exact failed condition, then explain the deciding evidence for A."
    },
    "correctEvidence": "Food visible during food requests — A visible target could reveal the answer without understanding the gesture.",
    "reviewStatus": "reviewed",
    "sourceSnapshotHash": "a9550ea65b4ae17e236c1d0edf6f12c614c81fe012292dac55191e184504a525"
  },
  "m1q14": {
    "title": "Moisture loss creates room for oil",
    "domain": "Information and Ideas",
    "skill": "Inferences",
    "pattern": "Extend the supplied causal mechanism",
    "task": "Follow the described replacement mechanism: more water loss creates more opportunities for oil uptake, increasing fat content.",
    "independentAnswer": "C",
    "keyAtReview": "C",
    "breakdown": [
      {
        "role": "Cause",
        "anchor": "Water evaporates from crust",
        "meaning": "Removes moisture during frying."
      },
      {
        "role": "Mechanism",
        "anchor": "Empty spaces can fill with oil",
        "meaning": "Connects water loss with oil uptake."
      },
      {
        "role": "Consequence",
        "anchor": "More lost moisture → more absorbed fat",
        "meaning": "Completes the argument without inventing temperature or texture effects."
      }
    ],
    "prediction": "Follow the described replacement mechanism: more water loss creates more opportunities for oil uptake, increasing fat content.",
    "reason": "C: Evaporating water leaves spaces that oil fills. More moisture loss therefore permits greater oil uptake and higher final fat content. The passage gives no basis for a lower frying temperature.",
    "visual": {
      "kind": "logic",
      "caption": "Conceptual teaching map — summarizes the supplied reasoning; no source data are redrawn.",
      "nodes": [
        {
          "label": "Cause",
          "text": "Water evaporates from crust"
        },
        {
          "label": "Mechanism",
          "text": "Empty spaces can fill with oil"
        },
        {
          "label": "Consequence",
          "text": "More lost moisture → more absorbed fat"
        }
      ],
      "contrast": "Water evaporates → voids form → oil fills voids → moisture loss ↑, fat content ↑."
    },
    "distractors": {
      "A": {
        "tag": "A related cooking variable",
        "appeal": "Frying involves heat, and heat transfer is mentioned.",
        "error": "The mechanism does not say larger moisture loss requires a lower frying temperature."
      },
      "B": {
        "tag": "Texture substituted for fat",
        "appeal": "The crust is part of the described process.",
        "error": "No relationship between lost moisture and a softer final crust is established."
      },
      "D": {
        "tag": "Condition turned into a prediction",
        "appeal": "Permeability is explicitly necessary for continued water movement.",
        "error": "The passage does not state that greater moisture loss makes the crust lose permeability faster."
      }
    },
    "tempting": "D",
    "strategy": {
      "name": "Carry the stated relationship one step further",
      "steps": [
        "Connect only the facts and mechanism actually provided.",
        "Choose the smallest conclusion that follows; reject invented timing, quantities or causes."
      ],
      "transfer": "A plausible outside fact is not an inference unless the supplied premises license it."
    },
    "trim": "Water evaporates → voids form → oil fills voids → moisture loss ↑, fat content ↑.",
    "teacher": {
      "method": "Build the labeled chain: Water evaporates from crust → Empty spaces can fill with oil → More lost moisture → more absorbed fat. Then ask students to predict the required relationship before revealing choices.",
      "misconception": "Permeability is explicitly necessary for continued water movement. The passage does not state that greater moisture loss makes the crust lose permeability faster.",
      "prompt": "Is permeability a condition permitting the process, or a rate of closure the text has measured?",
      "check": "Ask students to reject D by identifying its exact failed condition, then explain the deciding evidence for C."
    },
    "correctEvidence": "More lost moisture → more absorbed fat — Completes the argument without inventing temperature or texture effects.",
    "reviewStatus": "reviewed",
    "sourceSnapshotHash": "5c8b3f0cf68f6055bc7c78ef0e4d59dd07ea765341a8fec8eeecf3ab2ae582f8"
  },
  "m1q15": {
    "title": "Introduced birds may replace a lost ecological function",
    "domain": "Information and Ideas",
    "skill": "Inferences",
    "pattern": "Functional replacement after native dispersers disappear",
    "task": "Predict a cautious conclusion about native plants relying on introduced birds for seed dispersal, not a new claim about historical abundance.",
    "independentAnswer": "D",
    "keyAtReview": "D",
    "breakdown": [
      {
        "role": "Need",
        "anchor": "Fruit seeds must reach new growing sites",
        "meaning": "Connects bird dispersal to plant populations."
      },
      {
        "role": "Loss",
        "anchor": "Native seed-dispersing birds extinct",
        "meaning": "Removes the former providers of that function."
      },
      {
        "role": "Replacement",
        "anchor": "Introduced birds now spread seeds",
        "meaning": "Supports possible current dependence on those birds."
      }
    ],
    "prediction": "Predict a cautious conclusion about native plants relying on introduced birds for seed dispersal, not a new claim about historical abundance.",
    "reason": "D: Native seed-dispersing birds are gone, while introduced birds now spread seeds. Native forest plants may consequently depend on introduced species for population maintenance; no claim about original establishment dates follows.",
    "visual": {
      "kind": "logic",
      "caption": "Conceptual teaching map — summarizes the supplied reasoning; no source data are redrawn.",
      "nodes": [
        {
          "label": "Need",
          "text": "Fruit seeds must reach new growing sites"
        },
        {
          "label": "Loss",
          "text": "Native seed-dispersing birds extinct"
        },
        {
          "label": "Replacement",
          "text": "Introduced birds now spread seeds"
        }
      ],
      "contrast": "Native dispersers extinct → introduced birds spread seeds → kawau survival may depend on newcomers."
    },
    "distractors": {
      "A": {
        "tag": "Timeline beyond the evidence",
        "appeal": "Extinction risk is stated in the opening.",
        "error": "The text never dates when the plants became close to extinction relative to introduced birds arriving."
      },
      "B": {
        "tag": "Arrival times conflated",
        "appeal": "Non-native birds arrived during the last 150 years.",
        "error": "That date does not establish when native plant species first colonized the island."
      },
      "C": {
        "tag": "Dispersal confused with production",
        "appeal": "The passage discusses fruit-eating birds and plant populations.",
        "error": "It gives no measurements of fruits produced per plant, now or before native birds disappeared."
      }
    },
    "tempting": "C",
    "strategy": {
      "name": "Carry the stated relationship one step further",
      "steps": [
        "Connect only the facts and mechanism actually provided.",
        "Choose the smallest conclusion that follows; reject invented timing, quantities or causes."
      ],
      "transfer": "A plausible outside fact is not an inference unless the supplied premises license it."
    },
    "trim": "Native dispersers extinct → introduced birds spread seeds → kawau survival may depend on newcomers.",
    "teacher": {
      "method": "Build the labeled chain: Fruit seeds must reach new growing sites → Native seed-dispersing birds extinct → Introduced birds now spread seeds. Then ask students to predict the required relationship before revealing choices.",
      "misconception": "The passage discusses fruit-eating birds and plant populations. It gives no measurements of fruits produced per plant, now or before native birds disappeared.",
      "prompt": "Does a bird dropping seeds change seed dispersal, prove fewer fruits are produced, or both?",
      "check": "Ask students to reject C by identifying its exact failed condition, then explain the deciding evidence for D."
    },
    "correctEvidence": "Introduced birds now spread seeds — Supports possible current dependence on those birds.",
    "reviewStatus": "reviewed",
    "sourceSnapshotHash": "166445db195647678e1e25cdbeb70d93564ea35653773f3f16de4ca278b17ffd"
  },
  "m1q16": {
    "title": "A concession still needs a declarative main clause",
    "domain": "Standard English Conventions",
    "skill": "Form, Structure, and Sense",
    "pattern": "Statement word order versus question inversion",
    "task": "Predict normal statement order, “the towns do have…,” with declarative punctuation.",
    "independentAnswer": "D",
    "keyAtReview": "D",
    "breakdown": [
      {
        "role": "Dependent clause",
        "anchor": "Though they are in different countries",
        "meaning": "Introduces a concession rather than a question."
      },
      {
        "role": "Main clause",
        "anchor": "The towns do have something in common",
        "meaning": "Uses subject before auxiliary and lexical verb."
      },
      {
        "role": "Sentence type",
        "anchor": "A factual statement followed by They",
        "meaning": "Requires a period, not a question mark."
      }
    ],
    "prediction": "Predict normal statement order, “the towns do have…,” with declarative punctuation.",
    "reason": "D: “Though” introduces a dependent clause, followed by the declarative statement that the towns “do have something in common.” Question inversion and a question mark are inappropriate because the sentence is not asking anything.",
    "visual": {
      "kind": "syntax",
      "caption": "Conceptual teaching map — summarizes the supplied reasoning; no source data are redrawn.",
      "nodes": [
        {
          "label": "Dependent clause",
          "text": "Though they are in different countries"
        },
        {
          "label": "Main clause",
          "text": "The towns do have something in common"
        },
        {
          "label": "Sentence type",
          "text": "A factual statement followed by They"
        }
      ],
      "contrast": "Though different countries → towns do have common feature. Declarative order + period."
    },
    "distractors": {
      "A": {
        "tag": "Correct word order, wrong boundary",
        "appeal": "Do have follows the subject correctly.",
        "error": "The question mark turns a factual concessive statement into a question without question syntax or intent."
      },
      "B": {
        "tag": "Main-clause inversion",
        "appeal": "Do they have is familiar English question syntax.",
        "error": "The subject towns is already supplied; adding they and inversion does not complete this declarative structure."
      },
      "C": {
        "tag": "A well-formed standalone question",
        "appeal": "Do they have…? would work as a separate direct question.",
        "error": "The supplied sentence is not arranged as that separate question: it already supplies the towns as its main subject."
      }
    },
    "tempting": "A",
    "strategy": {
      "name": "Locate the controlling structure",
      "steps": [
        "Strip away intervening modifiers and identify the controlling subject, verb or clause.",
        "Compare what each choice changes and restore the complete sentence to check that structure."
      ],
      "transfer": "A nearby plural noun or natural-sounding phrase does not determine the required form."
    },
    "trim": "Though different countries → towns do have common feature. Declarative order + period.",
    "teacher": {
      "method": "Build the labeled chain: Though they are in different countries → The towns do have something in common → A factual statement followed by They. Then ask students to predict the required relationship before revealing choices.",
      "misconception": "Do have follows the subject correctly. The question mark turns a factual concessive statement into a question without question syntax or intent.",
      "prompt": "Is the author asking whether the towns share something, or asserting that they do despite being in different countries?",
      "check": "Ask students to reject A by identifying its exact failed condition, then explain the deciding evidence for D."
    },
    "correctEvidence": "A factual statement followed by They — Requires a period, not a question mark.",
    "reviewStatus": "reviewed",
    "sourceSnapshotHash": "8c5c46498013529b325b00c3fac8128a62a097e594d9b83c6d49f7ba3f815159"
  },
  "m1q17": {
    "title": "Ignore plural objects after singular transfer",
    "domain": "Standard English Conventions",
    "skill": "Form, Structure, and Sense",
    "pattern": "Subject–verb agreement and a finite predicate",
    "task": "Reduce to “This transfer is now known…”; require a singular finite verb, regardless of nearby plurals.",
    "independentAnswer": "C",
    "keyAtReview": "C",
    "breakdown": [
      {
        "role": "Subject",
        "anchor": "This ongoing transfer",
        "meaning": "The head noun transfer is singular."
      },
      {
        "role": "Interruption",
        "anchor": "Of species between hemispheres",
        "meaning": "Plural nouns are inside prepositional phrases, not the head subject."
      },
      {
        "role": "Predicate",
        "anchor": "Is now known as the Columbian Exchange",
        "meaning": "A finite singular present-tense verb completes the sentence."
      }
    ],
    "prediction": "Reduce to “This transfer is now known…”; require a singular finite verb, regardless of nearby plurals.",
    "reason": "C: The subject is the singular “transfer,” not plural “species” or “hemispheres.” It needs the finite singular verb “is”; “being” would leave the sentence without a main verb.",
    "visual": {
      "kind": "syntax",
      "caption": "Conceptual teaching map — summarizes the supplied reasoning; no source data are redrawn.",
      "nodes": [
        {
          "label": "Subject",
          "text": "This ongoing transfer"
        },
        {
          "label": "Interruption",
          "text": "Of species between hemispheres"
        },
        {
          "label": "Predicate",
          "text": "Is now known as the Columbian Exchange"
        }
      ],
      "contrast": "This transfer — singular subject → is now known as Columbian Exchange."
    },
    "distractors": {
      "A": {
        "tag": "A descriptive form without a predicate",
        "appeal": "Being can introduce a description of the transfer.",
        "error": "This sentence has no other finite main verb; being leaves its assertion incomplete."
      },
      "B": {
        "tag": "Nearest plural attraction",
        "appeal": "Species and hemispheres are plural and sit near the blank.",
        "error": "They do not control agreement; singular transfer requires is."
      },
      "D": {
        "tag": "Plural form plus past-time attraction",
        "appeal": "The preceding sentence discusses historical voyages.",
        "error": "Were still fails agreement with singular transfer; the current naming statement uses now known."
      }
    },
    "tempting": "B",
    "strategy": {
      "name": "Locate the controlling structure",
      "steps": [
        "Strip away intervening modifiers and identify the controlling subject, verb or clause.",
        "Compare what each choice changes and restore the complete sentence to check that structure."
      ],
      "transfer": "A nearby plural noun or natural-sounding phrase does not determine the required form."
    },
    "trim": "This transfer — singular subject → is now known as Columbian Exchange.",
    "teacher": {
      "method": "Build the labeled chain: This ongoing transfer → Of species between hemispheres → Is now known as the Columbian Exchange. Then ask students to predict the required relationship before revealing choices.",
      "misconception": "Species and hemispheres are plural and sit near the blank. They do not control agreement; singular transfer requires is.",
      "prompt": "What remains as the subject if “of species between hemispheres” is bracketed out?",
      "check": "Ask students to reject B by identifying its exact failed condition, then explain the deciding evidence for C."
    },
    "correctEvidence": "Is now known as the Columbian Exchange — A finite singular present-tense verb completes the sentence.",
    "reviewStatus": "reviewed",
    "sourceSnapshotHash": "c749f08a0cd08b93142ca239d3258d3ec6d97562ae5ab1a4a8e8fb5954bf49c3"
  },
  "m1q18": {
    "title": "The subject appears after the verb",
    "domain": "Standard English Conventions",
    "skill": "Form, Structure, and Sense",
    "pattern": "Agreement in an inverted locative construction",
    "task": "Invert back to ordinary order: “The locative case is among several cases.” Select the singular finite verb.",
    "independentAnswer": "C",
    "keyAtReview": "C",
    "breakdown": [
      {
        "role": "Fronted phrase",
        "anchor": "Among several noun cases",
        "meaning": "Locates the subject within a group but does not itself supply the subject."
      },
      {
        "role": "Actual subject",
        "anchor": "The locative case",
        "meaning": "This singular noun follows the blank in the inverted sentence."
      },
      {
        "role": "Normal order",
        "anchor": "The locative case is among those cases",
        "meaning": "Restoring normal order reveals singular agreement."
      }
    ],
    "prediction": "Invert back to ordinary order: “The locative case is among several cases.” Select the singular finite verb.",
    "reason": "C: This is inverted word order: “the locative case” is the singular subject after the verb. Restore normal order—“the locative case is among several cases”—to select “is.”",
    "visual": {
      "kind": "syntax",
      "caption": "Conceptual teaching map — summarizes the supplied reasoning; no source data are redrawn.",
      "nodes": [
        {
          "label": "Fronted phrase",
          "text": "Among several noun cases"
        },
        {
          "label": "Actual subject",
          "text": "The locative case"
        },
        {
          "label": "Normal order",
          "text": "The locative case is among those cases"
        }
      ],
      "contrast": "Among several cases is the locative case → invert back → singular case is."
    },
    "distractors": {
      "A": {
        "tag": "Plural cases attract a plural verb",
        "appeal": "Several noun cases precedes the blank.",
        "error": "The actual subject is the singular locative case, so plural have does not agree."
      },
      "B": {
        "tag": "Fronted group mistaken for subject",
        "appeal": "Are looks natural next to several noun cases.",
        "error": "The locative case is the subject after the verb; the initial prepositional phrase does not control agreement."
      },
      "D": {
        "tag": "Plural past verb",
        "appeal": "Were might seem compatible with a discussion of historical languages.",
        "error": "The subject remains singular; no past-time narrative licenses this plural form."
      }
    },
    "tempting": "B",
    "strategy": {
      "name": "Locate the controlling structure",
      "steps": [
        "Strip away intervening modifiers and identify the controlling subject, verb or clause.",
        "Compare what each choice changes and restore the complete sentence to check that structure."
      ],
      "transfer": "A nearby plural noun or natural-sounding phrase does not determine the required form."
    },
    "trim": "Among several cases is the locative case → invert back → singular case is.",
    "teacher": {
      "method": "Build the labeled chain: Among several noun cases → The locative case → The locative case is among those cases. Then ask students to predict the required relationship before revealing choices.",
      "misconception": "Are looks natural next to several noun cases. The locative case is the subject after the verb; the initial prepositional phrase does not control agreement.",
      "prompt": "Move “the locative case” to the front. Which verb now obviously agrees?",
      "check": "Ask students to reject B by identifying its exact failed condition, then explain the deciding evidence for C."
    },
    "correctEvidence": "The locative case is among those cases — Restoring normal order reveals singular agreement.",
    "reviewStatus": "reviewed",
    "sourceSnapshotHash": "78efae7bd2fb10bd751ae132e11a4c4aaf9a88ed8ce24384ac1d23c80667e595"
  },
  "m1q19": {
    "title": "A colon identifies the announced second ancestor",
    "domain": "Standard English Conventions",
    "skill": "Boundaries",
    "pattern": "Complete clause → identification → appositive",
    "task": "Predict a colon after the complete announcement and a comma before the explanatory appositive: ancestor: mexicana, a…",
    "independentAnswer": "B",
    "keyAtReview": "B",
    "breakdown": [
      {
        "role": "Complete clause",
        "anchor": "Genes trace to a second ancestor",
        "meaning": "Can stand alone and announce something to be identified."
      },
      {
        "role": "Identification",
        "anchor": "Mexicana",
        "meaning": "Names the second ancestor after the colon."
      },
      {
        "role": "Appositive",
        "anchor": "A highland subspecies of teosinte…",
        "meaning": "Explains mexicana; it is a noun phrase, not an independent sentence."
      }
    ],
    "prediction": "Predict a colon after the complete announcement and a comma before the explanatory appositive: ancestor: mexicana, a…",
    "reason": "B: The complete clause announces a second ancestor; a colon introduces its identification, mexicana. The comma after mexicana begins the explanatory appositive “a highland subspecies,” which cannot stand as a separate sentence.",
    "visual": {
      "kind": "syntax",
      "caption": "Conceptual teaching map — summarizes the supplied reasoning; no source data are redrawn.",
      "nodes": [
        {
          "label": "Complete clause",
          "text": "Genes trace to a second ancestor"
        },
        {
          "label": "Identification",
          "text": "Mexicana"
        },
        {
          "label": "Appositive",
          "text": "A highland subspecies of teosinte…"
        }
      ],
      "contrast": "Complete claim: second ancestor → colon → mexicana, a highland subspecies…"
    },
    "distractors": {
      "A": {
        "tag": "A strong boundary used in the wrong place",
        "appeal": "A semicolon can separate related grammatical units.",
        "error": "Mexicana, a highland subspecies… is a noun phrase, not an independent clause that can follow a semicolon here."
      },
      "C": {
        "tag": "Punctuation omitted around identification",
        "appeal": "The relevant ancestor name and description are present.",
        "error": "Without the needed separation, ancestor mexicana a highland subspecies runs the announcement, name and appositive together."
      },
      "D": {
        "tag": "Appositive mistaken for a sentence",
        "appeal": "The period appears to separate the long explanation.",
        "error": "A highland subspecies…that was hybridized… lacks a main predicate and becomes a fragment."
      }
    },
    "tempting": "D",
    "strategy": {
      "name": "Classify both sides of the proposed boundary",
      "steps": [
        "Mark the complete clause and any dependent clause or appositive around the blank.",
        "Test the punctuation against that structure before judging rhythm or length."
      ],
      "transfer": "Long sentences do not automatically need a semicolon; grammatical units determine the boundary."
    },
    "trim": "Complete claim: second ancestor → colon → mexicana, a highland subspecies…",
    "teacher": {
      "method": "Build the labeled chain: Genes trace to a second ancestor → Mexicana → A highland subspecies of teosinte…. Then ask students to predict the required relationship before revealing choices.",
      "misconception": "The period appears to separate the long explanation. A highland subspecies…that was hybridized… lacks a main predicate and becomes a fragment.",
      "prompt": "Does “a highland subspecies…that was hybridized” have a main verb, or only a verb inside a relative clause?",
      "check": "Ask students to reject D by identifying its exact failed condition, then explain the deciding evidence for B."
    },
    "correctEvidence": "A highland subspecies of teosinte… — Explains mexicana; it is a noun phrase, not an independent sentence.",
    "reviewStatus": "reviewed",
    "sourceSnapshotHash": "c92e31b4a71e40428df9e14b9b6fbeb58ea79807d52c1c6fe03fa7a748ff98fa"
  },
  "m1q20": {
    "title": "The next clause explains electrically mediated",
    "domain": "Standard English Conventions",
    "skill": "Boundaries",
    "pattern": "Complete claim → explanatory clause",
    "task": "Predict a colon after “mediated”: a complete statement is followed by the mechanism explaining it.",
    "independentAnswer": "C",
    "keyAtReview": "C",
    "breakdown": [
      {
        "role": "Complete claim",
        "anchor": "Detection and transportation are electrically mediated",
        "meaning": "Contains a subject and finite predicate before the proposed boundary."
      },
      {
        "role": "Explanation",
        "anchor": "When mites move, force pulls them",
        "meaning": "The when-clause is followed by its own independent main clause."
      },
      {
        "role": "Relation",
        "anchor": "Specific process explains the general claim",
        "meaning": "A colon introduces the explanatory material."
      }
    ],
    "prediction": "Predict a colon after “mediated”: a complete statement is followed by the mechanism explaining it.",
    "reason": "C: “Both host detection and transportation are electrically mediated” is complete. The following “when” clause and main clause explain that process, so a colon correctly introduces the explanation.",
    "visual": {
      "kind": "syntax",
      "caption": "Conceptual teaching map — summarizes the supplied reasoning; no source data are redrawn.",
      "nodes": [
        {
          "label": "Complete claim",
          "text": "Detection and transportation are electrically mediated"
        },
        {
          "label": "Explanation",
          "text": "When mites move, force pulls them"
        },
        {
          "label": "Relation",
          "text": "Specific process explains the general claim"
        }
      ],
      "contrast": "Complete mechanism claim → colon → when mites move, electrostatic force pulls them."
    },
    "distractors": {
      "A": {
        "tag": "A pause that sounds natural",
        "appeal": "The long explanation may invite a spoken pause.",
        "error": "A comma alone cannot link the completed general claim to the following complete explanatory construction."
      },
      "B": {
        "tag": "Boundary omitted",
        "appeal": "Mediated is the right word before the explanatory process.",
        "error": "Without punctuation, the initial assertion and the when…they are pulled construction run together."
      },
      "D": {
        "tag": "Conjunction attached to a dependent clause",
        "appeal": "And can connect independent clauses.",
        "error": "Here it is followed first by when mites move… and no separating comma; the supplied construction does not give a clean coordinated boundary."
      }
    },
    "tempting": "A",
    "strategy": {
      "name": "Classify both sides of the proposed boundary",
      "steps": [
        "Mark the complete clause and any dependent clause or appositive around the blank.",
        "Test the punctuation against that structure before judging rhythm or length."
      ],
      "transfer": "Long sentences do not automatically need a semicolon; grammatical units determine the boundary."
    },
    "trim": "Complete mechanism claim → colon → when mites move, electrostatic force pulls them.",
    "teacher": {
      "method": "Build the labeled chain: Detection and transportation are electrically mediated → When mites move, force pulls them → Specific process explains the general claim. Then ask students to predict the required relationship before revealing choices.",
      "misconception": "The long explanation may invite a spoken pause. A comma alone cannot link the completed general claim to the following complete explanatory construction.",
      "prompt": "Read each side separately. Can the first claim stand, and does the second explain how it works?",
      "check": "Ask students to reject A by identifying its exact failed condition, then explain the deciding evidence for C."
    },
    "correctEvidence": "Specific process explains the general claim — A colon introduces the explanatory material.",
    "reviewStatus": "reviewed",
    "sourceSnapshotHash": "8f8a1d702476b1a0ff749983b349d7ebed76d5058d04fdc27ca0763d09a66357"
  },
  "m1q21": {
    "title": "A specific tournament illustrates a general trend",
    "domain": "Expression of Ideas",
    "skill": "Transitions",
    "pattern": "General claim → supporting example",
    "task": "Predict an illustration transition: the 1930 tournament makes the earlier size-and-geography claim concrete.",
    "independentAnswer": "C",
    "keyAtReview": "C",
    "breakdown": [
      {
        "role": "General claim",
        "anchor": "Earlier World Cups smaller and less global",
        "meaning": "Sets two conditions for the upcoming illustration."
      },
      {
        "role": "Example",
        "anchor": "1930: 13 teams, Europe and Americas only",
        "meaning": "Supplies numerical and geographical evidence for both conditions."
      },
      {
        "role": "Relation",
        "anchor": "Concrete instance supports the broad claim",
        "meaning": "For example introduces illustration, not contradiction."
      }
    ],
    "prediction": "Predict an illustration transition: the 1930 tournament makes the earlier size-and-geography claim concrete.",
    "reason": "C: The 1930 tournament’s 13 teams from two regions illustrate the preceding statement that the event used to be smaller and geographically limited. “However” would incorrectly signal opposition to that statement.",
    "visual": {
      "kind": "relation",
      "caption": "Conceptual teaching map — summarizes the supplied reasoning; no source data are redrawn.",
      "nodes": [
        {
          "label": "General claim",
          "text": "Earlier World Cups smaller and less global"
        },
        {
          "label": "Example",
          "text": "1930: 13 teams, Europe and Americas only"
        },
        {
          "label": "Relation",
          "text": "Concrete instance supports the broad claim"
        }
      ],
      "contrast": "Earlier World Cups smaller, less global → 1930: 13 teams, two regions → example."
    },
    "distractors": {
      "A": {
        "tag": "New information mistaken for another point",
        "appeal": "The 1930 details add facts to what came before.",
        "error": "Their function is specifically to exemplify the general claim, not merely append a separate parallel point."
      },
      "B": {
        "tag": "Chronology distractor",
        "appeal": "The passage includes several years and World Cups.",
        "error": "At last signals culmination or delayed resolution; the 1930 facts do not end a sequence of attempts."
      },
      "D": {
        "tag": "Different dates mistaken for opposing claims",
        "appeal": "The 1930 event differs from the 2006 event.",
        "error": "The immediately preceding claim already says earlier events were smaller; the example supports rather than contradicts it."
      }
    },
    "tempting": "D",
    "strategy": {
      "name": "Name the relationship between claims",
      "steps": [
        "Restate the ideas on each side without the transition.",
        "Decide whether the second illustrates, qualifies, adds to or results from the first; then match the connective."
      ],
      "transfer": "Repeated topic words cannot by themselves establish the relationship."
    },
    "trim": "Earlier World Cups smaller, less global → 1930: 13 teams, two regions → example.",
    "teacher": {
      "method": "Build the labeled chain: Earlier World Cups smaller and less global → 1930: 13 teams, Europe and Americas only → Concrete instance supports the broad claim. Then ask students to predict the required relationship before revealing choices.",
      "misconception": "The 1930 event differs from the 2006 event. The immediately preceding claim already says earlier events were smaller; the example supports rather than contradicts it.",
      "prompt": "Compare 1930 with the immediately preceding claim, not just with 2006. Is the relationship opposition or illustration?",
      "check": "Ask students to reject D by identifying its exact failed condition, then explain the deciding evidence for C."
    },
    "correctEvidence": "Concrete instance supports the broad claim — For example introduces illustration, not contradiction.",
    "reviewStatus": "reviewed",
    "sourceSnapshotHash": "1f4e43166def01f040b2d0219198c64779b6ba64f8dc08c70dbee91afc6d4925"
  },
  "m1q22": {
    "title": "The play’s influence extends beyond a new word",
    "domain": "Expression of Ideas",
    "skill": "Transitions",
    "pattern": "Lexical contribution → additional literary significance",
    "task": "Predict a connective that says the play did more than coin a word; it also contributed to a literary tradition.",
    "independentAnswer": "B",
    "keyAtReview": "B",
    "breakdown": [
      {
        "role": "First contribution",
        "anchor": "Introduced robot into English",
        "meaning": "Establishes the word-coining achievement."
      },
      {
        "role": "Added contribution",
        "anchor": "Artificial beings as mirrors for humanity",
        "meaning": "Places the play within an older literary tradition."
      },
      {
        "role": "Relation",
        "anchor": "Beyond a term to a broader tradition",
        "meaning": "The transition expands the account of influence."
      }
    ],
    "prediction": "Predict a connective that says the play did more than coin a word; it also contributed to a literary tradition.",
    "reason": "B: The text first credits the play with introducing “robot,” then adds its contribution to a literary tradition. “Beyond the simple coining of a term” connects these two levels of influence.",
    "visual": {
      "kind": "relation",
      "caption": "Conceptual teaching map — summarizes the supplied reasoning; no source data are redrawn.",
      "nodes": [
        {
          "label": "First contribution",
          "text": "Introduced robot into English"
        },
        {
          "label": "Added contribution",
          "text": "Artificial beings as mirrors for humanity"
        },
        {
          "label": "Relation",
          "text": "Beyond a term to a broader tradition"
        }
      ],
      "contrast": "R.U.R. coins robot → beyond vocabulary → artificial beings mirror humanity."
    },
    "distractors": {
      "A": {
        "tag": "Achievement confused with an announced goal",
        "appeal": "The text praises the play’s influence.",
        "error": "It never establishes a lofty goal or makes the literary contribution a result of deliberately achieving that goal."
      },
      "C": {
        "tag": "An extra contribution turned into a concession",
        "appeal": "The new word and artificial beings are both important.",
        "error": "Despite introduces opposition, but the second contribution adds to the first without undermining it."
      },
      "D": {
        "tag": "Evaluation reversed",
        "appeal": "A discussion of lasting influence could include limits.",
        "error": "The passage describes an indelible mark plus another contribution; it does not conclude that lasting influence was limited."
      }
    },
    "tempting": "C",
    "strategy": {
      "name": "Name the relationship between claims",
      "steps": [
        "Restate the ideas on each side without the transition.",
        "Decide whether the second illustrates, qualifies, adds to or results from the first; then match the connective."
      ],
      "transfer": "Repeated topic words cannot by themselves establish the relationship."
    },
    "trim": "R.U.R. coins robot → beyond vocabulary → artificial beings mirror humanity.",
    "teacher": {
      "method": "Build the labeled chain: Introduced robot into English → Artificial beings as mirrors for humanity → Beyond a term to a broader tradition. Then ask students to predict the required relationship before revealing choices.",
      "misconception": "The new word and artificial beings are both important. Despite introduces opposition, but the second contribution adds to the first without undermining it.",
      "prompt": "Does “also contributed” support an additive expansion or a concession introduced by despite?",
      "check": "Ask students to reject C by identifying its exact failed condition, then explain the deciding evidence for B."
    },
    "correctEvidence": "Beyond a term to a broader tradition — The transition expands the account of influence.",
    "reviewStatus": "reviewed",
    "sourceSnapshotHash": "aec473a802cf11871c2f7b79b1535749506df3568903185c3e46ba22d0d6c0e4"
  },
  "m1q23": {
    "title": "Define a category rather than summarize one novel",
    "domain": "Expression of Ideas",
    "skill": "Rhetorical Synthesis",
    "pattern": "Definition versus instance",
    "task": "Predict “an epistolary novel is…” followed by its defining document-based form, not mainly an author or publication date.",
    "independentAnswer": "D",
    "keyAtReview": "D",
    "breakdown": [
      {
        "role": "Goal",
        "anchor": "Define epistolary novel",
        "meaning": "Requires a category-level description."
      },
      {
        "role": "Relevant note",
        "anchor": "A series of fictional documents",
        "meaning": "Supplies the defining structure."
      },
      {
        "role": "Illustrations",
        "anchor": "Letters, journals, clippings",
        "meaning": "Concrete types can clarify the definition without centering one work."
      }
    ],
    "prediction": "Predict “an epistolary novel is…” followed by its defining document-based form, not mainly an author or publication date.",
    "reason": "D: The goal is a definition of the category. D states that epistolary novels consist primarily of fictional documents and names possible document types. The other choices describe one particular novel.",
    "visual": null,
    "distractors": {
      "A": {
        "tag": "Correct classification without definition",
        "appeal": "The answer accurately labels the named book epistolary.",
        "error": "It never explains what the category means to someone unfamiliar with the term."
      },
      "B": {
        "tag": "A detailed example that looks informative",
        "appeal": "The letters and correspondents describe the structure of one novel.",
        "error": "It summarizes that particular work without stating the general meaning of epistolary novel."
      },
      "C": {
        "tag": "Definition inferred only indirectly",
        "appeal": "It connects the example’s letters with its epistolary label.",
        "error": "The goal asks to define the term; an explicit general definition is more direct than classifying one instance."
      }
    },
    "tempting": "C",
    "strategy": {
      "name": "Translate the requested goal into answer conditions",
      "steps": [
        "Identify whether the task asks for a definition, example, contrast, generalization or complication.",
        "Check the answer against that specific job as well as against the notes; accuracy without the requested emphasis is insufficient."
      ],
      "transfer": "Use the minimum facts that satisfy the goal; more facts do not automatically improve an answer."
    },
    "trim": "Goal: define epistolary → fictional documents, e.g., letters/journals → category definition, not single example.",
    "teacher": {
      "method": "Build the labeled chain: Define epistolary novel → A series of fictional documents → Letters, journals, clippings. Then ask students to predict the required relationship before revealing choices.",
      "misconception": "It connects the example’s letters with its epistolary label. The goal asks to define the term; an explicit general definition is more direct than classifying one instance.",
      "prompt": "Could a reader use this answer to classify a different epistolary novel, or only identify the named book?",
      "check": "Ask students to reject C by identifying its exact failed condition, then explain the deciding evidence for D."
    },
    "correctEvidence": "Letters, journals, clippings — Concrete types can clarify the definition without centering one work.",
    "reviewStatus": "reviewed",
    "sourceSnapshotHash": "914141ae93967ece461a80977566ecab2a7bb4e97acffc33a731a252b0e0ae9f"
  },
  "m1q24": {
    "title": "The requested difference is intensity, not type",
    "domain": "Expression of Ideas",
    "skill": "Rhetorical Synthesis",
    "pattern": "Explicit comparison of two experimental ratings",
    "task": "Predict an explicit comparison: ma-konbu’s umami was rated more intense than wakame’s.",
    "independentAnswer": "B",
    "keyAtReview": "B",
    "breakdown": [
      {
        "role": "Goal",
        "anchor": "Emphasize a difference between seaweeds",
        "meaning": "The answer must contrast rather than group them."
      },
      {
        "role": "Ratings",
        "anchor": "Wakame moderate; ma-konbu high",
        "meaning": "Provides a concrete measured difference."
      },
      {
        "role": "Comparison",
        "anchor": "Ma-konbu has stronger umami",
        "meaning": "Connects both seaweeds along the same dimension."
      }
    ],
    "prediction": "Predict an explicit comparison: ma-konbu’s umami was rated more intense than wakame’s.",
    "reason": "B: B directly compares the study results: ma-konbu had more intense umami than wakame. Shared brown-seaweed identity or the existence of umami does not emphasize a difference.",
    "visual": null,
    "distractors": {
      "A": {
        "tag": "Uses real foods and umami",
        "appeal": "The notes mention both seaweeds, sardines and mushrooms.",
        "error": "The answer groups the seaweeds together and compares them with other foods, not with each other."
      },
      "C": {
        "tag": "Contrast marker without a contrasting fact",
        "appeal": "While/but can make a sentence sound contrastive.",
        "error": "Both being brown seaweeds is a similarity; changing the connector cannot create the requested difference."
      },
      "D": {
        "tag": "True common property",
        "appeal": "Both seaweeds can trigger umami flavor.",
        "error": "The shared property omits the moderate-versus-high distinction the goal requires."
      }
    },
    "tempting": "C",
    "strategy": {
      "name": "Translate the requested goal into answer conditions",
      "steps": [
        "Identify whether the task asks for a definition, example, contrast, generalization or complication.",
        "Check the answer against that specific job as well as against the notes; accuracy without the requested emphasis is insufficient."
      ],
      "transfer": "Use the minimum facts that satisfy the goal; more facts do not automatically improve an answer."
    },
    "trim": "Wakame: moderate umami ↔ ma-konbu: high → ma-konbu more intense.",
    "teacher": {
      "method": "Build the labeled chain: Emphasize a difference between seaweeds → Wakame moderate; ma-konbu high → Ma-konbu has stronger umami. Then ask students to predict the required relationship before revealing choices.",
      "misconception": "While/but can make a sentence sound contrastive. Both being brown seaweeds is a similarity; changing the connector cannot create the requested difference.",
      "prompt": "What differs in the study: brown-seaweed identity or the degree of umami?",
      "check": "Ask students to reject C by identifying its exact failed condition, then explain the deciding evidence for B."
    },
    "correctEvidence": "Ma-konbu has stronger umami — Connects both seaweeds along the same dimension.",
    "reviewStatus": "reviewed",
    "sourceSnapshotHash": "c1e7f79c60d0a439b5fd9aa05bac1447f27022f708751eb816899fa44f3b23a9"
  },
  "m1q25": {
    "title": "Name an instance explicitly as an isthmus",
    "domain": "Expression of Ideas",
    "skill": "Rhetorical Synthesis",
    "pattern": "Specific example versus general definition",
    "task": "Predict a named location explicitly identified as an isthmus, not only a definition of the category.",
    "independentAnswer": "B",
    "keyAtReview": "B",
    "breakdown": [
      {
        "role": "Goal",
        "anchor": "Provide a specific example",
        "meaning": "Requires a named member of the category."
      },
      {
        "role": "Category",
        "anchor": "Isthmus = connecting land strip",
        "meaning": "Explains what kind of example is needed."
      },
      {
        "role": "Instance",
        "anchor": "Isthmus of Tehuantepec in Mexico",
        "meaning": "Names and identifies a qualifying example."
      }
    ],
    "prediction": "Predict a named location explicitly identified as an isthmus, not only a definition of the category.",
    "reason": "B: B explicitly identifies the Isthmus of Tehuantepec as an example of an isthmus. A and D omit the identifying category, while C gives only the general definition.",
    "visual": null,
    "distractors": {
      "A": {
        "tag": "An unnamed qualifying structure",
        "appeal": "Land bridge is a synonym supplied in the notes.",
        "error": "There is a land bridge in Mexico does not identify a specific named example as directly as B."
      },
      "C": {
        "tag": "Accurate definition, wrong requested job",
        "appeal": "The answer correctly defines isthmus and land bridge.",
        "error": "The prompt asks for a specific example, which a category definition alone does not supply."
      },
      "D": {
        "tag": "Describes the place without naming the example",
        "appeal": "The geographical connection agrees with the notes.",
        "error": "It does not identify the named isthmus or explicitly offer it as a category example."
      }
    },
    "tempting": "C",
    "strategy": {
      "name": "Translate the requested goal into answer conditions",
      "steps": [
        "Identify whether the task asks for a definition, example, contrast, generalization or complication.",
        "Check the answer against that specific job as well as against the notes; accuracy without the requested emphasis is insufficient."
      ],
      "transfer": "Use the minimum facts that satisfy the goal; more facts do not automatically improve an answer."
    },
    "trim": "Goal: specific isthmus → name Tehuantepec + identify it as example.",
    "teacher": {
      "method": "Build the labeled chain: Provide a specific example → Isthmus = connecting land strip → Isthmus of Tehuantepec in Mexico. Then ask students to predict the required relationship before revealing choices.",
      "misconception": "The answer correctly defines isthmus and land bridge. The prompt asks for a specific example, which a category definition alone does not supply.",
      "prompt": "If the student already has the definition, which answer adds the named instance the goal requests?",
      "check": "Ask students to reject C by identifying its exact failed condition, then explain the deciding evidence for B."
    },
    "correctEvidence": "Isthmus of Tehuantepec in Mexico — Names and identifies a qualifying example.",
    "reviewStatus": "reviewed",
    "sourceSnapshotHash": "3008748d428f7508f90fb187ea1ebee28a3a991d2f5498f3a082ad1f6b2ef308"
  },
  "m1q26": {
    "title": "An unmet condition complicates wormhole travel",
    "domain": "Expression of Ideas",
    "skill": "Rhetorical Synthesis",
    "pattern": "Required property + unconfirmed existence",
    "task": "Predict a requirement–availability mismatch: travel needs a kind of matter whose existence has not been established.",
    "independentAnswer": "C",
    "keyAtReview": "C",
    "breakdown": [
      {
        "role": "Possibility",
        "anchor": "Wormholes could shorten travel",
        "meaning": "Provides the theoretical opportunity."
      },
      {
        "role": "Requirement",
        "anchor": "Traveling matter needs negative energy density",
        "meaning": "Establishes a necessary condition."
      },
      {
        "role": "Obstacle",
        "anchor": "Such matter has not been shown to exist",
        "meaning": "The unconfirmed resource is the stated complication."
      }
    ],
    "prediction": "Predict a requirement–availability mismatch: travel needs a kind of matter whose existence has not been established.",
    "reason": "C: C combines the requirement of negative-energy-density matter with the fact that such matter has not been shown to exist. That is the stated obstacle; destruction during travel is not in the notes.",
    "visual": null,
    "distractors": {
      "A": {
        "tag": "The right technical property, wrong bearer",
        "appeal": "Less energy than empty space restates negative energy density.",
        "error": "The notes require that property of the matter traveling through a wormhole, not of the wormhole tunnel itself."
      },
      "B": {
        "tag": "A theoretical explanation sounds relevant",
        "appeal": "The answer names relativity and the needed matter.",
        "error": "The notes do not identify a failure to explain travel; they identify the unconfirmed existence of the necessary matter."
      },
      "D": {
        "tag": "A dramatic physical obstacle",
        "appeal": "Travel through a speculative tunnel could sound dangerous.",
        "error": "Destruction of matter during passage is not in the notes; the stated obstacle is existence of matter with the required property."
      }
    },
    "tempting": "A",
    "strategy": {
      "name": "Translate the requested goal into answer conditions",
      "steps": [
        "Identify whether the task asks for a definition, example, contrast, generalization or complication.",
        "Check the answer against that specific job as well as against the notes; accuracy without the requested emphasis is insufficient."
      ],
      "transfer": "Use the minimum facts that satisfy the goal; more facts do not automatically improve an answer."
    },
    "trim": "Wormhole travel → negative-energy matter required → existence unshown → complication.",
    "teacher": {
      "method": "Build the labeled chain: Wormholes could shorten travel → Traveling matter needs negative energy density → Such matter has not been shown to exist. Then ask students to predict the required relationship before revealing choices.",
      "misconception": "Less energy than empty space restates negative energy density. The notes require that property of the matter traveling through a wormhole, not of the wormhole tunnel itself.",
      "prompt": "Which thing must have negative energy density: the tunnel or the matter that travels through it?",
      "check": "Ask students to reject A by identifying its exact failed condition, then explain the deciding evidence for C."
    },
    "correctEvidence": "Such matter has not been shown to exist — The unconfirmed resource is the stated complication.",
    "reviewStatus": "reviewed",
    "sourceSnapshotHash": "bc3c87106980a99959ad6bdde86e97a2a36ef43e0f034583708b5f9201784c40"
  },
  "m1q27": {
    "title": "Explain both the map’s approach and its significance",
    "domain": "Expression of Ideas",
    "skill": "Rhetorical Synthesis",
    "pattern": "Concrete method → broader interpretive principle",
    "task": "Predict an answer connecting the maps’ human encounters with Indigenous cartography’s focus on experienced place.",
    "independentAnswer": "C",
    "keyAtReview": "C",
    "breakdown": [
      {
        "role": "Approach",
        "anchor": "Maps depict Beothuk encounters around the lake",
        "meaning": "Identifies what Shanawdithit put into the landscape."
      },
      {
        "role": "Principle",
        "anchor": "Indigenous cartography emphasizes experienced place",
        "meaning": "Supplies the relevant interpretive significance."
      },
      {
        "role": "Connection",
        "anchor": "Mapped experiences exemplify that emphasis",
        "meaning": "The answer must link method to principle, not merely list tradition members."
      }
    ],
    "prediction": "Predict an answer connecting the maps’ human encounters with Indigenous cartography’s focus on experienced place.",
    "reason": "C: C connects Shanawdithit’s mapping of Beothuk experiences to the Indigenous emphasis on experienced place. B incorrectly assigns the Western, homogenized-space description to her maps; D adds an unsupported earliest-map claim.",
    "visual": null,
    "distractors": {
      "A": {
        "tag": "A true broad tradition",
        "appeal": "Pearce lists diverse Indigenous cartographic practices.",
        "error": "Merely placing the maps in that tradition does not describe Shanawdithit’s specific approach or explain the experience–place connection."
      },
      "B": {
        "tag": "Specific method paired with the wrong principle",
        "appeal": "It correctly mentions significant Beothuk encounters.",
        "error": "Universal and homogenized describes the contrasting Western convention, not Pearce’s account of the maps’ significance."
      },
      "D": {
        "tag": "A historical date suggests significance",
        "appeal": "The notes provide Shanawdithit’s life dates.",
        "error": "They do not establish that these were among the earliest maps, and the answer replaces approach with an unsupported priority claim."
      }
    },
    "tempting": "B",
    "strategy": {
      "name": "Translate the requested goal into answer conditions",
      "steps": [
        "Identify whether the task asks for a definition, example, contrast, generalization or complication.",
        "Check the answer against that specific job as well as against the notes; accuracy without the requested emphasis is insufficient."
      ],
      "transfer": "Use the minimum facts that satisfy the goal; more facts do not automatically improve an answer."
    },
    "trim": "Beothuk encounters mapped → human experience within place → Indigenous cartographic significance.",
    "teacher": {
      "method": "Build the labeled chain: Maps depict Beothuk encounters around the lake → Indigenous cartography emphasizes experienced place → Mapped experiences exemplify that emphasis. Then ask students to predict the required relationship before revealing choices.",
      "misconception": "It correctly mentions significant Beothuk encounters. Universal and homogenized describes the contrasting Western convention, not Pearce’s account of the maps’ significance.",
      "prompt": "Whose convention is “universal, homogenized” in Pearce’s contrast? Does B assign it to the right side?",
      "check": "Ask students to reject B by identifying its exact failed condition, then explain the deciding evidence for C."
    },
    "correctEvidence": "Mapped experiences exemplify that emphasis — The answer must link method to principle, not merely list tradition members.",
    "reviewStatus": "reviewed",
    "sourceSnapshotHash": "b6284811ad5c6d9d8d6b243680f86eccadb7d4b828622458867a29fa22814886"
  },
  "m2q1": {
    "title": "Depth, not accessibility, is the missing quality",
    "domain": "Craft and Structure",
    "skill": "Words in Context",
    "pattern": "Contrast with a richly contextualized documentary",
    "task": "Predict “superficial” or “cursory”: the criticized films lack the depth the counterexample provides.",
    "independentAnswer": "D",
    "keyAtReview": "D",
    "breakdown": [
      {
        "role": "Criticism",
        "anchor": "Many documentaries offer no depth",
        "meaning": "The blank must characterize superficial treatment."
      },
      {
        "role": "Counterexample",
        "anchor": "Summer of Soul adds historical/social context",
        "meaning": "Its richer treatment supplies the opposite of the missing quality."
      },
      {
        "role": "Meaning",
        "anchor": "Perfunctory = cursory or minimally developed",
        "meaning": "Fits the contrast without inventing obscurity or arrogance."
      }
    ],
    "prediction": "Predict “superficial” or “cursory”: the criticized films lack the depth the counterexample provides.",
    "reason": "D: Stories “without any depth” are perfunctory—done with minimal care or substance. The richly contextualized Summer of Soul supplies the contrast. Inaccessibility and cryptic meaning concern comprehension, not depth.",
    "visual": null,
    "distractors": {
      "A": {
        "tag": "Obscurity substituted for shallowness",
        "appeal": "Cryptic describes material difficult to interpret.",
        "error": "The text criticizes insufficient depth, not puzzles or hidden meanings."
      },
      "B": {
        "tag": "Access problem substituted for depth",
        "appeal": "Inaccessible can criticize an unsatisfying documentary.",
        "error": "A shallow story can be easy to understand; the evidence does not show barriers to access or comprehension."
      },
      "C": {
        "tag": "Tone without evidence",
        "appeal": "Haughty is a negative evaluation, fitting the critical tone.",
        "error": "No arrogance is described; the stated failing is thin treatment of stories."
      }
    },
    "tempting": "B",
    "strategy": {
      "name": "Predict the relation before naming the word",
      "steps": [
        "Translate the local clue into a simple meaning before looking at options.",
        "Substitute each candidate in the full sentence; test the relation and grammatical fit, not familiarity."
      ],
      "transfer": "A plausible topic word still fails if it changes the relationship."
    },
    "trim": "Shallow documentaries ↔ Summer of Soul’s rich context → perfunctory = lacking depth/care.",
    "teacher": {
      "method": "Build the labeled chain: Many documentaries offer no depth → Summer of Soul adds historical/social context → Perfunctory = cursory or minimally developed. Then ask students to predict the required relationship before revealing choices.",
      "misconception": "Inaccessible can criticize an unsatisfying documentary. A shallow story can be easy to understand; the evidence does not show barriers to access or comprehension.",
      "prompt": "Can an easy-to-understand film still lack depth? Which word addresses depth rather than difficulty?",
      "check": "Ask students to reject B by identifying its exact failed condition, then explain the deciding evidence for D."
    },
    "correctEvidence": "Perfunctory = cursory or minimally developed — Fits the contrast without inventing obscurity or arrogance.",
    "reviewStatus": "reviewed",
    "sourceSnapshotHash": "96daccee7b374703639049ae299985e0585967b6b0c111101bbc1a103fa9fb8d"
  },
  "m2q2": {
    "title": "Tropical shapes cluster; polar shapes disperse",
    "domain": "Craft and Structure",
    "skill": "Words in Context",
    "pattern": "Contrast a concentration with a broad distribution",
    "task": "Predict “clustered in”: tropical forms are contrasted with the broadly dispersed shapes of polar and temperate fish.",
    "independentAnswer": "B",
    "keyAtReview": "B",
    "breakdown": [
      {
        "role": "Topic",
        "anchor": "Latitude associated with body-shape variety",
        "meaning": "Establishes morphological distribution as the relevant dimension."
      },
      {
        "role": "Contrast",
        "anchor": "Polar/temperate forms highly dispersed",
        "meaning": "Requires a less dispersed tropical pattern."
      },
      {
        "role": "Fit",
        "anchor": "Tropical species concentrated among deep-bodied forms",
        "meaning": "Clusters many species within one shape category."
      }
    ],
    "prediction": "Predict “clustered in”: tropical forms are contrasted with the broadly dispersed shapes of polar and temperate fish.",
    "reason": "B: Tropical species cluster around deep-bodied forms, whereas polar and temperate species spread across many forms. “Concentrated among” creates that contrast; authentication and contemporaneity do not concern shape distribution.",
    "visual": null,
    "distractors": {
      "A": {
        "tag": "Validation confused with distribution",
        "appeal": "Authenticated by suggests a biological property could identify a species.",
        "error": "The comparison is about shape distributions, not proving authenticity."
      },
      "C": {
        "tag": "Adaptation sounds biologically relevant",
        "appeal": "Habituated to describes becoming accustomed to something.",
        "error": "Species are not described as becoming accustomed to body-shape categories; the contrast concerns how many forms they occupy."
      },
      "D": {
        "tag": "Time substituted for space in a distribution",
        "appeal": "Contemporary with relates two groups.",
        "error": "The text compares morphological variety across latitudes, not species living at the same time."
      }
    },
    "tempting": "C",
    "strategy": {
      "name": "Predict the relation before naming the word",
      "steps": [
        "Translate the local clue into a simple meaning before looking at options.",
        "Substitute each candidate in the full sentence; test the relation and grammatical fit, not familiarity."
      ],
      "transfer": "A plausible topic word still fails if it changes the relationship."
    },
    "trim": "Tropical forms clustered ↔ temperate/polar forms dispersed → concentrated among deep-bodied shapes.",
    "teacher": {
      "method": "Build the labeled chain: Latitude associated with body-shape variety → Polar/temperate forms highly dispersed → Tropical species concentrated among deep-bodied forms. Then ask students to predict the required relationship before revealing choices.",
      "misconception": "Habituated to describes becoming accustomed to something. Species are not described as becoming accustomed to body-shape categories; the contrast concerns how many forms they occupy.",
      "prompt": "Which option expresses the opposite of “highly dispersed” without changing the comparison to time or adaptation?",
      "check": "Ask students to reject C by identifying its exact failed condition, then explain the deciding evidence for B."
    },
    "correctEvidence": "Tropical species concentrated among deep-bodied forms — Clusters many species within one shape category.",
    "reviewStatus": "reviewed",
    "sourceSnapshotHash": "e93f78204bc361f6c51fe94dc07a9c0e22dc3db96e577b41b961b2a6193ba23c"
  },
  "m2q3": {
    "title": "Reserve means restrained speech in this encounter",
    "domain": "Craft and Structure",
    "skill": "Words in Context",
    "pattern": "Resolve a polysemous word through nearby behavior",
    "task": "Predict “restraint”: reserve refers to holding back speech about Ethan, not judging him negatively.",
    "independentAnswer": "B",
    "keyAtReview": "B",
    "breakdown": [
      {
        "role": "Usual behavior",
        "anchor": "A storehouse of anecdotes",
        "meaning": "She normally gives abundant detail about acquaintances."
      },
      {
        "role": "Exception",
        "anchor": "Reticent about Ethan Frome",
        "meaning": "Withholds speech specifically on this subject."
      },
      {
        "role": "Clarification",
        "anchor": "No disapproval; reluctance to speak",
        "meaning": "Explicitly directs the meaning toward restraint rather than distrust."
      }
    ],
    "prediction": "Predict “restraint”: reserve refers to holding back speech about Ethan, not judging him negatively.",
    "reason": "B: The woman withholds discussion of Ethan despite normally offering abundant anecdotes. “Constraint” captures restrained speech. The narrator explicitly rules out disapproval, so misgiving is not the intended meaning.",
    "visual": null,
    "distractors": {
      "A": {
        "tag": "Possible but explicitly excluded attitude",
        "appeal": "Misgiving suggests doubt or apprehension behind silence.",
        "error": "The narrator says there is no hint of disapproval; the stated observation is reluctance to speak, not suspicion."
      },
      "C": {
        "tag": "Calmness shares the idea of self-control",
        "appeal": "Composure can accompany restrained behavior.",
        "error": "The contrast is between abundant anecdotes and withheld information, not between agitation and emotional calm."
      },
      "D": {
        "tag": "Shyness confused with selective silence",
        "appeal": "Modesty can lead someone to avoid speaking.",
        "error": "She is not generally hesitant or avoiding self-praise; she is unusually reticent about one acquaintance."
      }
    },
    "tempting": "A",
    "strategy": {
      "name": "Predict the relation before naming the word",
      "steps": [
        "Translate the local clue into a simple meaning before looking at options.",
        "Substitute each candidate in the full sentence; test the relation and grammatical fit, not familiarity."
      ],
      "transfer": "A plausible topic word still fails if it changes the relationship."
    },
    "trim": "Talkative about others ↔ reluctant about Ethan → reserve = constraint/restraint.",
    "teacher": {
      "method": "Build the labeled chain: A storehouse of anecdotes → Reticent about Ethan Frome → No disapproval; reluctance to speak. Then ask students to predict the required relationship before revealing choices.",
      "misconception": "Misgiving suggests doubt or apprehension behind silence. The narrator says there is no hint of disapproval; the stated observation is reluctance to speak, not suspicion.",
      "prompt": "Which nearby phrase rules out turning her silence into disapproval of Ethan?",
      "check": "Ask students to reject A by identifying its exact failed condition, then explain the deciding evidence for B."
    },
    "correctEvidence": "No disapproval; reluctance to speak — Explicitly directs the meaning toward restraint rather than distrust.",
    "reviewStatus": "reviewed",
    "sourceSnapshotHash": "317c44f3eaaada76a256a7ef5398045a6ff396959c032d63008587d6f0d9a20b"
  },
  "m2q4": {
    "title": "Imagine the collision without the interfering ball",
    "domain": "Craft and Structure",
    "skill": "Words in Context",
    "pattern": "Actual event versus an unreal alternative",
    "task": "Predict “contrary to what actually occurred”: subjects imagine the path if an actual interfering ball were absent.",
    "independentAnswer": "C",
    "keyAtReview": "C",
    "breakdown": [
      {
        "role": "Actual event",
        "anchor": "One ball changes another’s path",
        "meaning": "Provides the observed causal situation."
      },
      {
        "role": "Imagined alteration",
        "anchor": "Remove the ball that changed the path",
        "meaning": "Constructs a scenario contrary to the observed event."
      },
      {
        "role": "Behavior",
        "anchor": "Eyes look toward that unreal trajectory",
        "meaning": "Supports imagining counterfactual scenarios."
      }
    ],
    "prediction": "Predict “contrary to what actually occurred”: subjects imagine the path if an actual interfering ball were absent.",
    "reason": "C: Subjects imagine where a ball would go if the interfering ball did not exist. That alternative to the actual event is counterfactual, not merely retrospective or analogous.",
    "visual": null,
    "distractors": {
      "A": {
        "tag": "Uncertainty confused with an alternative world",
        "appeal": "Ambivalent suggests mixed or uncertain judgments.",
        "error": "The described action is imagining a changed condition, not having conflicting attitudes."
      },
      "B": {
        "tag": "Looking back is insufficiently specific",
        "appeal": "Retrospective concerns events already observed.",
        "error": "The critical detail is altering an actual condition, not simply reviewing the past collision."
      },
      "D": {
        "tag": "Comparison without the required changed condition",
        "appeal": "Analogical reasoning compares similar cases.",
        "error": "The scenario removes an actual ball from the same event; no separate analogous event is supplied."
      }
    },
    "tempting": "B",
    "strategy": {
      "name": "Predict the relation before naming the word",
      "steps": [
        "Translate the local clue into a simple meaning before looking at options.",
        "Substitute each candidate in the full sentence; test the relation and grammatical fit, not familiarity."
      ],
      "transfer": "A plausible topic word still fails if it changes the relationship."
    },
    "trim": "Actual collision → imagine interfering ball absent → unreal alternative → counterfactual.",
    "teacher": {
      "method": "Build the labeled chain: One ball changes another’s path → Remove the ball that changed the path → Eyes look toward that unreal trajectory. Then ask students to predict the required relationship before revealing choices.",
      "misconception": "Retrospective concerns events already observed. The critical detail is altering an actual condition, not simply reviewing the past collision.",
      "prompt": "Are subjects replaying what happened, or changing one condition to imagine what did not happen?",
      "check": "Ask students to reject B by identifying its exact failed condition, then explain the deciding evidence for C."
    },
    "correctEvidence": "Eyes look toward that unreal trajectory — Supports imagining counterfactual scenarios.",
    "reviewStatus": "reviewed",
    "sourceSnapshotHash": "841cdb625a7f7e3aee2bb5369985fa5b53ce68aa3cd9b84bf98606d8e8e34c25"
  },
  "m2q5": {
    "title": "A wartime guide’s idea has continuing influence",
    "domain": "Craft and Structure",
    "skill": "Text Structure and Purpose",
    "pattern": "Introduce work → summarize principle → show implications",
    "task": "Predict the ordered moves: significant guide, entertainment-based propaganda principle, then broader continuing influence.",
    "independentAnswer": "D",
    "keyAtReview": "D",
    "breakdown": [
      {
        "role": "Introduction",
        "anchor": "Linebarger’s significant Army guide",
        "meaning": "Contrasts the guide’s importance with his more familiar fiction reputation."
      },
      {
        "role": "Core idea",
        "anchor": "Propaganda should entertain like popular films",
        "meaning": "Summarizes its central recommendation."
      },
      {
        "role": "Implications",
        "anchor": "US national-interest promotion still uses pop culture",
        "meaning": "Places the idea within an enduring policy approach."
      }
    ],
    "prediction": "Predict the ordered moves: significant guide, entertainment-based propaganda principle, then broader continuing influence.",
    "reason": "D: The text introduces the Army guide, summarizes its entertainment-based propaganda idea, then shows its continuing national influence. It does not describe a recent revival or establish a chronological development process.",
    "visual": {
      "kind": "logic",
      "caption": "Conceptual teaching map — summarizes the supplied reasoning; no source data are redrawn.",
      "nodes": [
        {
          "label": "Introduction",
          "text": "Linebarger’s significant Army guide"
        },
        {
          "label": "Core idea",
          "text": "Propaganda should entertain like popular films"
        },
        {
          "label": "Implications",
          "text": "US national-interest promotion still uses pop culture"
        }
      ],
      "contrast": "Army guide introduced → entertaining propaganda principle → continuing national-policy influence."
    },
    "distractors": {
      "A": {
        "tag": "A publication-centered opening",
        "appeal": "The passage distinguishes the guide from the author’s fiction reputation.",
        "error": "It does not end with a recent revival of interest; it describes continuing influence."
      },
      "B": {
        "tag": "A guide and its argument do appear",
        "appeal": "The central recommendation matches part of this description.",
        "error": "The text does not narrate the guide’s development or primarily describe repercussions in another field."
      },
      "C": {
        "tag": "Underappreciation is inferred from the contrast",
        "appeal": "Readers may know the fiction better than the Army work.",
        "error": "The ending concerns a national approach, not the influence of the idea identified in other works."
      }
    },
    "tempting": "C",
    "strategy": {
      "name": "Describe moves in order",
      "steps": [
        "Reduce each major sentence to its argumentative job.",
        "Match every move, in sequence; reject a choice that gets the opening right but invents the ending."
      ],
      "transfer": "A description of the topic is weaker than an accurate description of how the argument develops."
    },
    "trim": "Army guide introduced → entertaining propaganda principle → continuing national-policy influence.",
    "teacher": {
      "method": "Build the labeled chain: Linebarger’s significant Army guide → Propaganda should entertain like popular films → US national-interest promotion still uses pop culture. Then ask students to predict the required relationship before revealing choices.",
      "misconception": "Readers may know the fiction better than the Army work. The ending concerns a national approach, not the influence of the idea identified in other works.",
      "prompt": "Does the last sentence cite later books, or explain an enduring approach to promoting national interests?",
      "check": "Ask students to reject C by identifying its exact failed condition, then explain the deciding evidence for D."
    },
    "correctEvidence": "US national-interest promotion still uses pop culture — Places the idea within an enduring policy approach.",
    "reviewStatus": "reviewed",
    "sourceSnapshotHash": "9b3330aa67e817887bd05f208f8692f1d16f0252d9e8bb660feb7a1b196628c6"
  },
  "m2q6": {
    "title": "A root barrier is not a liquid barrier",
    "domain": "Craft and Structure",
    "skill": "Cross-Text Connections",
    "pattern": "Evaluate an overstated exclusion of alternative pathways",
    "task": "Predict that Text 2 calls the method insufficient to isolate CMN transfer, while accepting what it did successfully block.",
    "independentAnswer": "A",
    "keyAtReview": "A",
    "breakdown": [
      {
        "role": "Text 1 claim",
        "anchor": "All non-CMN pathways excluded",
        "meaning": "Treats the barrier as isolating fungal transfer."
      },
      {
        "role": "Text 2 concession",
        "anchor": "Roots really are kept apart",
        "meaning": "Accepts one protective feature of the design."
      },
      {
        "role": "Text 2 objection",
        "anchor": "Liquids still pass through",
        "meaning": "Leaves a competing nutrient-transfer pathway open."
      }
    ],
    "prediction": "Predict that Text 2 calls the method insufficient to isolate CMN transfer, while accepting what it did successfully block.",
    "reason": "A: Text 1 calls the barriers sufficient to exclude other pathways. Text 2 notes that liquid can still pass through, so it challenges the method’s claimed effectiveness rather than the study’s goal.",
    "visual": {
      "kind": "logic",
      "caption": "Conceptual teaching map — summarizes the supplied reasoning; no source data are redrawn.",
      "nodes": [
        {
          "label": "Text 1 claim",
          "text": "All non-CMN pathways excluded"
        },
        {
          "label": "Text 2 concession",
          "text": "Roots really are kept apart"
        },
        {
          "label": "Text 2 objection",
          "text": "Liquids still pass through"
        }
      ],
      "contrast": "T1: barriers isolate CMN → T2: liquids still pass → isolation claim overstated."
    },
    "distractors": {
      "B": {
        "tag": "Scientific disagreement mistaken for conflicting results",
        "appeal": "Both authors discuss studies of the same mechanism.",
        "error": "Text 2 introduces a design limitation, not another study with contradictory outcomes."
      },
      "C": {
        "tag": "Aim confused with success",
        "appeal": "Text 2 criticizes what the experiment can establish.",
        "error": "It does not dispute the researchers’ goal of testing nutrient transfer through CMNs."
      },
      "D": {
        "tag": "Two named studies encourage a mix-up inference",
        "appeal": "Text 1 contrasts Meng’s and He’s methods.",
        "error": "Text 2 specifically credits Meng’s root separation and identifies its remaining limitation; it does not say Text 1 confused the two studies."
      }
    },
    "tempting": "C",
    "strategy": {
      "name": "Match claim, author and target",
      "steps": [
        "State each author’s position on the exact shared issue.",
        "Test whether the response assigns each view to the right author and preserves its strength and scope."
      ],
      "transfer": "A phrase copied from one text can be wrong when assigned to the other author."
    },
    "trim": "T1: barriers isolate CMN → T2: liquids still pass → isolation claim overstated.",
    "teacher": {
      "method": "Build the labeled chain: All non-CMN pathways excluded → Roots really are kept apart → Liquids still pass through. Then ask students to predict the required relationship before revealing choices.",
      "misconception": "Text 2 criticizes what the experiment can establish. It does not dispute the researchers’ goal of testing nutrient transfer through CMNs.",
      "prompt": "Can researchers aim to isolate a pathway but use a design that fails to isolate it completely?",
      "check": "Ask students to reject C by identifying its exact failed condition, then explain the deciding evidence for A."
    },
    "correctEvidence": "Liquids still pass through — Leaves a competing nutrient-transfer pathway open.",
    "reviewStatus": "reviewed",
    "sourceSnapshotHash": "62e808ff0ceba70e69074127ca093d915367186b5a73f2be9074eebe05886e86"
  },
  "m2q7": {
    "title": "A repertoire book is a written source, not a remembered show",
    "domain": "Information and Ideas",
    "skill": "Central Ideas and Details",
    "pattern": "Distinguish source, copying direction and transmission method",
    "task": "Predict a booklet copied from a traveling performer’s text associated with the named area, not a transcription from memory.",
    "independentAnswer": "C",
    "keyAtReview": "C",
    "breakdown": [
      {
        "role": "Claim",
        "anchor": "Heege likely copied a minstrel’s repertoire book",
        "meaning": "Identifies an existing written source for the booklet."
      },
      {
        "role": "Evidence",
        "anchor": "Audience address and adaptable local jokes",
        "meaning": "These are features of material used in performance."
      },
      {
        "role": "Inference",
        "anchor": "The source belonged to a regional performer",
        "meaning": "Supports provenance without inventing the intended recipient."
      }
    ],
    "prediction": "Predict a booklet copied from a traveling performer’s text associated with the named area, not a transcription from memory.",
    "reason": "C: Wade proposes copying from a traveling minstrel’s repertoire book. The adaptable place-name jokes support a performer operating near the named towns. Recollection of a performance and copying as a gift are not claimed.",
    "visual": null,
    "distractors": {
      "A": {
        "tag": "Direction of copying reversed",
        "appeal": "The answer preserves both Heege and a local minstrel.",
        "error": "The passage makes the minstrel’s repertoire book the source, not the intended recipient of Heege’s copy."
      },
      "B": {
        "tag": "Place names turned into a textual history",
        "appeal": "Radford and Brackonwet feature in the supporting examples.",
        "error": "No removal of town names from the stories is reported."
      },
      "D": {
        "tag": "Performance features mistaken for oral transcription",
        "appeal": "Audience address and jokes strongly suggest performance.",
        "error": "The claim specifies copying a repertoire book; it does not say Heege reconstructed a show from memory."
      }
    },
    "tempting": "D",
    "strategy": {
      "name": "Match subject, central claim and scope",
      "steps": [
        "State the repeated topic and the claim connecting the supporting details.",
        "Reject an answer that substitutes one example, adds an unsupported cause, or broadens beyond the passage."
      ],
      "transfer": "A central idea must explain why the details belong together."
    },
    "trim": "Audience address + adaptable local jokes → minstrel repertoire book → Heege copied regional performer’s text.",
    "teacher": {
      "method": "Build the labeled chain: Heege likely copied a minstrel’s repertoire book → Audience address and adaptable local jokes → The source belonged to a regional performer. Then ask students to predict the required relationship before revealing choices.",
      "misconception": "Audience address and jokes strongly suggest performance. The claim specifies copying a repertoire book; it does not say Heege reconstructed a show from memory.",
      "prompt": "Do performance-like features identify the kind of source, or establish that Heege memorized a live show?",
      "check": "Ask students to reject D by identifying its exact failed condition, then explain the deciding evidence for C."
    },
    "correctEvidence": "The source belonged to a regional performer — Supports provenance without inventing the intended recipient.",
    "reviewStatus": "reviewed",
    "sourceSnapshotHash": "a12f6c2cd208efbe584c5561f702d12c911f1e9f574ea2808d1e2800c1eac385"
  },
  "m2q8": {
    "title": "Studying supplies knowledge; doing generates insights",
    "domain": "Information and Ideas",
    "skill": "Central Ideas and Details",
    "pattern": "Foundation → creative application",
    "task": "Predict that creative philosophical work applies knowledge of earlier thinkers acquired through study, rather than abandoning it.",
    "independentAnswer": "A",
    "keyAtReview": "A",
    "breakdown": [
      {
        "role": "Foundation",
        "anchor": "Study foundational texts and figures",
        "meaning": "Provides the historical knowledge used by both approaches."
      },
      {
        "role": "Application",
        "anchor": "Doing philosophy is creative and self-directed",
        "meaning": "Moves beyond knowing the inherited views."
      },
      {
        "role": "Relationship",
        "anchor": "Past thinkers become interlocutors",
        "meaning": "Their ideas inform imagined dialogue that enables new insights."
      }
    ],
    "prediction": "Predict that creative philosophical work applies knowledge of earlier thinkers acquired through study, rather than abandoning it.",
    "reason": "A: Studying supplies knowledge of past thinkers; doing philosophy creatively uses that knowledge in dialogue to generate insights. The text does not require rejecting accepted ideas or abandoning scholarly standards.",
    "visual": null,
    "distractors": {
      "B": {
        "tag": "Creativity confused with practical problem solving",
        "appeal": "Doing philosophy applies acquired expertise.",
        "error": "The passage concerns enduring questions of existence and knowledge, not specifically concrete practical solutions."
      },
      "C": {
        "tag": "Independence exaggerated into rejection of scholarship",
        "appeal": "Doing is self-directed rather than merely historical.",
        "error": "The text does not say it departs from scholarly inquiry or its norms."
      },
      "D": {
        "tag": "Dialogue mistaken for required opposition",
        "appeal": "Interlocutors can disagree and create new insights.",
        "error": "The passage does not require challenging past views, especially popular ones; creative dialogue need not take that form."
      }
    },
    "tempting": "D",
    "strategy": {
      "name": "Match subject, central claim and scope",
      "steps": [
        "State the repeated topic and the claim connecting the supporting details.",
        "Reject an answer that substitutes one example, adds an unsupported cause, or broadens beyond the passage."
      ],
      "transfer": "A central idea must explain why the details belong together."
    },
    "trim": "Study past views → converse with past thinkers → generate new philosophical insights.",
    "teacher": {
      "method": "Build the labeled chain: Study foundational texts and figures → Doing philosophy is creative and self-directed → Past thinkers become interlocutors. Then ask students to predict the required relationship before revealing choices.",
      "misconception": "Interlocutors can disagree and create new insights. The passage does not require challenging past views, especially popular ones; creative dialogue need not take that form.",
      "prompt": "Can a philosopher develop a new insight by extending an older view rather than refuting it?",
      "check": "Ask students to reject D by identifying its exact failed condition, then explain the deciding evidence for A."
    },
    "correctEvidence": "Past thinkers become interlocutors — Their ideas inform imagined dialogue that enables new insights.",
    "reviewStatus": "reviewed",
    "sourceSnapshotHash": "744618a22041941243c86cfa382d19a0ff2ded5556f9e0adc08c52006f77f86b"
  },
  "m2q9": {
    "title": "A shared material culture need not have arrived by trade",
    "domain": "Information and Ideas",
    "skill": "Command of Evidence · Textual",
    "pattern": "Weaken necessity by supplying an alternative route",
    "task": "Predict a way the spices and tool-making practices could arrive without commercial exchange between the two regions.",
    "independentAnswer": "B",
    "keyAtReview": "B",
    "breakdown": [
      {
        "role": "Evidence",
        "anchor": "South Asian spices and similar grinding tools at OC Eo",
        "meaning": "Shows a cultural/material connection."
      },
      {
        "role": "Claim",
        "anchor": "There must have been a trade link",
        "meaning": "Makes trade necessary to explain the connection."
      },
      {
        "role": "Alternative",
        "anchor": "Migration can carry tools and spices",
        "meaning": "Provides a plausible nontrade route for the same evidence."
      }
    ],
    "prediction": "Predict a way the spices and tool-making practices could arrive without commercial exchange between the two regions.",
    "reason": "B: Migration could bring South Asian spices and tools to Southeast Asia without trade. It provides an alternative explanation for the findings. Trade through Malaysia would instead support an indirect connection.",
    "visual": {
      "kind": "logic",
      "caption": "Conceptual teaching map — summarizes the supplied reasoning; no source data are redrawn.",
      "nodes": [
        {
          "label": "Evidence",
          "text": "South Asian spices and similar grinding tools at OC Eo"
        },
        {
          "label": "Claim",
          "text": "There must have been a trade link"
        },
        {
          "label": "Alternative",
          "text": "Migration can carry tools and spices"
        }
      ],
      "contrast": "Similar tools + spices → trade inferred; migration offers alternative transport → inference weakened."
    },
    "distractors": {
      "A": {
        "tag": "More artifacts seem like a useful comparison",
        "appeal": "It broadens the evidence for a South Asia–Southeast Asia connection.",
        "error": "Additional imported-looking objects do not challenge trade as the explanation; they are compatible with it."
      },
      "C": {
        "tag": "Indirect trade mistaken for no trade",
        "appeal": "Malaysia is an intermediate trading partner.",
        "error": "The conclusion expressly permits indirect trade, so a shared intermediary supports rather than weakens that possibility."
      },
      "D": {
        "tag": "A different origin for some spices",
        "appeal": "It suggests not every recovered spice came from South Asia.",
        "error": "The South Asian turmeric and tool similarity still require explanation; another spice source does not remove their evidential force."
      }
    },
    "tempting": "C",
    "strategy": {
      "name": "Test every part of the exact claim",
      "steps": [
        "Turn the claim into separate conditions the evidence must satisfy.",
        "Compare each candidate with those conditions; shared subject matter alone establishes no support."
      ],
      "transfer": "Evidence for half a compound claim is not enough."
    },
    "trim": "Similar tools + spices → trade inferred; migration offers alternative transport → inference weakened.",
    "teacher": {
      "method": "Build the labeled chain: South Asian spices and similar grinding tools at OC Eo → There must have been a trade link → Migration can carry tools and spices. Then ask students to predict the required relationship before revealing choices.",
      "misconception": "Malaysia is an intermediate trading partner. The conclusion expressly permits indirect trade, so a shared intermediary supports rather than weakens that possibility.",
      "prompt": "Does the conclusion require direct trade? Which phrase prevents Malaysia from being a counterexample?",
      "check": "Ask students to reject C by identifying its exact failed condition, then explain the deciding evidence for B."
    },
    "correctEvidence": "Migration can carry tools and spices — Provides a plausible nontrade route for the same evidence.",
    "reviewStatus": "reviewed",
    "sourceSnapshotHash": "6295508e86fe7162fe75f66d833b28683728883f8fd3fdd8450d4ae375bbc248"
  },
  "m2q11": {
    "title": "Accuracy means distance from the measured bars",
    "domain": "Information and Ideas",
    "skill": "Command of Evidence · Quantitative",
    "pattern": "Compare predictive error, not just model magnitudes",
    "task": "Predict a comparison of model estimates with the measured baseline; higher predicted values alone do not establish better accuracy.",
    "independentAnswer": "C",
    "keyAtReview": "C",
    "breakdown": [
      {
        "role": "Criterion",
        "anchor": "Best model = closest to measured proportions",
        "meaning": "Turns the general claim into an error comparison."
      },
      {
        "role": "Preferences",
        "anchor": "US2/CI2 estimates around 0.3–0.5",
        "meaning": "These low estimates are far below measured values near 0.8."
      },
      {
        "role": "Density",
        "anchor": "Estimates closer to measured two-location proportions",
        "meaning": "Supports emphasizing density rather than preferences."
      }
    ],
    "prediction": "Predict a comparison of model estimates with the measured baseline; higher predicted values alone do not establish better accuracy.",
    "reason": "C: Preference-emphasis estimates for US 2 and CI 2 are roughly 0.3–0.5, far below measured values near 0.8. Density-emphasis estimates are closer, supporting the claimed improvement. D misstates the US density estimate as an overestimate.",
    "visual": {
      "kind": "evidence-table",
      "caption": "Conceptual teaching map — summarizes the supplied reasoning; no source data are redrawn.",
      "nodes": [
        {
          "label": "Criterion",
          "text": "Best model = closest to measured proportions"
        },
        {
          "label": "Preferences",
          "text": "US2/CI2 estimates around 0.3–0.5"
        },
        {
          "label": "Density",
          "text": "Estimates closer to measured two-location proportions"
        }
      ],
      "contrast": "Measured two-stop cycles ≈0.8 → preference model too low → density model closer."
    },
    "distractors": {
      "A": {
        "tag": "Correct-looking model estimates, reversed conclusion",
        "appeal": "Density estimates are higher than preference estimates.",
        "error": "The measured bars are also high, so these density estimates are closer, not farther, from the observations."
      },
      "B": {
        "tag": "A true ranking that does not test fit",
        "appeal": "Two-location patterns are predicted to be frequent in both models.",
        "error": "Being the most common category does not show which predicted proportions are closer to measured values."
      },
      "D": {
        "tag": "Nearly correct comparison with one false clause",
        "appeal": "It correctly notes preferences below the measurements.",
        "error": "The density model’s US2 estimate is below its measured bar, so calling both US2 and CI2 overestimates is false."
      }
    },
    "tempting": "D",
    "strategy": {
      "name": "Match label, coordinate and required condition",
      "steps": [
        "Translate the claim into a concrete test such as zero, greater than, or change over time.",
        "Find the named series and coordinate before comparing values; verify every time or group named."
      ],
      "transfer": "Do not replace “absent” with “small,” or a range with an invented exact value."
    },
    "trim": "Measured two-stop cycles ≈0.8 → preference model too low → density model closer.",
    "teacher": {
      "method": "Build the labeled chain: Best model = closest to measured proportions → US2/CI2 estimates around 0.3–0.5 → Estimates closer to measured two-location proportions. Then ask students to predict the required relationship before revealing choices.",
      "misconception": "It correctly notes preferences below the measurements. The density model’s US2 estimate is below its measured bar, so calling both US2 and CI2 overestimates is false.",
      "prompt": "Before accepting D, is the white US2 density bar above or below the measured gray bar?",
      "check": "Ask students to reject D by identifying its exact failed condition, then explain the deciding evidence for C."
    },
    "correctEvidence": "Estimates closer to measured two-location proportions — Supports emphasizing density rather than preferences.",
    "reviewStatus": "reviewed",
    "sourceSnapshotHash": "d60008c61c72a0595ff1b7ce57ff27865989c1105f3e166c19717878b9124424"
  },
  "m2q12": {
    "title": "An unsolved bottleneck remains an operational problem",
    "domain": "Information and Ideas",
    "skill": "Inferences",
    "pattern": "Demand growth + immature solutions → continued difficulty",
    "task": "Predict continued last-mile difficulty while proposed fixes remain impractical; do not invent geographical successes or revised consumer promises.",
    "independentAnswer": "B",
    "keyAtReview": "B",
    "breakdown": [
      {
        "role": "Pressure",
        "anchor": "More parcels and next-day expectations",
        "meaning": "Creates the delivery bottleneck."
      },
      {
        "role": "Attempt",
        "anchor": "Self-service lockers and other innovations",
        "meaning": "Shows companies are looking for solutions."
      },
      {
        "role": "Limit",
        "anchor": "Innovations create obstacles and are not ready",
        "meaning": "Supports continued struggle until workable approaches emerge."
      }
    ],
    "prediction": "Predict continued last-mile difficulty while proposed fixes remain impractical; do not invent geographical successes or revised consumer promises.",
    "reason": "B: Growing parcel demand creates a bottleneck, and proposed innovations still have implementation problems. Continuing difficulty until workable solutions emerge follows directly; there is no evidence that the incentive to solve it disappears.",
    "visual": {
      "kind": "logic",
      "caption": "Conceptual teaching map — summarizes the supplied reasoning; no source data are redrawn.",
      "nodes": [
        {
          "label": "Pressure",
          "text": "More parcels and next-day expectations"
        },
        {
          "label": "Attempt",
          "text": "Self-service lockers and other innovations"
        },
        {
          "label": "Limit",
          "text": "Innovations create obstacles and are not ready"
        }
      ],
      "contrast": "More parcels + next-day expectations → bottleneck; innovations immature → delivery struggles continue."
    },
    "distractors": {
      "A": {
        "tag": "A plausible business response",
        "appeal": "Changing customer expectations could reduce pressure.",
        "error": "The passage never says companies will limit next-day promises to widely available products."
      },
      "C": {
        "tag": "Partial success sounds moderate",
        "appeal": "Innovations might eventually work in some places.",
        "error": "The text provides no regional evidence allowing a prediction of success in many areas but not others."
      },
      "D": {
        "tag": "Difficulty mistaken for lack of motivation",
        "appeal": "The companies have not solved the bottleneck.",
        "error": "Growing demand and experiments indicate strong incentive to solve it, not little incentive."
      }
    },
    "tempting": "C",
    "strategy": {
      "name": "Carry the stated relationship one step further",
      "steps": [
        "Connect only the facts and mechanism actually provided.",
        "Choose the smallest conclusion that follows; reject invented timing, quantities or causes."
      ],
      "transfer": "A plausible outside fact is not an inference unless the supplied premises license it."
    },
    "trim": "More parcels + next-day expectations → bottleneck; innovations immature → delivery struggles continue.",
    "teacher": {
      "method": "Build the labeled chain: More parcels and next-day expectations → Self-service lockers and other innovations → Innovations create obstacles and are not ready. Then ask students to predict the required relationship before revealing choices.",
      "misconception": "Innovations might eventually work in some places. The text provides no regional evidence allowing a prediction of success in many areas but not others.",
      "prompt": "Does a cautious-sounding regional prediction become supported merely because it is not absolute?",
      "check": "Ask students to reject C by identifying its exact failed condition, then explain the deciding evidence for B."
    },
    "correctEvidence": "Innovations create obstacles and are not ready — Supports continued struggle until workable approaches emerge.",
    "reviewStatus": "reviewed",
    "sourceSnapshotHash": "47f3fd8ea7b64ec406e927a4cb4a9c7d2bac399814dc8bda1493308202041a64"
  },
  "m2q13": {
    "title": "Temporary maternal similarity does not exclude environment",
    "domain": "Information and Ideas",
    "skill": "Inferences",
    "pattern": "Weigh competing explanations without overstating primacy",
    "task": "Predict a cautious social-learning interpretation that weakens over time while leaving environmental influence possible.",
    "independentAnswer": "C",
    "keyAtReview": "C",
    "breakdown": [
      {
        "role": "Social signal",
        "anchor": "Mother–daughter correlation fades by year five",
        "meaning": "Consistent with an early learned dietary pattern that weakens."
      },
      {
        "role": "Environmental signal",
        "anchor": "Unrelated same-habitat correlation modest",
        "meaning": "Leaves environmental constraints possible."
      },
      {
        "role": "Genetic comparison",
        "anchor": "Other relatives no more correlated than unrelated bears",
        "meaning": "Does not provide strong support for genetics."
      }
    ],
    "prediction": "Predict a cautious social-learning interpretation that weakens over time while leaving environmental influence possible.",
    "reason": "C: Mother–daughter similarity fades, supporting temporary social learning. Modest habitat correlations leave environmental effects possible, while nonmaternal relatives provide little genetic support. C preserves these limits; D makes social learning primary too confidently.",
    "visual": {
      "kind": "logic",
      "caption": "Conceptual teaching map — summarizes the supplied reasoning; no source data are redrawn.",
      "nodes": [
        {
          "label": "Social signal",
          "text": "Mother–daughter correlation fades by year five"
        },
        {
          "label": "Environmental signal",
          "text": "Unrelated same-habitat correlation modest"
        },
        {
          "label": "Genetic comparison",
          "text": "Other relatives no more correlated than unrelated bears"
        }
      ],
      "contrast": "Mother similarity fades → temporary learning; modest habitat link → environmental role still possible; weak genetic evidence."
    },
    "distractors": {
      "A": {
        "tag": "Begins with plausible mixed causes",
        "appeal": "Social learning and resources both appear in the study.",
        "error": "Its final assertion of a significant genetic contribution conflicts with the lack of excess correlation among nonmaternal relatives."
      },
      "B": {
        "tag": "Diet changes over time",
        "appeal": "The maternal pattern disappears, so environment may matter.",
        "error": "That does not rule out the initial social-learning effect or establish environmental fluctuation as the sole explanation."
      },
      "D": {
        "tag": "Tracks the maternal pattern closely",
        "appeal": "Similarity during early independence followed by fading matches part of the evidence.",
        "error": "Primarily social learning is stronger than the comparisons establish, and individual foraging habits developing are not directly demonstrated; C retains environmental uncertainty."
      }
    },
    "tempting": "D",
    "strategy": {
      "name": "Carry the stated relationship one step further",
      "steps": [
        "Connect only the facts and mechanism actually provided.",
        "Choose the smallest conclusion that follows; reject invented timing, quantities or causes."
      ],
      "transfer": "A plausible outside fact is not an inference unless the supplied premises license it."
    },
    "trim": "Mother similarity fades → temporary learning; modest habitat link → environmental role still possible; weak genetic evidence.",
    "teacher": {
      "method": "Build the labeled chain: Mother–daughter correlation fades by year five → Unrelated same-habitat correlation modest → Other relatives no more correlated than unrelated bears. Then ask students to predict the required relationship before revealing choices.",
      "misconception": "Similarity during early independence followed by fading matches part of the evidence. Primarily social learning is stronger than the comparisons establish, and individual foraging habits developing are not directly demonstrated; C retains environmental uncertainty.",
      "prompt": "Which choice preserves the unresolved environmental contribution instead of turning a possible social effect into the primary cause?",
      "check": "Ask students to reject D by identifying its exact failed condition, then explain the deciding evidence for C."
    },
    "correctEvidence": "Other relatives no more correlated than unrelated bears — Does not provide strong support for genetics.",
    "reviewStatus": "reviewed",
    "sourceSnapshotHash": "d758e54e382a890290d59285e5183c6d5903d184e00ce4081b80064ca804af92"
  },
  "m2q14": {
    "title": "The possessive refers to one social media post",
    "domain": "Standard English Conventions",
    "skill": "Form, Structure, and Sense",
    "pattern": "Singular possessive pronoun versus contraction",
    "task": "Predict the singular possessive “its”: the contents belong to one post, not to the researchers or posts collectively.",
    "independentAnswer": "D",
    "keyAtReview": "D",
    "breakdown": [
      {
        "role": "Antecedent",
        "anchor": "A social media post",
        "meaning": "The thing whose contents are analyzed is singular."
      },
      {
        "role": "Required relation",
        "anchor": "The post’s contents",
        "meaning": "The blank expresses possession rather than a new clause."
      },
      {
        "role": "Form",
        "anchor": "Its contents",
        "meaning": "Singular possessive its has no apostrophe."
      }
    ],
    "prediction": "Predict the singular possessive “its”: the contents belong to one post, not to the researchers or posts collectively.",
    "reason": "D: “Its” refers to the singular social media post and modifies “contents.” “It’s” means “it is,” while “their” would incorrectly replace that singular reference with a plural one.",
    "visual": {
      "kind": "syntax",
      "caption": "Conceptual teaching map — summarizes the supplied reasoning; no source data are redrawn.",
      "nodes": [
        {
          "label": "Antecedent",
          "text": "A social media post"
        },
        {
          "label": "Required relation",
          "text": "The post’s contents"
        },
        {
          "label": "Form",
          "text": "Its contents"
        }
      ],
      "contrast": "A social media post → its contents; singular possessive, no apostrophe."
    },
    "distractors": {
      "A": {
        "tag": "Plural people nearby",
        "appeal": "Researchers is plural and may attract they.",
        "error": "They’re means they are; a contraction cannot modify contents as the required possessive."
      },
      "B": {
        "tag": "Apostrophe mistaken for possession",
        "appeal": "It’s looks like the noun possessive pattern students know.",
        "error": "It’s expands to it is or it has, neither of which fits before contents in this structure."
      },
      "C": {
        "tag": "Plural noun attraction",
        "appeal": "Researchers and later posts are plural.",
        "error": "The immediate relation is a singular post and its contents; their selects the wrong antecedent."
      }
    },
    "tempting": "B",
    "strategy": {
      "name": "Locate the controlling structure",
      "steps": [
        "Strip away intervening modifiers and identify the controlling subject, verb or clause.",
        "Compare what each choice changes and restore the complete sentence to check that structure."
      ],
      "transfer": "A nearby plural noun or natural-sounding phrase does not determine the required form."
    },
    "trim": "A social media post → its contents; singular possessive, no apostrophe.",
    "teacher": {
      "method": "Build the labeled chain: A social media post → The post’s contents → Its contents. Then ask students to predict the required relationship before revealing choices.",
      "misconception": "It’s looks like the noun possessive pattern students know. It’s expands to it is or it has, neither of which fits before contents in this structure.",
      "prompt": "Expand it’s aloud. Does “and it is contents” express the relation the sentence needs?",
      "check": "Ask students to reject B by identifying its exact failed condition, then explain the deciding evidence for D."
    },
    "correctEvidence": "Its contents — Singular possessive its has no apostrophe.",
    "reviewStatus": "reviewed",
    "sourceSnapshotHash": "2f296961800237e8ca74166f7b96d66691a33982033ac0d67029ec55270c727a"
  },
  "m2q15": {
    "title": "A mission’s duration modifies the next clause",
    "domain": "Standard English Conventions",
    "skill": "Boundaries",
    "pattern": "Complete launch statement → new sentence with opening participle",
    "task": "Predict a full stop after the mission identifier, followed by “Lasting…” attached to the mission in the next sentence.",
    "independentAnswer": "D",
    "keyAtReview": "D",
    "breakdown": [
      {
        "role": "First clause",
        "anchor": "Discovery blasted off, commencing Mission STS-51-D",
        "meaning": "Completes the account of the launch."
      },
      {
        "role": "Duration phrase",
        "anchor": "Lasting six days and twenty-three hours",
        "meaning": "Is a nonfinite modifier that can begin the next sentence."
      },
      {
        "role": "Second clause",
        "anchor": "The mission ended when the shuttle landed",
        "meaning": "Supplies the next complete main clause."
      }
    ],
    "prediction": "Predict a full stop after the mission identifier, followed by “Lasting…” attached to the mission in the next sentence.",
    "reason": "D: The launch statement and “the mission ended” are separate independent clauses. A period closes the first; “Lasting six days and twenty-three hours” then modifies the mission in the second sentence.",
    "visual": {
      "kind": "syntax",
      "caption": "Conceptual teaching map — summarizes the supplied reasoning; no source data are redrawn.",
      "nodes": [
        {
          "label": "First clause",
          "text": "Discovery blasted off, commencing Mission STS-51-D"
        },
        {
          "label": "Duration phrase",
          "text": "Lasting six days and twenty-three hours"
        },
        {
          "label": "Second clause",
          "text": "The mission ended when the shuttle landed"
        }
      ],
      "contrast": "Discovery commenced mission. Lasting six days…, the mission ended → separate complete statements."
    },
    "distractors": {
      "A": {
        "tag": "Finite duration clause seems informative",
        "appeal": "It lasted naturally describes mission duration.",
        "error": "The comma would splice the launch clause and it lasted clause; the later mission ended creates another unjoined clause."
      },
      "B": {
        "tag": "The modifier itself is plausible",
        "appeal": "Lasting can introduce duration without a finite verb.",
        "error": "The later the mission ended remains a second independent clause joined to the launch only by commas."
      },
      "C": {
        "tag": "No punctuation obscures clause boundaries",
        "appeal": "Mission STS-51-D lasting can sound like a continuous noun description.",
        "error": "The two independent assertions still lack a proper boundary, and the duration phrase does not repair that."
      }
    },
    "tempting": "B",
    "strategy": {
      "name": "Classify both sides of the proposed boundary",
      "steps": [
        "Mark the complete clause and any dependent clause or appositive around the blank.",
        "Test the punctuation against that structure before judging rhythm or length."
      ],
      "transfer": "Long sentences do not automatically need a semicolon; grammatical units determine the boundary."
    },
    "trim": "Discovery commenced mission. Lasting six days…, the mission ended → separate complete statements.",
    "teacher": {
      "method": "Build the labeled chain: Discovery blasted off, commencing Mission STS-51-D → Lasting six days and twenty-three hours → The mission ended when the shuttle landed. Then ask students to predict the required relationship before revealing choices.",
      "misconception": "Lasting can introduce duration without a finite verb. The later the mission ended remains a second independent clause joined to the launch only by commas.",
      "prompt": "After inserting B, locate “blasted” and “ended.” What joins their independent clauses?",
      "check": "Ask students to reject B by identifying its exact failed condition, then explain the deciding evidence for D."
    },
    "correctEvidence": "The mission ended when the shuttle landed — Supplies the next complete main clause.",
    "reviewStatus": "reviewed",
    "reviewNote": "The stored passage renders the shuttle name as “D iscovery,” a likely transcription spacing artifact. Original question data are left unchanged in this upgrade.",
    "sourceSnapshotHash": "f210bde34571a74838d9eca6723d9d2f91d8d1bd382cb28d9a6345a4580d10cb"
  },
  "m2q16": {
    "title": "Interactive features reveal a vision",
    "domain": "Standard English Conventions",
    "skill": "Form, Structure, and Sense",
    "pattern": "Agreement across an intervening patent example",
    "task": "Reduce to “interactive features reveal an impressive vision”; ignore the singular button inside the example.",
    "independentAnswer": "B",
    "keyAtReview": "B",
    "breakdown": [
      {
        "role": "Subject",
        "anchor": "Interactive features",
        "meaning": "Plural head noun controls the main verb."
      },
      {
        "role": "Interruptions",
        "anchor": "Described in patent — such as a button…",
        "meaning": "These descriptions contain other nouns/verbs but do not change the main subject."
      },
      {
        "role": "Predicate",
        "anchor": "Reveal an early vision of hypertext",
        "meaning": "A finite plural verb completes the main clause."
      }
    ],
    "prediction": "Reduce to “interactive features reveal an impressive vision”; ignore the singular button inside the example.",
    "reason": "B: The plural subject “features” requires the finite plural verb “reveal.” The long patent description and dash pair interrupt subject–verb connection; “revealing” would supply no main verb.",
    "visual": {
      "kind": "syntax",
      "caption": "Conceptual teaching map — summarizes the supplied reasoning; no source data are redrawn.",
      "nodes": [
        {
          "label": "Subject",
          "text": "Interactive features"
        },
        {
          "label": "Interruptions",
          "text": "Described in patent — such as a button…"
        },
        {
          "label": "Predicate",
          "text": "Reveal an early vision of hypertext"
        }
      ],
      "contrast": "Interactive features — patent examples — reveal early hypertext vision."
    },
    "distractors": {
      "A": {
        "tag": "An -ing description is plausible",
        "appeal": "Revealing can describe what the features do.",
        "error": "The main clause has no other finite predicate after the subject; revealing leaves it incomplete."
      },
      "C": {
        "tag": "Singular example attracts agreement",
        "appeal": "Button is singular and close to the blank.",
        "error": "Button sits inside an example; plural features requires reveal, not reveals."
      },
      "D": {
        "tag": "Singular agreement disguised by tense",
        "appeal": "Has revealed forms a complete verb phrase.",
        "error": "Its auxiliary has still fails agreement with plural features; tense cannot repair number mismatch."
      }
    },
    "tempting": "C",
    "strategy": {
      "name": "Locate the controlling structure",
      "steps": [
        "Strip away intervening modifiers and identify the controlling subject, verb or clause.",
        "Compare what each choice changes and restore the complete sentence to check that structure."
      ],
      "transfer": "A nearby plural noun or natural-sounding phrase does not determine the required form."
    },
    "trim": "Interactive features — patent examples — reveal early hypertext vision.",
    "teacher": {
      "method": "Build the labeled chain: Interactive features → Described in patent — such as a button… → Reveal an early vision of hypertext. Then ask students to predict the required relationship before revealing choices.",
      "misconception": "Button is singular and close to the blank. Button sits inside an example; plural features requires reveal, not reveals.",
      "prompt": "Which noun remains the subject when the dash-enclosed example is removed?",
      "check": "Ask students to reject C by identifying its exact failed condition, then explain the deciding evidence for B."
    },
    "correctEvidence": "Reveal an early vision of hypertext — A finite plural verb completes the main clause.",
    "reviewStatus": "reviewed",
    "sourceSnapshotHash": "c7357077b6e4e786c891f7c498b5c6ef510e13e07dea186168d668df15e97a53"
  },
  "m2q17": {
    "title": "Two layers of plural possession",
    "domain": "Standard English Conventions",
    "skill": "Form, Structure, and Sense",
    "pattern": "Novels own protagonists; protagonists own experiences",
    "task": "Predict two plural possessives: “novels’ protagonists’ experiences.”",
    "independentAnswer": "C",
    "keyAtReview": "C",
    "breakdown": [
      {
        "role": "Owners",
        "anchor": "Two novels",
        "meaning": "Their plural possessive is novels’."
      },
      {
        "role": "Second owners",
        "anchor": "Protagonists in those novels",
        "meaning": "Their plural possessive is protagonists’."
      },
      {
        "role": "Possession",
        "anchor": "The protagonists’ experiences",
        "meaning": "Both levels must be marked before experiences."
      }
    ],
    "prediction": "Predict two plural possessives: “novels’ protagonists’ experiences.”",
    "reason": "C: Two novels possess protagonists, and those protagonists possess experiences. Both plural nouns therefore take an apostrophe after s: “novels’ protagonists’ experiences.”",
    "visual": {
      "kind": "syntax",
      "caption": "Conceptual teaching map — summarizes the supplied reasoning; no source data are redrawn.",
      "nodes": [
        {
          "label": "Owners",
          "text": "Two novels"
        },
        {
          "label": "Second owners",
          "text": "Protagonists in those novels"
        },
        {
          "label": "Possession",
          "text": "The protagonists’ experiences"
        }
      ],
      "contrast": "Two novels → novels’; their protagonists → protagonists’; both possess experiences."
    },
    "distractors": {
      "A": {
        "tag": "One apostrophe placement is correct",
        "appeal": "Protagonists’ correctly marks multiple protagonists’ experiences.",
        "error": "Novel’s marks one novel, but the sentence compares protagonists from two novels."
      },
      "B": {
        "tag": "Correct first layer",
        "appeal": "Novels’ correctly refers to two books.",
        "error": "Protagonists lacks the apostrophe needed to mark their ownership of experiences."
      },
      "D": {
        "tag": "Familiar singular possessive pattern",
        "appeal": "Both nouns receive an apostrophe-s.",
        "error": "The sentence concerns two novels and their protagonists, so singular novel’s and protagonist’s give the wrong number."
      }
    },
    "tempting": "A",
    "strategy": {
      "name": "Locate the controlling structure",
      "steps": [
        "Strip away intervening modifiers and identify the controlling subject, verb or clause.",
        "Compare what each choice changes and restore the complete sentence to check that structure."
      ],
      "transfer": "A nearby plural noun or natural-sounding phrase does not determine the required form."
    },
    "trim": "Two novels → novels’; their protagonists → protagonists’; both possess experiences.",
    "teacher": {
      "method": "Build the labeled chain: Two novels → Protagonists in those novels → The protagonists’ experiences. Then ask students to predict the required relationship before revealing choices.",
      "misconception": "Protagonists’ correctly marks multiple protagonists’ experiences. Novel’s marks one novel, but the sentence compares protagonists from two novels.",
      "prompt": "Read the ownership chain from right to left: whose experiences, and protagonists of how many novels?",
      "check": "Ask students to reject A by identifying its exact failed condition, then explain the deciding evidence for C."
    },
    "correctEvidence": "The protagonists’ experiences — Both levels must be marked before experiences.",
    "reviewStatus": "reviewed",
    "sourceSnapshotHash": "2a0806672e0e2ec6b890149a720e802192ac3b7e28753806e63420d40abbd3e8"
  },
  "m2q18": {
    "title": "The reputation has overshadowed the editing career",
    "domain": "Standard English Conventions",
    "skill": "Boundaries",
    "pattern": "Paired commas around a nonessential participial description",
    "task": "Predict a comma opening the “bolstered by…” description, matching the comma before “has perhaps overshadowed.”",
    "independentAnswer": "B",
    "keyAtReview": "B",
    "breakdown": [
      {
        "role": "Main subject",
        "anchor": "Roger Angell’s reputation",
        "meaning": "The sentence is about the reputation’s effect."
      },
      {
        "role": "Description",
        "anchor": "Bolstered by dozens of essays",
        "meaning": "Adds nonessential support for that reputation."
      },
      {
        "role": "Main predicate",
        "anchor": "Has perhaps overshadowed his editing career",
        "meaning": "Already supplies the finite verb the subject needs."
      }
    ],
    "prediction": "Predict a comma opening the “bolstered by…” description, matching the comma before “has perhaps overshadowed.”",
    "reason": "B: The subject is “Roger Angell’s reputation” and the main verb is “has…overshadowed.” The comma after “time” begins the nonessential “bolstered by…” description, already closed by the later comma.",
    "visual": {
      "kind": "syntax",
      "caption": "Conceptual teaching map — summarizes the supplied reasoning; no source data are redrawn.",
      "nodes": [
        {
          "label": "Main subject",
          "text": "Roger Angell’s reputation"
        },
        {
          "label": "Description",
          "text": "Bolstered by dozens of essays"
        },
        {
          "label": "Main predicate",
          "text": "Has perhaps overshadowed his editing career"
        }
      ],
      "contrast": "Reputation, bolstered by essays, has overshadowed editing career → paired commas; one main verb."
    },
    "distractors": {
      "A": {
        "tag": "An added finite verb sounds fluent locally",
        "appeal": "Time was bolstered creates a familiar-looking verb form.",
        "error": "Reputation already takes has overshadowed later; was introduces an unjoined finite predicate and does not mark the description properly."
      },
      "C": {
        "tag": "Past-time background encourages a past perfect",
        "appeal": "Had been bolstered makes sense as a separate predicate.",
        "error": "The actual construction needs a parenthetical description, not a second finite verb before has overshadowed."
      },
      "D": {
        "tag": "Comma plus verb seems to signal an aside",
        "appeal": "The comma begins to separate material.",
        "error": "The inserted was still creates an unjoined finite predicate; a comma cannot license it before bolstered."
      }
    },
    "tempting": "A",
    "strategy": {
      "name": "Classify both sides of the proposed boundary",
      "steps": [
        "Mark the complete clause and any dependent clause or appositive around the blank.",
        "Test the punctuation against that structure before judging rhythm or length."
      ],
      "transfer": "Long sentences do not automatically need a semicolon; grammatical units determine the boundary."
    },
    "trim": "Reputation, bolstered by essays, has overshadowed editing career → paired commas; one main verb.",
    "teacher": {
      "method": "Build the labeled chain: Roger Angell’s reputation → Bolstered by dozens of essays → Has perhaps overshadowed his editing career. Then ask students to predict the required relationship before revealing choices.",
      "misconception": "Time was bolstered creates a familiar-looking verb form. Reputation already takes has overshadowed later; was introduces an unjoined finite predicate and does not mark the description properly.",
      "prompt": "Bracket the whole bolstered phrase. What subject–verb pair remains outside it?",
      "check": "Ask students to reject A by identifying its exact failed condition, then explain the deciding evidence for B."
    },
    "correctEvidence": "Has perhaps overshadowed his editing career — Already supplies the finite verb the subject needs.",
    "reviewStatus": "reviewed",
    "sourceSnapshotHash": "10c476fd3d987895d55bdff6b7c37fceb23c5183abfa96a4e5298adb13a11d5d"
  },
  "m2q19": {
    "title": "For example is parenthetical before a while-clause",
    "domain": "Standard English Conventions",
    "skill": "Boundaries",
    "pattern": "Separate an aside without splitting off a dependent clause",
    "task": "Predict commas around “for example,” followed by the dependent while-clause rather than a semicolon boundary.",
    "independentAnswer": "B",
    "keyAtReview": "B",
    "breakdown": [
      {
        "role": "Example",
        "anchor": "Wyoming enfranchised women before statehood in 1890",
        "meaning": "Illustrates the population incentive among territories."
      },
      {
        "role": "Aside",
        "anchor": "For example",
        "meaning": "Is parenthetical and needs surrounding commas."
      },
      {
        "role": "Contrast",
        "anchor": "While eastern states waited",
        "meaning": "A dependent contrast clause attaches to the main statement."
      }
    ],
    "prediction": "Predict commas around “for example,” followed by the dependent while-clause rather than a semicolon boundary.",
    "reason": "B: “For example” is parenthetical within the Wyoming illustration, and the existing “while” introduces the contrasting dependent clause. Commas accommodate both; a semicolon before a dependent while-clause does not.",
    "visual": {
      "kind": "syntax",
      "caption": "Conceptual teaching map — summarizes the supplied reasoning; no source data are redrawn.",
      "nodes": [
        {
          "label": "Example",
          "text": "Wyoming enfranchised women before statehood in 1890"
        },
        {
          "label": "Aside",
          "text": "For example"
        },
        {
          "label": "Contrast",
          "text": "While eastern states waited"
        }
      ],
      "contrast": "Wyoming statehood in 1890, for example, while eastern states waited → parenthetical commas."
    },
    "distractors": {
      "A": {
        "tag": "Semicolon before contrast looks formal",
        "appeal": "The eastern states clause contains a subject and verb.",
        "error": "While makes it dependent, so the semicolon would separate a main clause from a dependent one rather than two independent clauses."
      },
      "C": {
        "tag": "For example can follow a semicolon elsewhere",
        "appeal": "That punctuation works when a new independent example follows.",
        "error": "Here the material that follows includes a dependent while-clause, not a new independent statement introduced by for example."
      },
      "D": {
        "tag": "A colon promises explanation",
        "appeal": "The sentence uses an example and then more information.",
        "error": "The while-clause provides attached contrast, not a colon-introduced explanation following a complete announcement."
      }
    },
    "tempting": "A",
    "strategy": {
      "name": "Classify both sides of the proposed boundary",
      "steps": [
        "Mark the complete clause and any dependent clause or appositive around the blank.",
        "Test the punctuation against that structure before judging rhythm or length."
      ],
      "transfer": "Long sentences do not automatically need a semicolon; grammatical units determine the boundary."
    },
    "trim": "Wyoming statehood in 1890, for example, while eastern states waited → parenthetical commas.",
    "teacher": {
      "method": "Build the labeled chain: Wyoming enfranchised women before statehood in 1890 → For example → While eastern states waited. Then ask students to predict the required relationship before revealing choices.",
      "misconception": "The eastern states clause contains a subject and verb. While makes it dependent, so the semicolon would separate a main clause from a dependent one rather than two independent clauses.",
      "prompt": "Does adding “while” leave the eastern-states clause independent enough to follow a semicolon here?",
      "check": "Ask students to reject A by identifying its exact failed condition, then explain the deciding evidence for B."
    },
    "correctEvidence": "While eastern states waited — A dependent contrast clause attaches to the main statement.",
    "reviewStatus": "reviewed",
    "sourceSnapshotHash": "500a90a2828b3e685c45185405a5f855864f56d2d0e792784fe12556bec64d72"
  },
  "m2q20": {
    "title": "A complete comparison instruction introduces its explanation",
    "domain": "Standard English Conventions",
    "skill": "Boundaries",
    "pattern": "Imperative clause → explanatory independent clause",
    "task": "Predict a colon after 1648: the complete instruction is followed by a separate statement explaining why the cases differ.",
    "independentAnswer": "B",
    "keyAtReview": "B",
    "breakdown": [
      {
        "role": "Complete instruction",
        "anchor": "Contrast Panama with the Netherlands…in 1648",
        "meaning": "An imperative has an understood subject and can stand as a complete clause."
      },
      {
        "role": "Explanation",
        "anchor": "The latter’s imperial link is attenuated",
        "meaning": "The second independent clause explains the contrast."
      },
      {
        "role": "Boundary",
        "anchor": "Colon introduces that explanation",
        "meaning": "Avoids running together two complete structures."
      }
    ],
    "prediction": "Predict a colon after 1648: the complete instruction is followed by a separate statement explaining why the cases differ.",
    "reason": "B: The instruction “Contrast Panama with the Netherlands…” is complete. A colon introduces the explanatory statement about the Netherlands’ weak linguistic connection. A comma alone would splice the clauses.",
    "visual": {
      "kind": "syntax",
      "caption": "Conceptual teaching map — summarizes the supplied reasoning; no source data are redrawn.",
      "nodes": [
        {
          "label": "Complete instruction",
          "text": "Contrast Panama with the Netherlands…in 1648"
        },
        {
          "label": "Explanation",
          "text": "The latter’s imperial link is attenuated"
        },
        {
          "label": "Boundary",
          "text": "Colon introduces that explanation"
        }
      ],
      "contrast": "Contrast Panama with Netherlands → colon → Netherlands’ Spanish connection now weak."
    },
    "distractors": {
      "A": {
        "tag": "And suggests a simple addition",
        "appeal": "The explanation continues discussion of the Netherlands.",
        "error": "Without the needed boundary, and is pulled into the preceding which-clause before a new the latter clause; it does not correctly join the two full statements as supplied."
      },
      "C": {
        "tag": "A spoken pause tempts a comma",
        "appeal": "The clauses are closely related.",
        "error": "A comma alone creates a splice between the completed instruction and the latter’s connection is… clause."
      },
      "D": {
        "tag": "No boundary for linked ideas",
        "appeal": "The subject matter continues without a topic change.",
        "error": "Related meaning does not let two complete clauses run together without punctuation or a proper connector."
      }
    },
    "tempting": "C",
    "strategy": {
      "name": "Classify both sides of the proposed boundary",
      "steps": [
        "Mark the complete clause and any dependent clause or appositive around the blank.",
        "Test the punctuation against that structure before judging rhythm or length."
      ],
      "transfer": "Long sentences do not automatically need a semicolon; grammatical units determine the boundary."
    },
    "trim": "Contrast Panama with Netherlands → colon → Netherlands’ Spanish connection now weak.",
    "teacher": {
      "method": "Build the labeled chain: Contrast Panama with the Netherlands…in 1648 → The latter’s imperial link is attenuated → Colon introduces that explanation. Then ask students to predict the required relationship before revealing choices.",
      "misconception": "The clauses are closely related. A comma alone creates a splice between the completed instruction and the latter’s connection is… clause.",
      "prompt": "Can an imperative such as “Contrast these cases” count as a complete clause before a colon?",
      "check": "Ask students to reject C by identifying its exact failed condition, then explain the deciding evidence for B."
    },
    "correctEvidence": "Colon introduces that explanation — Avoids running together two complete structures.",
    "reviewStatus": "reviewed",
    "sourceSnapshotHash": "77802e677790e2b2d12a59dff70d37ae33bd5f644343dae614cb55b9f93c9007"
  },
  "m2q21": {
    "title": "The dating estimate is the result of the procedure",
    "domain": "Expression of Ideas",
    "skill": "Transitions",
    "pattern": "Research process → eventual outcome",
    "task": "Predict an outcome marker: after collecting and analyzing samples, the researchers ultimately obtained an age estimate.",
    "independentAnswer": "D",
    "keyAtReview": "D",
    "breakdown": [
      {
        "role": "Goal",
        "anchor": "Determine the age of excavated tools",
        "meaning": "Explains why samples are collected."
      },
      {
        "role": "Procedure",
        "anchor": "Collect sediment and apply OSL dating",
        "meaning": "Presents the work leading to an estimate."
      },
      {
        "role": "Outcome",
        "anchor": "Tools around 400,000 years old",
        "meaning": "States the eventual result rather than a parallel method."
      }
    ],
    "prediction": "Predict an outcome marker: after collecting and analyzing samples, the researchers ultimately obtained an age estimate.",
    "reason": "D: Collecting samples and analyzing them lead to the eventual age estimate. “Ultimately” signals the outcome of that process, rather than a comparison with another method.",
    "visual": {
      "kind": "relation",
      "caption": "Conceptual teaching map — summarizes the supplied reasoning; no source data are redrawn.",
      "nodes": [
        {
          "label": "Goal",
          "text": "Determine the age of excavated tools"
        },
        {
          "label": "Procedure",
          "text": "Collect sediment and apply OSL dating"
        },
        {
          "label": "Outcome",
          "text": "Tools around 400,000 years old"
        }
      ],
      "contrast": "Excavate tools → sample sediments → OSL analysis → ultimately, age ≈400,000 years."
    },
    "distractors": {
      "A": {
        "tag": "Another sentence adds information",
        "appeal": "The age estimate is new information.",
        "error": "Its specific role is the outcome of the preceding process, not a separate additional point."
      },
      "B": {
        "tag": "Scientific results can be compared",
        "appeal": "An age estimate might be compared with another estimate.",
        "error": "Only one procedure and result are given; no comparator is supplied."
      },
      "C": {
        "tag": "Repeating OSL seems parallel",
        "appeal": "Both sentences mention the same dating method.",
        "error": "The second reports that method’s outcome, not a similar independent case."
      }
    },
    "tempting": "A",
    "strategy": {
      "name": "Name the relationship between claims",
      "steps": [
        "Restate the ideas on each side without the transition.",
        "Decide whether the second illustrates, qualifies, adds to or results from the first; then match the connective."
      ],
      "transfer": "Repeated topic words cannot by themselves establish the relationship."
    },
    "trim": "Excavate tools → sample sediments → OSL analysis → ultimately, age ≈400,000 years.",
    "teacher": {
      "method": "Build the labeled chain: Determine the age of excavated tools → Collect sediment and apply OSL dating → Tools around 400,000 years old. Then ask students to predict the required relationship before revealing choices.",
      "misconception": "The age estimate is new information. Its specific role is the outcome of the preceding process, not a separate additional point.",
      "prompt": "Is 400,000 years an extra research activity or the endpoint of the described dating process?",
      "check": "Ask students to reject A by identifying its exact failed condition, then explain the deciding evidence for D."
    },
    "correctEvidence": "Tools around 400,000 years old — States the eventual result rather than a parallel method.",
    "reviewStatus": "reviewed",
    "sourceSnapshotHash": "b43bc338b8beac5b219fcc33ddba396f759f4db5f9ea4bec5ae88fd6fd872841"
  },
  "m2q22": {
    "title": "Direction determines the orbital label",
    "domain": "Expression of Ideas",
    "skill": "Transitions",
    "pattern": "Fact → definitional consequence",
    "task": "Predict a conclusion marker: because the directions match, the orbit is therefore called prograde.",
    "independentAnswer": "C",
    "keyAtReview": "C",
    "breakdown": [
      {
        "role": "Fact",
        "anchor": "Lysithea travels in Jupiter’s rotational direction",
        "meaning": "States the property used for classification."
      },
      {
        "role": "Classification",
        "anchor": "Such an orbit is prograde",
        "meaning": "Follows from the stated direction."
      },
      {
        "role": "Later contrast",
        "anchor": "Mneme travels oppositely: retrograde",
        "meaning": "Confirms the direction-to-label relationship for a second case."
      }
    ],
    "prediction": "Predict a conclusion marker: because the directions match, the orbit is therefore called prograde.",
    "reason": "C: Orbiting in the planet’s rotational direction is why the orbit is called prograde. “Thus” signals that definitional consequence, before the text contrasts retrograde Mneme.",
    "visual": {
      "kind": "relation",
      "caption": "Conceptual teaching map — summarizes the supplied reasoning; no source data are redrawn.",
      "nodes": [
        {
          "label": "Fact",
          "text": "Lysithea travels in Jupiter’s rotational direction"
        },
        {
          "label": "Classification",
          "text": "Such an orbit is prograde"
        },
        {
          "label": "Later contrast",
          "text": "Mneme travels oppositely: retrograde"
        }
      ],
      "contrast": "Same orbital/rotational direction → thus prograde; opposite direction → retrograde."
    },
    "distractors": {
      "A": {
        "tag": "A shared topic looks like similarity",
        "appeal": "Both sentences describe Lysithea’s orbit.",
        "error": "The label follows from the directional fact; it is not another similar case."
      },
      "B": {
        "tag": "Sentence order mistaken for time order",
        "appeal": "The name appears after the direction description.",
        "error": "No sequence of orbital events occurs; the relation is definition, not next in time."
      },
      "D": {
        "tag": "The later moon’s contrast distracts",
        "appeal": "The paragraph eventually contrasts Lysithea and Mneme.",
        "error": "The blank comes before the prograde label for Lysithea, which agrees with, rather than opposes, the preceding fact."
      }
    },
    "tempting": "D",
    "strategy": {
      "name": "Name the relationship between claims",
      "steps": [
        "Restate the ideas on each side without the transition.",
        "Decide whether the second illustrates, qualifies, adds to or results from the first; then match the connective."
      ],
      "transfer": "Repeated topic words cannot by themselves establish the relationship."
    },
    "trim": "Same orbital/rotational direction → thus prograde; opposite direction → retrograde.",
    "teacher": {
      "method": "Build the labeled chain: Lysithea travels in Jupiter’s rotational direction → Such an orbit is prograde → Mneme travels oppositely: retrograde. Then ask students to predict the required relationship before revealing choices.",
      "misconception": "The paragraph eventually contrasts Lysithea and Mneme. The blank comes before the prograde label for Lysithea, which agrees with, rather than opposes, the preceding fact.",
      "prompt": "Which two ideas actually touch the blank: Lysithea versus Mneme, or Lysithea’s direction versus its label?",
      "check": "Ask students to reject D by identifying its exact failed condition, then explain the deciding evidence for C."
    },
    "correctEvidence": "Mneme travels oppositely: retrograde — Confirms the direction-to-label relationship for a second case.",
    "reviewStatus": "reviewed",
    "sourceSnapshotHash": "f93a18112e0f538e82a77dc2bf6383f52b397935d2f0ba09adcee0a1574b2b36"
  },
  "m2q23": {
    "title": "The telescope distances point in opposite directions",
    "domain": "Expression of Ideas",
    "skill": "Transitions",
    "pattern": "Compare two objects along one stated dimension",
    "task": "Predict a contrast marker comparing the telescopes’ very different locations, not their shared scientific purpose.",
    "independentAnswer": "C",
    "keyAtReview": "C",
    "breakdown": [
      {
        "role": "First case",
        "anchor": "JWST almost one million miles beyond Earth’s orbit",
        "meaning": "Introduces a very distant telescope location."
      },
      {
        "role": "Second case",
        "anchor": "Hubble about 340 miles above Earth",
        "meaning": "Provides a much closer location."
      },
      {
        "role": "Relation",
        "anchor": "Large difference in distance",
        "meaning": "The second case contrasts with the first along the same dimension."
      }
    ],
    "prediction": "Predict a contrast marker comparing the telescopes’ very different locations, not their shared scientific purpose.",
    "reason": "C: The JWST’s distance of almost a million miles contrasts with Hubble’s roughly 340-mile altitude. “By contrast” marks that difference; no causal relationship is stated.",
    "visual": {
      "kind": "relation",
      "caption": "Conceptual teaching map — summarizes the supplied reasoning; no source data are redrawn.",
      "nodes": [
        {
          "label": "First case",
          "text": "JWST almost one million miles beyond Earth’s orbit"
        },
        {
          "label": "Second case",
          "text": "Hubble about 340 miles above Earth"
        },
        {
          "label": "Relation",
          "text": "Large difference in distance"
        }
      ],
      "contrast": "JWST ≈1,000,000 miles beyond orbit ↔ Hubble ≈340 miles above Earth → contrast."
    },
    "distractors": {
      "A": {
        "tag": "Both are space telescopes",
        "appeal": "The objects share a broad category.",
        "error": "The sentences emphasize a large difference in location, so a similarity connector misstates the focal relation."
      },
      "B": {
        "tag": "Two examples mistaken for an enumeration",
        "appeal": "Hubble is the second telescope named.",
        "error": "The text is not listing numbered reasons; secondly obscures the intended distance contrast."
      },
      "D": {
        "tag": "Sequence mistaken for causation",
        "appeal": "Hubble is called JWST’s predecessor.",
        "error": "JWST’s distance does not cause Hubble to have its stated altitude; no result relation is supplied."
      }
    },
    "tempting": "A",
    "strategy": {
      "name": "Name the relationship between claims",
      "steps": [
        "Restate the ideas on each side without the transition.",
        "Decide whether the second illustrates, qualifies, adds to or results from the first; then match the connective."
      ],
      "transfer": "Repeated topic words cannot by themselves establish the relationship."
    },
    "trim": "JWST ≈1,000,000 miles beyond orbit ↔ Hubble ≈340 miles above Earth → contrast.",
    "teacher": {
      "method": "Build the labeled chain: JWST almost one million miles beyond Earth’s orbit → Hubble about 340 miles above Earth → Large difference in distance. Then ask students to predict the required relationship before revealing choices.",
      "misconception": "The objects share a broad category. The sentences emphasize a large difference in location, so a similarity connector misstates the focal relation.",
      "prompt": "Are the linked claims about what the telescopes are, or how far away they are?",
      "check": "Ask students to reject A by identifying its exact failed condition, then explain the deciding evidence for C."
    },
    "correctEvidence": "Large difference in distance — The second case contrasts with the first along the same dimension.",
    "reviewStatus": "reviewed",
    "sourceSnapshotHash": "aebab46dd0cacd249287b0a20cfd72d6ae716436b87632c8d31b24698c00a024"
  },
  "m2q24": {
    "title": "A neighborhood identifies the general NYC claim",
    "domain": "Expression of Ideas",
    "skill": "Transitions",
    "pattern": "General statement → precise supporting instance",
    "task": "Predict a specificity marker: the Murray Hill speakers substantiate the broader NYC statement.",
    "independentAnswer": "D",
    "keyAtReview": "D",
    "breakdown": [
      {
        "role": "General statement",
        "anchor": "Nauruan is spoken in New York City",
        "meaning": "Makes a broad location claim."
      },
      {
        "role": "Specific instance",
        "anchor": "A Murray Hill group was identified",
        "meaning": "Names the exact evidence supporting that claim."
      },
      {
        "role": "Relation",
        "anchor": "Narrow the place, not change the claim",
        "meaning": "Specifically introduces the more precise location."
      }
    ],
    "prediction": "Predict a specificity marker: the Murray Hill speakers substantiate the broader NYC statement.",
    "reason": "D: The Murray Hill group is the precise example supporting the general statement that Nauruan is spoken in New York City. “Specifically” introduces that narrower detail.",
    "visual": {
      "kind": "relation",
      "caption": "Conceptual teaching map — summarizes the supplied reasoning; no source data are redrawn.",
      "nodes": [
        {
          "label": "General statement",
          "text": "Nauruan is spoken in New York City"
        },
        {
          "label": "Specific instance",
          "text": "A Murray Hill group was identified"
        },
        {
          "label": "Relation",
          "text": "Narrow the place, not change the claim"
        }
      ],
      "contrast": "Nauruan spoken in NYC → specifically, Murray Hill group identified."
    },
    "distractors": {
      "A": {
        "tag": "Most speakers elsewhere suggests contrast",
        "appeal": "The passage earlier contrasts Nauru and NYC.",
        "error": "The immediate NYC claim and Murray Hill example are consistent; nonetheless would invent opposition there."
      },
      "B": {
        "tag": "More detail mistaken for an independent addition",
        "appeal": "The identified group adds information.",
        "error": "Its function is specifically to narrow and substantiate the preceding location, not simply introduce a separate fact."
      },
      "C": {
        "tag": "Two locations suggest simultaneous events",
        "appeal": "Nauru and New York are geographically distinct.",
        "error": "The text reports no parallel timeline of events; it specifies a location within NYC."
      }
    },
    "tempting": "B",
    "strategy": {
      "name": "Name the relationship between claims",
      "steps": [
        "Restate the ideas on each side without the transition.",
        "Decide whether the second illustrates, qualifies, adds to or results from the first; then match the connective."
      ],
      "transfer": "Repeated topic words cannot by themselves establish the relationship."
    },
    "trim": "Nauruan spoken in NYC → specifically, Murray Hill group identified.",
    "teacher": {
      "method": "Build the labeled chain: Nauruan is spoken in New York City → A Murray Hill group was identified → Narrow the place, not change the claim. Then ask students to predict the required relationship before revealing choices.",
      "misconception": "The identified group adds information. Its function is specifically to narrow and substantiate the preceding location, not simply introduce a separate fact.",
      "prompt": "Is Murray Hill a second unrelated place, or the precise part of the city just named?",
      "check": "Ask students to reject B by identifying its exact failed condition, then explain the deciding evidence for D."
    },
    "correctEvidence": "Narrow the place, not change the claim — Specifically introduces the more precise location.",
    "reviewStatus": "reviewed",
    "sourceSnapshotHash": "f3e1d00d0cfd5e2eab66570968d938b0650ce1d9a381f86531fd3170aeee6143"
  },
  "m2q25": {
    "title": "A concession does not cancel natural influence",
    "domain": "Expression of Ideas",
    "skill": "Transitions",
    "pattern": "Granted limitation → return to the central claim",
    "task": "Predict “nevertheless”: the building is not literally a plant, yet its curved forms and motifs still show nature’s influence.",
    "independentAnswer": "C",
    "keyAtReview": "C",
    "breakdown": [
      {
        "role": "Claim",
        "anchor": "Modernista designs champion nature",
        "meaning": "States the position to be maintained."
      },
      {
        "role": "Concession",
        "anchor": "Casa Batlló cannot literally grow in a forest",
        "meaning": "Acknowledges that imitation is not biological identity."
      },
      {
        "role": "Return",
        "anchor": "Curves and organic flourishes show natural influence",
        "meaning": "Reaffirms the claim despite the concession."
      }
    ],
    "prediction": "Predict “nevertheless”: the building is not literally a plant, yet its curved forms and motifs still show nature’s influence.",
    "reason": "C: The concession says the building could not literally grow in a forest; nevertheless, it exhibits nature-inspired curves and ornament. “Still” returns from that concession to the architectural claim.",
    "visual": {
      "kind": "relation",
      "caption": "Conceptual teaching map — summarizes the supplied reasoning; no source data are redrawn.",
      "nodes": [
        {
          "label": "Claim",
          "text": "Modernista designs champion nature"
        },
        {
          "label": "Concession",
          "text": "Casa Batlló cannot literally grow in a forest"
        },
        {
          "label": "Return",
          "text": "Curves and organic flourishes show natural influence"
        }
      ],
      "contrast": "Granted: house cannot grow in forest → still: natural curves and flourishes evident."
    },
    "distractors": {
      "A": {
        "tag": "More architectural features are added",
        "appeal": "The final sentence does add examples of design features.",
        "error": "It counters the preceding concession rather than simply adding another point in its direction."
      },
      "B": {
        "tag": "The same building remains the topic",
        "appeal": "Both sentences discuss Casa Batlló’s design.",
        "error": "Not growing in a forest and showing organic influence are not parallel cases to introduce with similarly."
      },
      "D": {
        "tag": "Rephrasing mistaken for qualification",
        "appeal": "The last sentence clarifies how nature appears in the building.",
        "error": "It does not restate the inability to grow; it restores the main claim in spite of that limitation."
      }
    },
    "tempting": "D",
    "strategy": {
      "name": "Name the relationship between claims",
      "steps": [
        "Restate the ideas on each side without the transition.",
        "Decide whether the second illustrates, qualifies, adds to or results from the first; then match the connective."
      ],
      "transfer": "Repeated topic words cannot by themselves establish the relationship."
    },
    "trim": "Granted: house cannot grow in forest → still: natural curves and flourishes evident.",
    "teacher": {
      "method": "Build the labeled chain: Modernista designs champion nature → Casa Batlló cannot literally grow in a forest → Curves and organic flourishes show natural influence. Then ask students to predict the required relationship before revealing choices.",
      "misconception": "The last sentence clarifies how nature appears in the building. It does not restate the inability to grow; it restores the main claim in spite of that limitation.",
      "prompt": "Which expectation is created by Granted, and which transition returns to the claim after acknowledging that limitation?",
      "check": "Ask students to reject D by identifying its exact failed condition, then explain the deciding evidence for C."
    },
    "correctEvidence": "Curves and organic flourishes show natural influence — Reaffirms the claim despite the concession.",
    "reviewStatus": "reviewed",
    "sourceSnapshotHash": "eb93199fbbd0033dc9c8e653dbd740485ab51c69acd75dd5c1345d0ca7f031f4"
  },
  "m2q26": {
    "title": "The goal has two required facts",
    "domain": "Expression of Ideas",
    "skill": "Rhetorical Synthesis",
    "pattern": "Namesake AND recipient",
    "task": "Predict an answer with both Alan Turing as namesake and Barbara Liskov as a recipient; prestige and purpose alone are optional.",
    "independentAnswer": "B",
    "keyAtReview": "B",
    "breakdown": [
      {
        "role": "Goal",
        "anchor": "Explain namesake and identify one recipient",
        "meaning": "Requires two distinct pieces of information."
      },
      {
        "role": "Namesake",
        "anchor": "British mathematician Alan Turing",
        "meaning": "Supplies whom the award is named for."
      },
      {
        "role": "Recipient",
        "anchor": "Barbara Liskov, 2008",
        "meaning": "Supplies a person who received it."
      }
    ],
    "prediction": "Predict an answer with both Alan Turing as namesake and Barbara Liskov as a recipient; prestige and purpose alone are optional.",
    "reason": "B: B supplies both required facts: Alan Turing is the namesake and Barbara Liskov received the award in 2008. A omits the namesake, while C and D omit one or both requested elements.",
    "visual": null,
    "distractors": {
      "A": {
        "tag": "Half the goal plus a relevant award purpose",
        "appeal": "Barbara Liskov and major computing contributions are accurate.",
        "error": "It identifies a recipient but omits whom the award is named for."
      },
      "C": {
        "tag": "A concise, accurate award description",
        "appeal": "The purpose of the award is given in the notes.",
        "error": "It supplies neither the namesake nor a recipient, so it misses both required conditions."
      },
      "D": {
        "tag": "The recipient condition is satisfied",
        "appeal": "The award year and winner are correct.",
        "error": "It does not explain the namesake, so the conjunction in the goal remains only half satisfied."
      }
    },
    "tempting": "A",
    "strategy": {
      "name": "Translate the requested goal into answer conditions",
      "steps": [
        "Identify whether the task asks for a definition, example, contrast, generalization or complication.",
        "Check the answer against that specific job as well as against the notes; accuracy without the requested emphasis is insufficient."
      ],
      "transfer": "Use the minimum facts that satisfy the goal; more facts do not automatically improve an answer."
    },
    "trim": "Goal: namesake + recipient → Alan Turing + Barbara Liskov (2008).",
    "teacher": {
      "method": "Build the labeled chain: Explain namesake and identify one recipient → British mathematician Alan Turing → Barbara Liskov, 2008. Then ask students to predict the required relationship before revealing choices.",
      "misconception": "Barbara Liskov and major computing contributions are accurate. It identifies a recipient but omits whom the award is named for.",
      "prompt": "Underline each required verb in the goal. Which answer meets both rather than adding extra facts to only one?",
      "check": "Ask students to reject A by identifying its exact failed condition, then explain the deciding evidence for B."
    },
    "correctEvidence": "Barbara Liskov, 2008 — Supplies a person who received it.",
    "reviewStatus": "reviewed",
    "sourceSnapshotHash": "0d07e31d21d869d2458478d673905851b6cf5d1731bf8061a079424c0b193f5a"
  },
  "m2q27": {
    "title": "A qualifying wavelength must be tied to an element",
    "domain": "Expression of Ideas",
    "skill": "Rhetorical Synthesis",
    "pattern": "Range membership + source identification",
    "task": "Predict a named element whose spectrum contains a value between 380 and 450 nm: titanium at 430.5 nm.",
    "independentAnswer": "D",
    "keyAtReview": "D",
    "breakdown": [
      {
        "role": "Criterion",
        "anchor": "Violet spans 380–450 nm",
        "meaning": "Sets the numeric inclusion condition."
      },
      {
        "role": "Qualifying value",
        "anchor": "Titanium includes 430.5 nm",
        "meaning": "Falls inside the interval and identifies the spectrum."
      },
      {
        "role": "Excluded value",
        "anchor": "Krypton includes 583.2 nm",
        "meaning": "Falls outside the required interval."
      }
    ],
    "prediction": "Predict a named element whose spectrum contains a value between 380 and 450 nm: titanium at 430.5 nm.",
    "reason": "D: Titanium’s 430.5 nm falls within violet’s 380–450 nm interval, and D identifies its emission spectrum. B describes the wavelength but omits which element’s spectrum contains it; krypton’s 583.2 nm is outside the interval.",
    "visual": null,
    "distractors": {
      "A": {
        "tag": "Correctly pairs krypton with its wavelength",
        "appeal": "583.2 nm belongs to krypton in the notes.",
        "error": "That value lies outside the violet interval, so labeling it violet is false."
      },
      "B": {
        "tag": "The numerical reasoning is correct",
        "appeal": "430.5 nm is indeed within 380–450 nm.",
        "error": "The requested job is to identify an emission spectrum; the answer omits the element whose spectrum contains the value."
      },
      "C": {
        "tag": "Accurate pairings hide a false joint conclusion",
        "appeal": "It correctly assigns each wavelength to its element.",
        "error": "Only titanium’s value is violet; krypton’s 583.2 nm does not qualify, so both is false."
      }
    },
    "tempting": "B",
    "strategy": {
      "name": "Translate the requested goal into answer conditions",
      "steps": [
        "Identify whether the task asks for a definition, example, contrast, generalization or complication.",
        "Check the answer against that specific job as well as against the notes; accuracy without the requested emphasis is insufficient."
      ],
      "transfer": "Use the minimum facts that satisfy the goal; more facts do not automatically improve an answer."
    },
    "trim": "Violet 380–450 nm → titanium 430.5 inside → name spectrum + qualifying wavelength.",
    "teacher": {
      "method": "Build the labeled chain: Violet spans 380–450 nm → Titanium includes 430.5 nm → Krypton includes 583.2 nm. Then ask students to predict the required relationship before revealing choices.",
      "misconception": "430.5 nm is indeed within 380–450 nm. The requested job is to identify an emission spectrum; the answer omits the element whose spectrum contains the value.",
      "prompt": "Does locating a number within the interval also name the emission spectrum the goal asks you to identify?",
      "check": "Ask students to reject B by identifying its exact failed condition, then explain the deciding evidence for D."
    },
    "correctEvidence": "Krypton includes 583.2 nm — Falls outside the required interval.",
    "reviewStatus": "reviewed",
    "sourceSnapshotHash": "614e35d6aacce317f32843c4af5e86287a3ce3a30f4f68921996743f9b51b9ec"
  }
};
