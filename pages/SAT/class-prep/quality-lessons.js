// Five authored pilot lessons. Original question text and supplied keys live in data/.
window.SAT_PREP_LESSONS = {
  "august2026": {
    "m1q13": {
      "title": "A hot patch is not yet a moving patch",
      "domain": "Information and Ideas",
      "skill": "Command of Evidence · Textual",
      "pattern": "Support a directional scientific hypothesis",
      "task": "Find an observation that tests the proposed motion of the oval, rather than the existence of heat.",
      "independentAnswer": "D",
      "keyAtReview": "D",
      "breakdown": [
        {
          "anchor": "Temperature observations from 2018 and 2019",
          "role": "Method",
          "meaning": "The researchers have time-lapse observations within each sampled day. The two years are background; the relevant evidence can be motion within 2019."
        },
        {
          "anchor": "Hottest at aurora-heated poles",
          "role": "Baseline",
          "meaning": "Establishes the usual spatial pattern and a potential source of the heat."
        },
        {
          "anchor": "An unusually hot oval beyond a cooler band",
          "role": "Anomaly",
          "meaning": "The detached patch needs an explanation. A single spatial arrangement does not itself establish travel."
        },
        {
          "anchor": "Ejected from the auroral region toward the equator",
          "role": "Hypothesis",
          "meaning": "Proposes an origin AND a direction of movement. Evidence about that specific patch moving away from the source is more diagnostic than a general temperature comparison."
        }
      ],
      "prediction": "Before reading the options: look for the same hot oval changing position away from the auroral region over time. A finding about when heat appeared, or about average temperatures, would leave its proposed journey untested.",
      "reason": "D tracks the oval itself drifting away from the auroral heating region over several hours. That is the directional behavior expected if the patch had been ejected from that region toward the equator. It supports the hypothesis without proving its origin or eliminating every alternative.",
      "visual": {
        "kind": "hypothesis",
        "caption": "Conceptual reasoning map — no measured distances, temperatures, or trajectory are depicted.",
        "nodes": [
          {
            "label": "Observed",
            "text": "Detached hot oval"
          },
          {
            "label": "Proposed",
            "text": "Ejected from aurora toward equator"
          },
          {
            "label": "Predicted",
            "text": "Oval moves away from auroral region"
          },
          {
            "label": "D reports",
            "text": "That oval drifts away over hours"
          }
        ],
        "contrast": "A change in the overall temperature gradient does not identify the oval’s motion."
      },
      "distractors": {
        "A": {
          "appeal": "A formation date sounds relevant to the oval’s history.",
          "connection": "Uses the 2018/2019 comparison from the opening.",
          "error": "Timing is not direction: an oval could begin forming in 2018 without being expelled from an aurora.",
          "test": "Does not show either motion away from the source or transport toward the equator.",
          "tag": "Wrong variable"
        },
        "B": {
          "appeal": "A shrinking pole–equator temperature gap can suggest heat spreading equatorward.",
          "connection": "Echoes the overall temperature gradient and uses time-lapse evidence.",
          "error": "The gap could narrow because the poles cool, the equator warms by another process, or both. It does not track the anomalous oval.",
          "test": "Potentially consistent with broad redistribution, but less direct than D’s observation of the actual object moving in the predicted direction.",
          "tag": "Indirect proxy"
        },
        "C": {
          "appeal": "Hot auroras seem like a plausible source for an unusually hot patch.",
          "connection": "Matches the established auroral heating and the two observation years.",
          "error": "Confirms a background temperature pattern, not an ejection event.",
          "test": "Both years could have their highest temperatures at the poles even if the detached oval formed independently.",
          "tag": "Background, not a test"
        }
      },
      "tempting": "B",
      "strategy": {
        "name": "Turn the hypothesis into a discriminating prediction",
        "steps": [
          "Extract the proposed object, action and direction: oval → ejected → away from aurora.",
          "Prefer evidence that tracks that object and relationship over an aggregate that could change for several reasons."
        ],
        "transfer": "For a migration or transport claim, what would move, from where, toward where?"
      },
      "trim": "Detached hot oval → ejection proposed → predict outward motion → D tracks oval; B tracks only temperature gap.",
      "teacher": {
        "method": "Underline ‘it’ in the hypothesis and resolve its referent: the oval. Then ask students to draw just one directional arrow before revealing the choices.",
        "misconception": "Students often choose B because it sounds like heat transfer. Distinguish a changing temperature difference from a moving patch.",
        "prompt": "Could the polar–equatorial gap shrink while the oval stayed still? Yes—then B is less diagnostic.",
        "check": "Ask what D still cannot prove. Students should name the oval’s origin or competing explanations, rather than calling D conclusive."
      },
      "sourceSnapshotHash": "29f984f0e0898403a7950bbf9b40f27a2dc50e461e10fe2d1fc700f947fd32cc",
      "related": {
        "testId": "march2026-practice1",
        "questionId": "m1q13",
        "label": "Support the exact claim",
        "why": "Try the ape-gesture question: distinguish understanding a gesture from using contextual clues."
      },
      "correctEvidence": "Object: the oval itself. Direction: away from auroral heating. Time: several hours. These are the features needed to test the proposed journey."
    }
  },
  "march2026-practice1": {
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
    }
  },
  "march2026-practice2": {
    "m2q17": {
      "title": "Find the drone’s main verb before filling the blank",
      "domain": "Standard English Conventions",
      "skill": "Form, Structure, and Sense",
      "pattern": "Finite verb versus participial modifier",
      "task": "Keep one main predicate, ‘flew,’ and use the blank to describe the drone rather than introduce an unjoined predicate.",
      "independentAnswer": "C",
      "keyAtReview": "C",
      "breakdown": [
        {
          "anchor": "Calderone created digital terrain models",
          "role": "Context",
          "meaning": "Explains the drone’s photographic purpose; it does not determine the required grammatical form."
        },
        {
          "anchor": "The drone … flew in a pattern",
          "role": "Main clause",
          "meaning": "The sentence already has a subject and finite verb: drone + flew."
        },
        {
          "anchor": "_____ the landscape",
          "role": "Noun modifier",
          "meaning": "With ‘photographing,’ this participial phrase identifies what the drone was doing without creating another finite predicate."
        },
        {
          "anchor": "which included archaeological sites …",
          "role": "Relative clause",
          "meaning": "Interrupts the sentence with information about the landscape. Its internal verb ‘included’ does not replace the main-clause verb ‘flew.’"
        }
      ],
      "prediction": "First read past the long interruption: ‘The drone … flew in a pattern.’ The blank should attach a description to ‘drone’ without another finite verb. Look for a participle, not simply a form that sounds past-tense.",
      "reason": "C produces ‘The drone photographing the landscape … flew in a pattern.’ ‘Photographing’ heads a participial modifier; ‘flew’ remains the main verb. The other options introduce a finite verb without the conjunction or relative pronoun needed to connect it to the existing structure.",
      "visual": {
        "kind": "sentence",
        "caption": "Sentence skeleton — the shorter line omits details for analysis; the source sentence is unchanged.",
        "subject": "The drone",
        "modifier": "photographing the landscape",
        "interruption": "which included archaeological sites …",
        "predicate": "flew in a pattern …",
        "foot": "Main clause: The drone → flew. Modifier: photographing → describes drone. Relative clause: which → describes landscape."
      },
      "distractors": {
        "A": {
          "appeal": "‘Photographed’ matches the past-time setting and is an ordinary verb after ‘drone.’",
          "connection": "Fits the drone’s photographic activity in the opening context.",
          "error": "Here ‘photographed the landscape’ would be a finite past-tense predicate, followed by the unconnected finite verb ‘flew.’",
          "test": "The source has no ‘and’ to join those predicates. A plausible action is not automatically a grammatical fit.",
          "tag": "Unjoined finite predicates"
        },
        "B": {
          "appeal": "‘Was photographing’ naturally describes an action in progress during a past flight.",
          "connection": "Its meaning fits the simultaneous photography and flight.",
          "error": "The auxiliary ‘was’ makes it finite. ‘The drone was photographing … flew’ still lacks a connector.",
          "test": "Ask what grammatical job ‘flew’ would have after inserting this choice; its existing predicate remains unjoined.",
          "tag": "Finite auxiliary conflict"
        },
        "D": {
          "appeal": "‘Photographs’ can sound like a simple statement of what a drone does.",
          "connection": "Echoes the photographic purpose of the device.",
          "error": "Introduces a present-tense finite verb before ‘flew,’ again without a connector.",
          "test": "Changing tense would not fix the structural conflict. Even ‘photographed’ fails for the same main reason.",
          "tag": "Structure before tense"
        }
      },
      "tempting": "B",
      "strategy": {
        "name": "Locate the existing finite predicate",
        "steps": [
          "Temporarily bracket descriptions and relative clauses, then connect the main subject to its verb.",
          "If that main clause is already complete, test whether the blank needs a nonfinite modifier. Multiple verbs are allowed when their clauses or predicates are properly connected."
        ],
        "transfer": "Do not use the false rule ‘one verb per sentence’; check each verb’s clause and connector."
      },
      "trim": "The drone [photographing landscape] [, which included sites,] flew → modifier + complete main clause; no second unjoined finite verb.",
      "teacher": {
        "method": "Ask students to find ‘flew’ before revealing the options. Bracket the which-clause, then read ‘The drone photographing the landscape flew.’",
        "misconception": "Students select ‘was photographing’ because the meaning sounds natural, or reject all -ing forms because they remember that fragments lack finite verbs.",
        "prompt": "Where is the finite verb already? What does ‘photographing’ modify? What connector would B need that the source does not supply?",
        "check": "Contrast with ‘The drone was photographing the landscape.’ That separate sentence is grammatical; B fails in this supplied sentence, not universally."
      },
      "sourceSnapshotHash": "ceaff8f2759248fd920e6bcb1189579b40d80e260f46b920e3ef761f65748a77",
      "related": {
        "testId": "march2026-practice3",
        "questionId": "m1q15",
        "label": "Choose a nonfinite form for a different reason",
        "why": "Compare ‘seeks to expand’: a to-infinitive completes the verb, rather than modifying a noun."
      },
      "correctEvidence": "Photographing modifies drone without introducing a finite predicate; flew still supplies the main verb. No extra connector is needed."
    },
    "m1q24": {
      "title": "Correct an assumption; do not erase the shared feature",
      "domain": "Expression of Ideas",
      "skill": "Transitions",
      "pattern": "Assumption → correction",
      "task": "Identify what the second sentence revises: equal purpose, not the fact that both strips are humorous.",
      "independentAnswer": "D",
      "keyAtReview": "D",
      "breakdown": [
        {
          "anchor": "Both feature humorous situations",
          "role": "Shared observation",
          "meaning": "The humor is accepted in both sentences; it is not the disputed point."
        },
        {
          "anchor": "Tempting to think they have the same main purpose",
          "role": "Assumption",
          "meaning": "The first sentence presents a plausible but incomplete inference from that shared humor."
        },
        {
          "anchor": "Wee Pals challenges readers as much as it makes them laugh",
          "role": "Correction",
          "meaning": "Adds an equally important sociopolitical purpose, correcting the assumption that amusement adequately characterizes its purpose."
        }
      ],
      "prediction": "Say the relationship in plain language: ‘You might assume their purposes are alike, but Wee Pals has another equally important aim.’ Choose a correction transition; do not search merely for a word that connects two references to humor.",
      "reason": "D’s ‘In reality’ moves from a tempting impression to the fuller account. The second sentence keeps humor but adds sociopolitical challenge as equally important. It corrects the first sentence’s assumption without claiming that Wee Pals is not amusing.",
      "visual": {
        "kind": "relation",
        "caption": "Argument map — distinguishes a shared observation from the inference being corrected.",
        "nodes": [
          {
            "label": "Observed",
            "text": "Both strips use humor"
          },
          {
            "label": "Assumed",
            "text": "Same main purpose: amuse"
          },
          {
            "label": "Corrected",
            "text": "Wee Pals also challenges readers equally"
          }
        ],
        "contrast": "Humor survives the correction. The assumed equivalence of purpose does not."
      },
      "distractors": {
        "A": {
          "appeal": "The second sentence provides more detail about one strip’s purpose, which can look like a clarification.",
          "connection": "Both sentences discuss amusement and comic-strip purpose.",
          "error": "‘In other words’ signals a restatement, but an equally important sociopolitical aim changes the earlier assumption.",
          "test": "The second idea cannot replace the first without changing its claim; it is a correction, not a paraphrase.",
          "tag": "Correction ≠ restatement"
        },
        "B": {
          "appeal": "Both strips are humorous, so a similarity transition seems relevant.",
          "connection": "Matches the true shared feature at the end of the first sentence.",
          "error": "Connects the shared detail instead of the sentences’ main relationship: the second challenges an assumption about purpose.",
          "test": "‘Likewise’ would treat the sociopolitical aim as a parallel continuation, but no matching aim for Jump Start has been established.",
          "tag": "Detail-level match"
        },
        "C": {
          "appeal": "The author moves on to a second statement, which can make ‘Next’ sound superficially orderly.",
          "connection": "Reflects only the order in which information is presented.",
          "error": "There is no chronological sequence or procedure to advance.",
          "test": "Reading order is not a logical relationship. The next sentence revises the previous inference.",
          "tag": "Invented sequence"
        }
      },
      "tempting": "B",
      "strategy": {
        "name": "Connect claims, not repeated topics",
        "steps": [
          "Reduce each sentence to its claim, keeping signals such as ‘tempting to think’ and ‘just as much.’",
          "Name what changes: assumption corrected, not shared detail denied. Then match the transition’s function."
        ],
        "transfer": "When ‘both’ tempts you toward ‘Likewise,’ ask whether the second sentence confirms or qualifies the conclusion built on that similarity."
      },
      "trim": "Both humorous → assume same purpose → Wee Pals equally challenges + amuses → In reality; shared humor ≠ identical purpose.",
      "teacher": {
        "method": "Write two columns: ‘still true’ = both humorous; ‘revised’ = same main purpose. Predict a correction before examining transition words.",
        "misconception": "Students choose ‘Likewise’ by matching humor in both sentences, or think contrast requires the second sentence to deny every earlier detail.",
        "prompt": "Does the author deny that Wee Pals is funny, or challenge what we infer from its humor?",
        "check": "Have students explain why ‘In other words’ fails: the second claim adds a purpose that changes the first claim’s implication."
      },
      "sourceSnapshotHash": "1656fd7253a1850ef7c9c80e6666498845d3aded565b7f5faea6771a58d72a7f",
      "related": {
        "testId": "march2026-practice1",
        "questionId": "m1q21",
        "label": "Change the relationship, not the topic",
        "why": "Compare the World Cup question: the second sentence illustrates a general claim rather than correcting it."
      },
      "correctEvidence": "Signals a correction from an initial impression to a fuller account. Humor remains true; the conclusion about equal purpose is revised."
    }
  },
  "march2026-practice3": {
    "m1q2": {
      "title": "Find the precise point of disagreement between authors",
      "domain": "Craft and Structure",
      "skill": "Cross-Text Connections",
      "pattern": "Apply one author’s qualification to another author’s characterization",
      "task": "Compare claims about artists’ separation from the mainstream, not simply both texts’ mentions of museum exhibitions.",
      "independentAnswer": "B",
      "keyAtReview": "B",
      "breakdown": [
        {
          "anchor": "Text 1: vernacular artists work outside the mainstream",
          "role": "Characterization",
          "meaning": "This is the specific claim the question asks Text 2’s author to evaluate."
        },
        {
          "anchor": "Text 1: museums bring vernacular work to wider attention",
          "role": "Illustration",
          "meaning": "The museum example supports increased exposure, but does not say that the vernacular/mainstream distinction is misleading."
        },
        {
          "anchor": "Text 2: exhibitions may uphold misleading distinctions",
          "role": "Qualification",
          "meaning": "Questions a sharp categorization without saying that museums cannot display the art."
        },
        {
          "anchor": "Text 2: artists influence one another in both directions",
          "role": "Evidence",
          "meaning": "Vernacular artists know mainstream trends; mainstream artists credit vernacular influences. This makes complete detachment an overstatement."
        }
      ],
      "prediction": "Expect Text 2’s author to soften Text 1’s boundary: vernacular and mainstream artists are not as detached as the characterization suggests. Do not predict total agreement or a categorical ban on museum exhibitions.",
      "reason": "B targets the disputed relationship. Mutual influence in Text 2 gives a specific reason to question how detached the two groups are in Text 1. ‘May be overstating’ also matches a qualification better than an absolute claim that the categories or institutions have no value.",
      "visual": {
        "kind": "comparison",
        "caption": "Conceptual comparison of the authors’ positions — the two arrows represent artistic influence, not measured quantities.",
        "left": {
          "label": "Text 1",
          "claim": "Vernacular artists: outside mainstream",
          "qualification": "Museums increase their visibility"
        },
        "right": {
          "label": "Text 2",
          "claim": "Vernacular ↔ mainstream influence",
          "qualification": "Sharp separation can mislead"
        },
        "foot": "Text 2 would qualify ‘outside’: exposure may increase, but creative influence already crosses the boundary."
      },
      "distractors": {
        "A": {
          "appeal": "Both texts mention museums and exposure, so public reception feels like a shared issue.",
          "connection": "Uses Text 1’s effort to bring work out of obscurity.",
          "error": "Substitutes an audience-response dispute for the requested evaluation of artist characterization. Text 2 does not question public willingness to embrace the works.",
          "test": "Visibility and popularity are not the same claim, and neither tests whether the artists are detached from the mainstream.",
          "tag": "Wrong point of disagreement"
        },
        "C": {
          "appeal": "‘Misleading’ and the discussion of categories echo Text 2 accurately.",
          "connection": "Borrows Text 2’s criticism of distinctions between vernacular and ‘high’ art.",
          "error": "Attributes that criticism to Text 1, which defines the category but never calls its terms misleading.",
          "test": "Shared vocabulary cannot establish agreement when only one author makes the relevant claim.",
          "tag": "Viewpoint misattribution"
        },
        "D": {
          "appeal": "Text 2 criticizes special exhibits, which can sound like criticism of museums as venues.",
          "connection": "Touches the same cultural institutions discussed in both texts.",
          "error": "Escalates a concern about framing distinctions into a claim that the venue itself is unsuitable.",
          "test": "An exhibit could display art adequately while promoting an overly rigid classification. Text 2 criticizes the latter, not the former.",
          "tag": "Criticism overstated"
        }
      },
      "tempting": "C",
      "strategy": {
        "name": "Build a claim–owner–target match",
        "steps": [
          "Write one claim for each author about the exact issue named in the stem.",
          "For every response choice, verify who holds the view and what it targets; reject a true phrase attached to the wrong author or issue."
        ],
        "transfer": "Distinguish ‘criticizes the framing’ from ‘rejects the institution’; qualifications should not become categorical rejections."
      },
      "trim": "T1: artists outside mainstream → T2: mutual influence ↔ → detachment overstated; C gives T2’s criticism to T1.",
      "teacher": {
        "method": "Circle ‘characterization of vernacular artists’ in the stem. Make students identify Text 1’s characterization before summarizing the museum details.",
        "misconception": "Students choose C because it repeats ‘misleading,’ forgetting to check whether Text 1 actually holds that view.",
        "prompt": "Who says the distinction is misleading? Does criticism of an exhibition’s framing mean that museums are unsuitable venues?",
        "check": "Ask students to state the shared topic and the precise disagreement separately: vernacular art versus the strength of its separation from the mainstream."
      },
      "sourceSnapshotHash": "996aabb186fcad76244970d6b9391166fbccc3eed5f67eb120fb2078713e0ca8",
      "related": {
        "testId": "march2026-practice1",
        "questionId": "m2q6",
        "label": "Identify an overstatement across texts",
        "why": "Compare the mycorrhizal-network question: does the second author dispute the goal or the claimed effectiveness of the method?"
      },
      "correctEvidence": "Assigns the response to the right author and targets the right claim: Text 2’s mutual-influence evidence qualifies Text 1’s suggestion of detachment."
    }
  }
};
