window.PEAK_LESSONS = [
  {
    "day": 1,
    "reference": "S49",
    "title": "Ship Dock staffing",
    "stage": "Staffing and labor share",
    "goal": "Confirm who goes where, when they can move, and what coverage remains.",
    "clips": {
      "01": {
        "id": "M4-D01-A01",
        "voice": "V02",
        "text": "Can you spare seven for Ship Dock? Four now would help."
      },
      "02": {
        "id": "M4-D01-A02",
        "voice": "V06",
        "text": "I can send four now and keep three here."
      },
      "03": {
        "id": "M4-D01-A03",
        "voice": "V04",
        "text": "Two names appear twice on the roster."
      },
      "04": {
        "id": "M4-D01-A04",
        "voice": "V05",
        "text": "We sent four of seven. Three stayed for coverage."
      },
      "05": {
        "id": "M4-D01-A05",
        "voice": "V04",
        "text": "Where should the four report?"
      },
      "06": {
        "id": "M4-D01-A06",
        "voice": "V01",
        "text": "Send them to the dock desk in pairs."
      },
      "07": {
        "id": "M4-D01-A07",
        "voice": "V05",
        "text": "One is already downstairs."
      },
      "08": {
        "id": "M4-D01-A08",
        "voice": "V03",
        "text": "Send the other three and confirm all four arrivals."
      },
      "09": {
        "id": "M4-D01-A09",
        "voice": "V01",
        "text": "spare"
      }
    },
    "intent": "Identify the full request and the smaller immediate ask.",
    "misread": "Treat seven as the immediate minimum.",
    "quickPrompt": "Name what you can do now and the limit of your commitment.",
    "quickSeconds": 10,
    "definition": "temporarily release someone who is available",
    "vocabMode": "select",
    "vocabOptions": [
      "back up",
      "staff to plan",
      "code time",
      "spare"
    ],
    "radio": "Four available. Three staying put.",
    "report": "Ship Dock can receive four associates immediately.",
    "supportModel": "Two names appear twice on the roster. What record can we use to verify this?",
    "bridge": "7 available, 4 sent. How many stay, and what does Ship Dock still need confirmed?",
    "bridgeNote": "The original request was seven. Four were sent, three stayed for coverage, and the caller only confirmed that four would help immediately.",
    "clarification": "What’s the latest confirmed update?",
    "leadership": "Send them to the dock desk in pairs. We sent four of seven. Three stayed for coverage.",
    "pressureSeconds": 45,
    "challenge": {
      "aside": "If four are all you can shake loose, I can live with that for the first pull. I’d rather you came back to me about the balance than left your own side thin.",
      "reading": "The first pull can proceed with four while the balance remains negotiable.",
      "alternative": "Four are enough for the entire shift, so the rest of the request can be released.",
      "other": "The dock is expecting a second transfer once the first four arrive.",
      "cue": "“For the first pull” limits the concession. “Came back to me” invites a further conversation without booking three more people.",
      "cloze": "We can ___ four people for an hour without compromising our own coverage.",
      "near": "stand down",
      "far": "rule out",
      "probe": "Which distinct employee IDs are attached to the repeated names?",
      "detour": "Did all four people receive the same reporting instructions?",
      "objection": "If four were sent, why shouldn’t I publish a three-person shortfall at the dock?",
      "reply": "Have the first pair check in at the dock desk and leave the other two here pending confirmation.",
      "plan": "Send the four named on the list and reconcile the person downstairs against the roster afterward.",
      "defense": "I take your point about the arithmetic. Seven was the initial ask, whereas four were sufficient for the first pull. I’d call the balance unconfirmed demand and ask the dock lead whether it still stands before reporting a shortage.",
      "brief": "Four people can leave now. Three must stay for coverage. The dock desk wants arrivals in pairs.",
      "log": "Ship Dock requested seven associates but indicated that four would cover the first pull. We can release four immediately while retaining three locally. I’ll confirm whether further support is required after the first transfer."
    }
  },
  {
    "day": 2,
    "reference": "S41",
    "title": "Training assignment",
    "stage": "Staffing and labor share",
    "goal": "Confirm who goes where, when they can move, and what coverage remains.",
    "clips": {
      "01": {
        "id": "M4-D02-A01",
        "voice": "V04",
        "text": "Please unassign the associate on twelve. They’re training in Pack."
      },
      "02": {
        "id": "M4-D02-A02",
        "voice": "V06",
        "text": "I’ll request the change and wait for confirmation."
      },
      "03": {
        "id": "M4-D02-A03",
        "voice": "V01",
        "text": "Pack shows training, but Sort still shows an active assignment."
      },
      "04": {
        "id": "M4-D02-A04",
        "voice": "V02",
        "text": "The change took twelve minutes because the assignment was still open."
      },
      "05": {
        "id": "M4-D02-A05",
        "voice": "V03",
        "text": "Can I mark this done yet?"
      },
      "06": {
        "id": "M4-D02-A06",
        "voice": "V05",
        "text": "Wait until Support confirms the release."
      },
      "07": {
        "id": "M4-D02-A07",
        "voice": "V06",
        "text": "Support just replied, “Done.”"
      },
      "08": {
        "id": "M4-D02-A08",
        "voice": "V03",
        "text": "Close the request and tell the trainer."
      },
      "09": {
        "id": "M4-D02-A09",
        "voice": "V02",
        "text": "unassign"
      }
    },
    "intent": "Remove the active assignment while the associate trains in Pack.",
    "misread": "Move the associate from Pack back into Sort.",
    "quickPrompt": "Acknowledge the request and name the confirmation you still need.",
    "quickSeconds": 10,
    "definition": "remove an active assignment",
    "vocabMode": "recall",
    "radio": "Release pending on twelve.",
    "report": "Support has been asked to remove the Sort assignment during Pack training.",
    "supportModel": "Pack shows training, but Sort still shows an active assignment. When did you first notice this?",
    "bridge": "Request at 11:19, closure at 11:31. Calculate elapsed time and distinguish request from completion.",
    "clarification": "Which record are you looking at?",
    "leadership": "Wait until Support confirms the release. The change took twelve minutes because the assignment was still open.",
    "pressureSeconds": 45,
    "challenge": {
      "aside": "I need the slot to stop showing as occupied. If it takes Support a while to get round to it, the trainer can carry on in the meantime.",
      "reading": "Training can proceed while the roster change is pending.",
      "alternative": "The trainer has authority to release the Sort slot if Support is delayed.",
      "other": "The slot becomes available as soon as the trainer records attendance.",
      "cue": "Permission to carry on applies to training. The speaker assigns the roster change to Support.",
      "cloze": "Please ___ the associate from station twelve so the slot can be offered again.",
      "near": "sign in",
      "far": "stand in for",
      "probe": "Which system still shows the active assignment, and when did it last sync?",
      "detour": "What time did the trainer start the session in Pack?",
      "objection": "The request took twelve minutes. Can I report twelve minutes of lost training time?",
      "reply": "Yes, provided the trainer has confirmed that the associate is in Pack.",
      "plan": "Treat the reply as confirmation that the associate has finished training as well.",
      "defense": "The two timestamps establish a twelve-minute administrative delay. Since the trainer was free to proceed, treating that entire interval as lost production would overstate the impact. I’d check the attendance log for an actual interruption.",
      "brief": "The trainer can continue. Only Support can confirm that the assignment is cleared.",
      "log": "The associate assigned to twelve is training in Pack. I’ve asked Support to remove the Sort assignment. Training can continue while we await confirmation that the slot has been released."
    }
  },
  {
    "day": 3,
    "reference": "S15B",
    "title": "Squads and Rebin support",
    "stage": "Staffing and labor share",
    "goal": "Confirm who goes where, when they can move, and what coverage remains.",
    "clips": {
      "01": {
        "id": "M4-D03-A01",
        "voice": "V05",
        "text": "We’re running squads today, two inductors per line. Have the quads help Rebin when their line is clear."
      },
      "02": {
        "id": "M4-D03-A02",
        "voice": "V04",
        "text": "I’ll send the quads over once their line is empty."
      },
      "03": {
        "id": "M4-D03-A03",
        "voice": "V06",
        "text": "The line looks empty, but the feed display is delayed."
      },
      "04": {
        "id": "M4-D03-A04",
        "voice": "V03",
        "text": "Two inductors per line increased capacity. Rebin still needs help filling the wall."
      },
      "05": {
        "id": "M4-D03-A05",
        "voice": "V01",
        "text": "Should both inductors leave right away?"
      },
      "06": {
        "id": "M4-D03-A06",
        "voice": "V02",
        "text": "Check for incoming work before moving anyone."
      },
      "07": {
        "id": "M4-D03-A07",
        "voice": "V04",
        "text": "A fresh batch just reached Induct."
      },
      "08": {
        "id": "M4-D03-A08",
        "voice": "V01",
        "text": "Keep the line covered and ask the floater to help Rebin."
      },
      "09": {
        "id": "M4-D03-A09",
        "voice": "V02",
        "text": "help out"
      }
    },
    "intent": "Send the quads only after their line is clear.",
    "misread": "Send the quads immediately because Induct has extra capacity.",
    "quickPrompt": "Use two clauses to make the sequence or condition explicit.",
    "quickSeconds": 10,
    "definition": "give someone extra help",
    "vocabMode": "select",
    "radio": "Quads to Rebin once clear.",
    "report": "Under the Peak staffing model, available quads can help fill the wall between batches.",
    "supportModel": "The line looks empty, but the feed display is delayed. What have we actually confirmed about the cause?",
    "bridge": "Two inductors per line raise Induct capacity, but Rebin is behind. Where is help needed, and when can it move?",
    "clarification": "Can you confirm the timing?",
    "leadership": "Check for incoming work before moving anyone. Two inductors per line increased capacity. Rebin still needs help filling the wall.",
    "pressureSeconds": 45,
    "challenge": {
      "aside": "I know Rebin’s been asking since start-up. Just bear in mind that what looks like a gap between batches can disappear by the time someone walks across.",
      "reading": "Help is contingent on a real gap in incoming work.",
      "alternative": "Rebin has priority at every batch boundary because its request came first.",
      "other": "A clear display authorizes a transfer until the next batch is logged.",
      "cue": "“By the time” highlights the risk that apparent spare capacity will vanish during the move.",
      "cloze": "Once the feed is clear, could the quads ___ over at Rebin for a few minutes?",
      "near": "take over",
      "far": "phase out",
      "probe": "How recent is the feed display relative to the next scheduled batch?",
      "detour": "Which team has waited longer for additional labor?",
      "objection": "If doubling up at Induct raised capacity, why is there still a delay at Rebin?",
      "reply": "Move one inductor now and keep the other on the line until the screen refreshes.",
      "plan": "Send the quads as planned and have the floater watch for the next delivery.",
      "defense": "Additional Induct capacity can shift the constraint downstream. I’d use a floater at Rebin until the feed is genuinely clear, then reassess the transfer against the incoming batch schedule.",
      "brief": "The home line has priority whenever work is inbound. A floater can cover Rebin between batches.",
      "log": "Rebin has requested assistance from the quads between batches. I’ll verify that the home line is clear of incoming work before redeploying anyone, as apparent gaps in feed can be short-lived."
    }
  },
  {
    "day": 4,
    "reference": "S09",
    "title": "After-break swap",
    "stage": "Staffing and labor share",
    "goal": "Confirm who goes where, when they can move, and what coverage remains.",
    "clips": {
      "01": {
        "id": "M4-D04-A01",
        "voice": "V06",
        "text": "Swap the associates at Rebin fifty-one and Induct fifty-one after break."
      },
      "02": {
        "id": "M4-D04-A02",
        "voice": "V01",
        "text": "I’ll check both training records before the swap."
      },
      "03": {
        "id": "M4-D04-A03",
        "voice": "V06",
        "text": "One training record hasn’t synced."
      },
      "04": {
        "id": "M4-D04-A04",
        "voice": "V02",
        "text": "Only one of the two qualifications is visible. The swap is on hold."
      },
      "05": {
        "id": "M4-D04-A05",
        "voice": "V05",
        "text": "Can we switch them anyway?"
      },
      "06": {
        "id": "M4-D04-A06",
        "voice": "V03",
        "text": "I’d keep both in place until Learning verifies eligibility."
      },
      "07": {
        "id": "M4-D04-A07",
        "voice": "V05",
        "text": "Learning confirms both are qualified."
      },
      "08": {
        "id": "M4-D04-A08",
        "voice": "V04",
        "text": "Make the swap and check the pace after ten minutes."
      },
      "09": {
        "id": "M4-D04-A09",
        "voice": "V03",
        "text": "swap"
      }
    },
    "intent": "Exchange the two assignments after break.",
    "misread": "Move only the Rebin associate before break.",
    "quickPrompt": "Confirm the instruction and tell the caller how you will verify it.",
    "quickSeconds": 10,
    "definition": "exchange positions or assignments",
    "vocabMode": "dictation",
    "radio": "Check qualifications before switching.",
    "report": "The exchange hinges on both associates being cleared for their new roles.",
    "supportModel": "One training record hasn’t synced. Can we cross-check this against another source?",
    "bridge": "Two roles need qualifications and only one record is visible. Which action can you confirm?",
    "clarification": "Who has the most recent information?",
    "leadership": "I’d keep both in place until Learning verifies eligibility. Only one of the two qualifications is visible. The swap is on hold.",
    "pressureSeconds": 45,
    "challenge": {
      "aside": "They’ve both worked over there before, as far as I recall. I’d stop short of putting either name on the board on the strength of my memory, though.",
      "reading": "Prior experience is plausible but clearance in each direction needs confirmation.",
      "alternative": "The prior assignments are adequate evidence as long as the move happens after break.",
      "other": "Once one record clears, the first half of the exchange can proceed independently.",
      "cue": "“As far as I recall” hedges the evidence. “Either” makes the reservation apply to both people.",
      "cloze": "After break we’ll ___ the two associates so each covers the other’s position.",
      "near": "backfill",
      "far": "stagger",
      "probe": "Can Learning verify both destination qualifications against the source record?",
      "detour": "Which associate has worked more hours at the current station?",
      "objection": "Why hold up a two-person exchange over one missing record if the other one checks out?",
      "reply": "Move the cleared associate first and let the second stay put until the record syncs.",
      "plan": "Wait for a second manual check after Learning confirms both qualifications and keep the original assignments for now.",
      "defense": "The exchange only works if both people can cover their destinations. Moving one now risks leaving an uncovered position. I’d hold the pair in place until Learning confirms the second record.",
      "brief": "Qualification for each destination must be verified before a move.",
      "log": "The exchange between Rebin 51 and Induct 51 is scheduled for after break. Both destination qualifications must be verified before the exchange can proceed, regardless of previous experience."
    }
  },
  {
    "day": 5,
    "reference": "S37",
    "title": "Relief at six",
    "stage": "Staffing and labor share",
    "goal": "Confirm who goes where, when they can move, and what coverage remains.",
    "clips": {
      "01": {
        "id": "M4-D05-A01",
        "voice": "V05",
        "text": "Two indirects leave at six. Can you line up coverage for both?"
      },
      "02": {
        "id": "M4-D05-A02",
        "voice": "V04",
        "text": "I’ve got one replacement. I’m still looking for the second."
      },
      "03": {
        "id": "M4-D05-A03",
        "voice": "V03",
        "text": "The schedule lists a replacement who leaves at the same time."
      },
      "04": {
        "id": "M4-D05-A04",
        "voice": "V02",
        "text": "We have one of two relief positions covered for six."
      },
      "05": {
        "id": "M4-D05-A05",
        "voice": "V01",
        "text": "Who’s taking over collection?"
      },
      "06": {
        "id": "M4-D05-A06",
        "voice": "V06",
        "text": "I’ll keep the confirmed replacement on collection."
      },
      "07": {
        "id": "M4-D05-A07",
        "voice": "V03",
        "text": "The second replacement is delayed."
      },
      "08": {
        "id": "M4-D05-A08",
        "voice": "V01",
        "text": "Ask the lead to cover the gap until relief arrives."
      },
      "09": {
        "id": "M4-D05-A09",
        "voice": "V06",
        "text": "line up"
      }
    },
    "intent": "Arrange two replacements for the same departure time.",
    "misread": "Cover one position and treat the request as filled.",
    "quickPrompt": "Give the next shift a brief update it can act on.",
    "quickSeconds": 10,
    "definition": "arrange coverage in advance",
    "vocabMode": "select",
    "radio": "One covered, one open.",
    "report": "We still need relief for one of the two six o’clock departures.",
    "supportModel": "The schedule lists a replacement who leaves at the same time. When was the last reliable reading?",
    "bridge": "Two departures at six and one relief person confirmed. Report the open gap and the time it matters.",
    "clarification": "What do we still need to verify?",
    "leadership": "I’ll keep the confirmed replacement on collection. We have one of two relief positions covered for six.",
    "pressureSeconds": 45,
    "challenge": {
      "aside": "Someone penciled a name in beside collection. That would take care of one of the two, assuming they’re still on the clock when we need them.",
      "reading": "The entry is provisional until the end time is checked.",
      "alternative": "Collection is covered, leaving only the other function to verify.",
      "other": "One relief person can cover the two departures if collection goes first.",
      "cue": "“Penciled in” and “assuming” qualify a proposed assignment. Neither establishes an overlap.",
      "cloze": "Can you ___ relief in advance so both positions are staffed at six?",
      "near": "take up",
      "far": "hold off",
      "probe": "Whose scheduled end time extends beyond the six o’clock handoff?",
      "detour": "Which position tends to take longer to learn?",
      "objection": "The roster has two names. Why are you still counting one open position?",
      "reply": "Use the name penciled in for collection and save the confirmed replacement for the other gap.",
      "plan": "Keep both positions on the posted plan until the delayed replacement clocks in.",
      "defense": "The second name looks reassuring until you compare end times. Someone leaving at six cannot cover a six o’clock departure. I’d keep the confirmed replacement on collection and name a temporary owner for the other gap.",
      "brief": "One replacement has accepted collection. A second is still needed at six.",
      "log": "Two indirect associates are due to leave at six. Collection has one confirmed replacement. I’m checking the remaining candidate’s end time to establish whether the second position can be covered."
    }
  },
  {
    "day": 6,
    "reference": "S42",
    "title": "Staggered breaks",
    "stage": "Staffing and labor share",
    "goal": "Confirm who goes where, when they can move, and what coverage remains.",
    "clips": {
      "01": {
        "id": "M4-D06-A01",
        "voice": "V01",
        "text": "Eleven sorters are taking early break. Hold the ten packers for now."
      },
      "02": {
        "id": "M4-D06-A02",
        "voice": "V02",
        "text": "Copy, Sort goes first. Pack stays until you call."
      },
      "03": {
        "id": "M4-D06-A03",
        "voice": "V05",
        "text": "The break list shows both groups leaving together."
      },
      "04": {
        "id": "M4-D06-A04",
        "voice": "V06",
        "text": "Eleven left as planned. Ten stayed to maintain Pack coverage."
      },
      "05": {
        "id": "M4-D06-A05",
        "voice": "V04",
        "text": "Did both groups leave?"
      },
      "06": {
        "id": "M4-D06-A06",
        "voice": "V03",
        "text": "Only Sort left. I’ll update the break list."
      },
      "07": {
        "id": "M4-D06-A07",
        "voice": "V02",
        "text": "Pack wants to leave before Sort returns."
      },
      "08": {
        "id": "M4-D06-A08",
        "voice": "V04",
        "text": "Check coverage with Flow before releasing the next group."
      },
      "09": {
        "id": "M4-D06-A09",
        "voice": "V05",
        "text": "hold"
      }
    },
    "intent": "Release Sort first and keep Pack in place until called.",
    "misread": "Release Pack once the eleven sorters have left.",
    "quickPrompt": "Name what you can do now and the limit of your commitment.",
    "quickSeconds": 10,
    "definition": "keep somebody in position until further notice",
    "vocabMode": "select",
    "radio": "Sort first. Pack on standby.",
    "report": "We’re staggering breaks to preserve packing capacity.",
    "supportModel": "The break list shows both groups leaving together. Has this happened again since the first report?",
    "bridge": "Eleven sorters left and ten packers are waiting. Report both statuses and what releases the second group.",
    "clarification": "Can you share the original report?",
    "leadership": "Only Sort left. I’ll update the break list. Eleven left as planned. Ten stayed to maintain Pack coverage.",
    "pressureSeconds": 45,
    "challenge": {
      "aside": "I’m not married to waiting for every last sorter to get back. What I can’t have is both sides thin at the same time, so let me make the call on Pack.",
      "reading": "Pack needs an explicit release based on coverage, even if some sorters are still out.",
      "alternative": "Pack can leave once a majority of Sort is back on the floor.",
      "other": "The last sorter’s return automatically releases the ten packers.",
      "cue": "The speaker relaxes an absolute timing rule but retains authority over the second release.",
      "cloze": "Please ___ the second group here until Flow gives the go-ahead.",
      "near": "stand down",
      "far": "send down",
      "probe": "Does the list show planned times or the times people actually left?",
      "detour": "Were the two groups originally scheduled for breaks of equal length?",
      "objection": "Why stagger twenty-one people if the posted schedule allows everyone to leave together?",
      "reply": "Sort left first. Pack can follow as soon as the first few sorters return.",
      "plan": "Release Pack once a few sorters get back and tell Flow how many returned.",
      "defense": "A simultaneous release would remove both groups at once. Eleven have left and ten are protecting Pack, so I’d ask Flow to confirm effective coverage before releasing the second group, even if some sorters are already back.",
      "brief": "Flow owns the release of the second group. Sort has permission to leave first.",
      "log": "Eleven sorters are taking the first break while ten packers remain in position. Flow will authorize the second release once floor coverage is sufficient to keep Pack staffed."
    }
  },
  {
    "day": 7,
    "reference": "S36",
    "title": "ICQA staffing gap",
    "stage": "Staffing and labor share",
    "goal": "Confirm who goes where, when they can move, and what coverage remains.",
    "clips": {
      "01": {
        "id": "M4-D07-A01",
        "voice": "V04",
        "text": "ICQA planned for fourteen and has six. Check who’s trained before offering help."
      },
      "02": {
        "id": "M4-D07-A02",
        "voice": "V02",
        "text": "They’re eight short. I’ll check the training list."
      },
      "03": {
        "id": "M4-D07-A03",
        "voice": "V06",
        "text": "The filter includes associates already assigned to Ship Dock."
      },
      "04": {
        "id": "M4-D07-A04",
        "voice": "V01",
        "text": "Of eight openings, only two have eligible volunteers here."
      },
      "05": {
        "id": "M4-D07-A05",
        "voice": "V05",
        "text": "Can you commit all eight?"
      },
      "06": {
        "id": "M4-D07-A06",
        "voice": "V03",
        "text": "I can offer two once their current leads release them."
      },
      "07": {
        "id": "M4-D07-A07",
        "voice": "V06",
        "text": "One volunteer has an active assignment."
      },
      "08": {
        "id": "M4-D07-A08",
        "voice": "V05",
        "text": "Offer one now and verify the other assignment."
      },
      "09": {
        "id": "M4-D07-A09",
        "voice": "V02",
        "text": "be short"
      }
    },
    "intent": "Verify qualifications before committing help.",
    "misread": "Offer eight people as soon as the gap is calculated.",
    "quickPrompt": "Acknowledge the request and name the confirmation you still need.",
    "quickSeconds": 10,
    "definition": "have fewer people than needed",
    "vocabMode": "select",
    "vocabOptions": [
      "wait on",
      "keep up",
      "be short",
      "break down"
    ],
    "radio": "Eight openings. Checking eligibility.",
    "report": "The staffing gap is eight, subject to a review of available skills.",
    "supportModel": "The filter includes associates already assigned to Ship Dock. Which other stations or records are affected?",
    "bridge": "Fourteen planned, six present, two eligible candidates. Give the gap and the verified pool separately.",
    "bridgeNote": "There are eight openings and two eligible candidates. Eligibility is not a confirmed transfer.",
    "clarification": "What’s the latest confirmed update?",
    "leadership": "I can offer two once their current leads release them. Of eight openings, only two have eligible volunteers here.",
    "pressureSeconds": 45,
    "challenge": {
      "aside": "If the list comes back with eight names, great. I’d sooner hear what you can actually release than have to walk the offer back once the other leads weigh in.",
      "reading": "A credible offer accounts for skills and current commitments.",
      "alternative": "An eligibility list settles the offer provided all eight are qualified.",
      "other": "The speaker prefers waiting for eight releases before offering anyone.",
      "cue": "“Walk the offer back” means retracting an overcommitment. Eight is a preference, not a minimum batch.",
      "cloze": "Even with both eligible volunteers, we would still ___ six people against plan.",
      "near": "be down to",
      "far": "run through",
      "probe": "Which qualified volunteers have already been released by their current leads?",
      "detour": "Which eight openings have been on the ICQA schedule longest?",
      "objection": "We have two qualified volunteers. Why can’t I reduce the shortfall from eight to six right now?",
      "reply": "I can commit both eligible volunteers and arrange their releases after they report.",
      "plan": "Count one release as filling both eligible slots while the second assignment is checked.",
      "defense": "Six against fourteen leaves eight vacancies. Both volunteers may be qualified, but their current leads still control release. I’d lower the reported gap only when transfers are confirmed.",
      "brief": "Two trained volunteers are on the list. Each needs release from their current lead.",
      "log": "ICQA has six people against a plan of fourteen. Two trained volunteers may be available. I’ll verify their current assignments and obtain release from both leads before confirming any transfer."
    }
  },
  {
    "day": 8,
    "reference": "S34",
    "title": "Problem Solve coverage",
    "stage": "Staffing and labor share",
    "goal": "Confirm who goes where, when they can move, and what coverage remains.",
    "clips": {
      "01": {
        "id": "M4-D08-A01",
        "voice": "V05",
        "text": "Problem Solve has a chaser, a collector and someone checking in. Who’s packing?"
      },
      "02": {
        "id": "M4-D08-A02",
        "voice": "V04",
        "text": "Nobody yet. I’ll request a qualified packer."
      },
      "03": {
        "id": "M4-D08-A03",
        "voice": "V03",
        "text": "The staffing board counts check-in twice."
      },
      "04": {
        "id": "M4-D08-A04",
        "voice": "V02",
        "text": "Three roles are covered. Packing is the remaining gap."
      },
      "05": {
        "id": "M4-D08-A05",
        "voice": "V01",
        "text": "Could the collector cover both?"
      },
      "06": {
        "id": "M4-D08-A06",
        "voice": "V03",
        "text": "I’d keep collection staffed while we find a packer."
      },
      "07": {
        "id": "M4-D08-A07",
        "voice": "V01",
        "text": "A trained packer just became available."
      },
      "08": {
        "id": "M4-D08-A08",
        "voice": "V06",
        "text": "Confirm the transfer and update the board to four."
      },
      "09": {
        "id": "M4-D08-A09",
        "voice": "V04",
        "text": "check in"
      }
    },
    "intent": "Identify who is covering packing.",
    "misread": "Assign another person to check-in.",
    "quickPrompt": "Use two clauses to make the sequence or condition explicit.",
    "quickSeconds": 10,
    "definition": "receive and log incoming items",
    "vocabMode": "recall",
    "radio": "Packing still needs coverage.",
    "report": "The current team covers intake and collection but lacks a dedicated packer.",
    "supportModel": "The staffing board counts check-in twice. Who can verify that this is resolved?",
    "bridge": "Three of four roles are covered. Identify the missing role and what you still need to confirm.",
    "clarification": "Which record are you looking at?",
    "leadership": "I’d keep collection staffed while we find a packer. Three roles are covered. Packing is the remaining gap.",
    "pressureSeconds": 45,
    "challenge": {
      "aside": "I’m seeing four entries here, which would usually put us in decent shape. What I’m struggling to find is anyone I could actually point a packing question to.",
      "reading": "The count may conceal an uncovered function.",
      "alternative": "The caller is asking which of the four packers is senior.",
      "other": "Packing appears covered but a separate point of contact is requested.",
      "cue": "The speaker contrasts a reassuring row count with the absence of a named packing owner.",
      "cloze": "Who will ___ incoming totes and log each arrival while the collector is away?",
      "near": "sign out of",
      "far": "hand back",
      "probe": "Can you map each unique person to a distinct function on the floor?",
      "detour": "Did the four entries come from the same staffing export?",
      "objection": "If I see four entries for four roles, what evidence would justify asking for anyone else?",
      "reply": "Have the collector pack between pickups and keep the four existing entries for now.",
      "plan": "Count the newly available packer as active immediately and leave the duplicated entry for the next refresh.",
      "defense": "Four entries represent three distinct functions because intake is counted twice. Moving the collector could simply shift the gap. I’d ask for a qualified packer and verify all four owners before closing the request.",
      "brief": "Intake, chasing and collection are staffed. Packing requires a trained associate.",
      "log": "Three functions in Problem Solve have named owners. Packing still requires a qualified associate, so I’ve requested a separate assignment to avoid compromising collection while the vacancy is filled."
    }
  },
  {
    "day": 9,
    "reference": "S43",
    "title": "Desk coverage",
    "stage": "Staffing and labor share",
    "goal": "Confirm who goes where, when they can move, and what coverage remains.",
    "clips": {
      "01": {
        "id": "M4-D09-A01",
        "voice": "V03",
        "text": "Cover sixty-eight and keep an eye on the desk. Call if somebody walks up."
      },
      "02": {
        "id": "M4-D09-A02",
        "voice": "V06",
        "text": "I’m at sixty-eight. I’ll ask Problem Solve to radio me."
      },
      "03": {
        "id": "M4-D09-A03",
        "voice": "V02",
        "text": "The desk radio isn’t receiving calls."
      },
      "04": {
        "id": "M4-D09-A04",
        "voice": "V01",
        "text": "One person is covering two locations, so desk notifications are delayed."
      },
      "05": {
        "id": "M4-D09-A05",
        "voice": "V02",
        "text": "Can you see the desk from there?"
      },
      "06": {
        "id": "M4-D09-A06",
        "voice": "V04",
        "text": "I need someone with a clear view to flag arrivals."
      },
      "07": {
        "id": "M4-D09-A07",
        "voice": "V06",
        "text": "An associate is waiting at the desk."
      },
      "08": {
        "id": "M4-D09-A08",
        "voice": "V05",
        "text": "Acknowledge the wait and arrange relief before leaving the station."
      },
      "09": {
        "id": "M4-D09-A09",
        "voice": "V01",
        "text": "keep an eye on"
      }
    },
    "intent": "Cover station 68 and report anyone who comes to the desk.",
    "misread": "Leave 68 and staff the desk full-time.",
    "quickPrompt": "Confirm the instruction and tell the caller how you will verify it.",
    "quickSeconds": 10,
    "definition": "watch something while doing other work",
    "vocabMode": "select",
    "radio": "On sixty-eight. Radio me for the desk.",
    "report": "A desk contact will need to relay requests while I cover the station.",
    "supportModel": "The desk radio isn’t receiving calls. Can we check for the same issue at the next interval?",
    "bridge": "One person covers two locations and the radio is unreliable. What will be delayed, and what needs a backup?",
    "clarification": "Can you confirm the timing?",
    "leadership": "I need someone with a clear view to flag arrivals. One person is covering two locations, so desk notifications are delayed.",
    "pressureSeconds": 45,
    "challenge": {
      "aside": "I realize that’s a bit of a stretch from where you’ll be. If the desk’s out of sight, get somebody to give you a heads-up rather than disappearing from your post.",
      "reading": "Arrange a relay if necessary while retaining station coverage.",
      "alternative": "Split the time evenly between the desk and the station.",
      "other": "Move nearer the desk whenever the radio is quiet.",
      "cue": "“Heads-up” delegates notification. Responsibility for the assigned station stays with the listener.",
      "cloze": "Can someone ___ the entrance and flag anyone who walks up?",
      "near": "take over from",
      "far": "catch up with",
      "probe": "Who has a direct view of the desk and a working channel to 68?",
      "detour": "Which of the two locations had the higher footfall last hour?",
      "objection": "Can we describe both locations as covered if one person has technically been assigned to both?",
      "reply": "I can check the desk between tasks at sixty-eight if the queue stays short.",
      "plan": "Step away to acknowledge the visitor and ask for station relief from the desk.",
      "defense": "We can say one person has been assigned both duties. With the radio unreliable, that gives us little assurance of timely notification at the desk. I’d arrange a visible relay before reporting both points covered.",
      "brief": "You are at 68. Problem Solve can arrange a desk contact if line of sight is poor.",
      "log": "Station 68 remains my primary assignment. I’ve asked Problem Solve to arrange a contact with a clear view of the desk so that arrivals can be reported without interrupting station coverage."
    }
  },
  {
    "day": 10,
    "reference": "S30",
    "title": "Low-side reassignment",
    "stage": "Staffing and labor share",
    "goal": "Confirm who goes where, when they can move, and what coverage remains.",
    "clips": {
      "01": {
        "id": "M4-D10-A01",
        "voice": "V02",
        "text": "Scratch that. You’re on the low side with Sort, and Max is covering Pack."
      },
      "02": {
        "id": "M4-D10-A02",
        "voice": "V01",
        "text": "Copy the change. I’ll take low-side Sort and confirm the split."
      },
      "03": {
        "id": "M4-D10-A03",
        "voice": "V06",
        "text": "The posted plan still assigns both people to Pack."
      },
      "04": {
        "id": "M4-D10-A04",
        "voice": "V05",
        "text": "The old plan left low-side Sort uncovered for five minutes."
      },
      "05": {
        "id": "M4-D10-A05",
        "voice": "V04",
        "text": "Which version should we follow?"
      },
      "06": {
        "id": "M4-D10-A06",
        "voice": "V03",
        "text": "Use the latest confirmed assignment and correct the post."
      },
      "07": {
        "id": "M4-D10-A07",
        "voice": "V05",
        "text": "The high-side lead asks to switch."
      },
      "08": {
        "id": "M4-D10-A08",
        "voice": "V04",
        "text": "Agree on the handoff time and broadcast the new split."
      },
      "09": {
        "id": "M4-D10-A09",
        "voice": "V03",
        "text": "scratch that"
      }
    },
    "intent": "Replace the earlier plan and confirm the split with Max.",
    "misread": "Keep the original Pack assignment and add Sort when possible.",
    "quickPrompt": "Give the next shift a brief update it can act on.",
    "quickSeconds": 10,
    "definition": "cancel the prior instruction",
    "vocabMode": "dictation",
    "radio": "Low side confirmed. Max has Pack.",
    "report": "The revised plan puts me on Sort and assigns Pack to Max.",
    "supportModel": "The posted plan still assigns both people to Pack. What should the next shift verify first?",
    "bridge": "The old plan duplicated Pack coverage for five minutes. Explain the gap and confirm who owns each area now.",
    "clarification": "Who has the most recent information?",
    "leadership": "Use the latest confirmed assignment and correct the post. The old plan left low-side Sort uncovered for five minutes.",
    "pressureSeconds": 45,
    "challenge": {
      "aside": "That note I sent earlier is doing the rounds again. It was accurate when I wrote it, but if you go by that now we’ll have two people in Pack and nobody where I need you.",
      "reading": "The spoken correction supersedes a previously valid posting.",
      "alternative": "The previous written plan remains binding until a new note circulates.",
      "other": "The overlap in Pack is intentional until the next rotation.",
      "cue": "“Accurate when I wrote it” grants the old plan past validity while withdrawing its present force.",
      "cloze": "I said Pack a moment ago, but ___ — Max has Pack and you have Sort.",
      "near": "Hold that thought",
      "far": "Put that on hold",
      "probe": "Which assignment was confirmed most recently, and who has seen the correction?",
      "detour": "Who first circulated the written version of the plan?",
      "objection": "If our total headcount never changed, why mention five minutes of duplicate Pack coverage?",
      "reply": "Follow the posted split until the next written update, then notify the low-side lead.",
      "plan": "Move to the high side on request and ask the low-side lead to confirm the effective time later.",
      "defense": "Five minutes of overlapping Pack assignments left low-side Sort exposed even though total headcount balanced. I’d confirm the revised split over the radio and replace the obsolete post to prevent another overlap.",
      "brief": "The caller is the lead who issued the earlier written assignment.",
      "log": "The revised assignment places me on low-side Sort and Max in Pack. I’ll correct the earlier posting and ask both leads to acknowledge the change to avoid duplicated coverage."
    }
  },
  {
    "day": 11,
    "reference": "S01",
    "title": "Back-to-back wall drops",
    "stage": "Tray count and recirculation",
    "goal": "Separate local constraints from area averages and distinguish dispatch from receipt.",
    "clips": {
      "01": {
        "id": "M4-D11-A01",
        "voice": "V06",
        "text": "We dropped two walls back-to-back. What happened on four and twenty-two?"
      },
      "02": {
        "id": "M4-D11-A02",
        "voice": "V01",
        "text": "TC rose after both closures. I’m checking each wall separately."
      },
      "03": {
        "id": "M4-D11-A03",
        "voice": "V05",
        "text": "Wall four’s last reading predates the closures."
      },
      "04": {
        "id": "M4-D11-A04",
        "voice": "V03",
        "text": "We closed two walls and hit gridlock. TC is back on target."
      },
      "05": {
        "id": "M4-D11-A05",
        "voice": "V02",
        "text": "Was twenty-two unattended?"
      },
      "06": {
        "id": "M4-D11-A06",
        "voice": "V04",
        "text": "Yes, coverage lapsed there. I’ve spoken with the associate."
      },
      "07": {
        "id": "M4-D11-A07",
        "voice": "V01",
        "text": "Four still shows high recirc."
      },
      "08": {
        "id": "M4-D11-A08",
        "voice": "V02",
        "text": "Get a fresh reading on four before linking both events."
      },
      "09": {
        "id": "M4-D11-A09",
        "voice": "V05",
        "text": "back-to-back"
      }
    },
    "intent": "Investigate what happened on walls 4 and 22.",
    "misread": "Assume both walls stopped for the same reason.",
    "quickPrompt": "Name what you can do now and the limit of your commitment.",
    "quickSeconds": 9,
    "definition": "one immediately after another",
    "vocabMode": "select",
    "radio": "TC recovered. Checking four and twenty-two.",
    "report": "Both closures preceded the increase. Each wall still needs an individual review.",
    "supportModel": "Wall four’s last reading predates the closures. When did you first notice this?",
    "bridge": "Two walls closed in succession, gridlock followed, and tray count recovered. Separate what happened from the current status.",
    "clarification": "Can you share the original report?",
    "leadership": "Yes, coverage lapsed there. I’ve spoken with the associate. We closed two walls and hit gridlock. TC is back on target.",
    "pressureSeconds": 40,
    "challenge": {
      "aside": "I’m hearing they both went the same way. That may well be how it felt on the floor, but I’d like the readings either side of each drop before we roll them into one account.",
      "reading": "A common explanation remains a possibility pending separate timelines.",
      "alternative": "The floor account already establishes one incident with two effects.",
      "other": "The caller doubts the closures happened close together.",
      "cue": "“May well” concedes plausibility. The request for readings on either side calls for evidence of sequence.",
      "cloze": "The two closures happened ___, leaving almost no recovery time between them.",
      "near": "in tandem",
      "far": "intermittently",
      "probe": "When was wall four last sampled relative to each closure?",
      "detour": "Did the same operator file the two closure reports?",
      "objection": "Tray count is back on target. What value is there in reporting the earlier gridlock?",
      "reply": "The recovery in TC suggests coverage was in place on both walls throughout.",
      "plan": "Use the last available reading on four to attribute both events to high recirc.",
      "defense": "Current tray count answers a different question from what disrupted the interval. The closures coincided with gridlock, but wall four’s reading predates them. I’d report recovery and keep the two investigations separate.",
      "brief": "Tray count rose after both closures. A later check confirmed a coverage lapse on 22 and a conversation with the associate.",
      "log": "Tray count rose following two successive closures. I’ll compare the readings immediately before and after each closure on walls 4 and 22 to establish whether they share a common explanation."
    }
  },
  {
    "day": 12,
    "reference": "S02",
    "title": "Local recirc spike",
    "stage": "Tray count and recirculation",
    "goal": "Separate local constraints from area averages and distinguish dispatch from receipt.",
    "clips": {
      "01": {
        "id": "M4-D12-A01",
        "voice": "V06",
        "text": "Recirc is at six point two percent. Can we absorb the extra volume on the odd walls?"
      },
      "02": {
        "id": "M4-D12-A02",
        "voice": "V05",
        "text": "We can handle it for now. I’ll watch the odd walls closely."
      },
      "03": {
        "id": "M4-D12-A03",
        "voice": "V04",
        "text": "The overall average hides a spike on seven."
      },
      "04": {
        "id": "M4-D12-A04",
        "voice": "V01",
        "text": "The average held at six point two percent, but seven reached nine."
      },
      "05": {
        "id": "M4-D12-A05",
        "voice": "V03",
        "text": "Should we move everyone to seven?"
      },
      "06": {
        "id": "M4-D12-A06",
        "voice": "V04",
        "text": "Start with one floater and check the next reading."
      },
      "07": {
        "id": "M4-D12-A07",
        "voice": "V03",
        "text": "Nine just overtook seven."
      },
      "08": {
        "id": "M4-D12-A08",
        "voice": "V02",
        "text": "Compare the latest counts and redirect support where needed."
      },
      "09": {
        "id": "M4-D12-A09",
        "voice": "V06",
        "text": "absorb"
      }
    },
    "intent": "Assess whether the odd walls can take the extra volume.",
    "misread": "Use 6.2 percent as the rate for every wall.",
    "quickPrompt": "Acknowledge the request and name the confirmation you still need.",
    "quickSeconds": 9,
    "definition": "take on additional workload",
    "vocabMode": "select",
    "vocabOptions": [
      "rule out",
      "get stuck",
      "unassign",
      "absorb"
    ],
    "radio": "Six point two overall. Watching odd walls.",
    "report": "The area can absorb the current load, although individual walls need monitoring.",
    "supportModel": "The overall average hides a spike on seven. What have we actually confirmed about the cause?",
    "bridge": "Overall recirc is 6.2%, wall 7 is at 9%. Give the contrast and say what you would monitor next.",
    "bridgeNote": "Wall seven was 2.8 percentage points above the overall figure.",
    "clarification": "What’s the latest confirmed update?",
    "leadership": "Start with one floater and check the next reading. The average held at six point two percent, but seven reached nine.",
    "pressureSeconds": 40,
    "challenge": {
      "aside": "I’m comfortable taking a little more on the face of it. What would make me nervous is finding out the average has been doing us a favor on one of those walls.",
      "reading": "The offer depends on how unevenly the load is distributed.",
      "alternative": "The area figure sets a ceiling that each odd wall must already meet.",
      "other": "The speaker wants the odd walls taken out of the calculation.",
      "cue": "“On the face of it” signals a provisional view. The favorable average could mask a local spike.",
      "cloze": "Can the odd walls ___ the extra volume without pushing recirc higher?",
      "near": "account for",
      "far": "clear out",
      "probe": "Do the area figure and the spike on seven cover the same interval?",
      "detour": "How many odd walls were included in yesterday’s staffing plan?",
      "objection": "The area is at 6.2 percent. Why would a wall at nine warrant a separate decision?",
      "reply": "Move the whole group to seven for one interval, then compare the average.",
      "plan": "Keep support on seven until the hourly average confirms the ranking has changed.",
      "defense": "The area figure is useful for capacity planning, yet seven is 2.8 percentage points higher. I’d send one floater and check the next comparable reading before committing broader support.",
      "brief": "One floater is available now. Additional transfers would take support away from the other odd walls.",
      "log": "The area is currently absorbing the extra volume at 6.2 percent recirc. I’ll monitor the odd walls individually and review any local spike before committing further capacity."
    }
  },
  {
    "day": 13,
    "reference": "S03",
    "title": "Tote shortage recovery",
    "stage": "Tray count and recirculation",
    "goal": "Separate local constraints from area averages and distinguish dispatch from receipt.",
    "clips": {
      "01": {
        "id": "M4-D13-A01",
        "voice": "V05",
        "text": "We’ve been out of totes most of the hour. How much time can we claw back?"
      },
      "02": {
        "id": "M4-D13-A02",
        "voice": "V06",
        "text": "I’ll estimate recovery once we know when totes will arrive."
      },
      "03": {
        "id": "M4-D13-A03",
        "voice": "V01",
        "text": "The tote arrival estimate stopped updating."
      },
      "04": {
        "id": "M4-D13-A04",
        "voice": "V03",
        "text": "We lost forty minutes of feed and recovered ten minutes of the delay."
      },
      "05": {
        "id": "M4-D13-A05",
        "voice": "V04",
        "text": "Can we still hit plan?"
      },
      "06": {
        "id": "M4-D13-A06",
        "voice": "V02",
        "text": "We’re thirty minutes behind. I need the current rate to forecast the finish."
      },
      "07": {
        "id": "M4-D13-A07",
        "voice": "V04",
        "text": "The next delivery has been split."
      },
      "08": {
        "id": "M4-D13-A08",
        "voice": "V01",
        "text": "Recalculate using the first confirmed batch only."
      },
      "09": {
        "id": "M4-D13-A09",
        "voice": "V06",
        "text": "claw back"
      }
    },
    "intent": "Estimate what time can be recovered once supply is known.",
    "misread": "Promise to recover all lost time before learning the tote ETA.",
    "quickPrompt": "Use two clauses to make the sequence or condition explicit.",
    "quickSeconds": 9,
    "definition": "recover part of an earlier loss",
    "vocabMode": "recall",
    "radio": "Need a tote ETA for recovery.",
    "report": "A reliable recovery estimate depends on the next tote delivery.",
    "supportModel": "The tote arrival estimate stopped updating. Can we cross-check this against another source?",
    "bridge": "Forty minutes lost, ten recovered. Calculate the net delay and state what could change the estimate.",
    "bridgeNote": "The net delay is thirty minutes. Recheck the estimate after the next tote delivery.",
    "clarification": "Which record are you looking at?",
    "leadership": "We’re thirty minutes behind. I need the current rate to forecast the finish. We lost forty minutes of feed and recovered ten minutes of the delay.",
    "pressureSeconds": 40,
    "challenge": {
      "aside": "I can get away with a range on the call. What I don’t want to do is build a finish time around a truck that’s still described as being just round the corner.",
      "reading": "A qualified estimate is acceptable once a delivery assumption is defensible.",
      "alternative": "A firm arrival time is necessary before any range may be discussed.",
      "other": "The informal ETA is a reasonable baseline if the forecast is a range.",
      "cue": "“Get away with a range” relaxes precision, while the truck remark rules out relying on vague reassurance.",
      "cloze": "How much of the forty-minute delay could we ___ once feed resumes?",
      "near": "write off",
      "far": "fall behind",
      "probe": "When was a delivery last confirmed by the sending team?",
      "detour": "How many totes would fit on a full delivery vehicle?",
      "objection": "If we recovered ten minutes, can we move the projected finish forward by ten regardless of the next load?",
      "reply": "We should still hit plan if the truck arrives at the last time shown on the display.",
      "plan": "Keep the original finish estimate and use the second batch to cover any variance.",
      "defense": "We have narrowed the delay to thirty minutes. A ten-minute recovery so far gives us no guarantee about the next delivery. Once dispatch confirms its size and timing, I’ll give a range tied to the sustainable feed rate.",
      "brief": "The original delay is forty minutes. You are waiting for an updated delivery time and current production rate.",
      "log": "A tote shortage disrupted feed for much of the hour. I’ll issue a recovery range once dispatch confirms the next delivery and we can estimate how much lost time the current rate will offset."
    }
  },
  {
    "day": 14,
    "reference": "S05",
    "title": "Attribution by wall",
    "stage": "Tray count and recirculation",
    "goal": "Separate local constraints from area averages and distinguish dispatch from receipt.",
    "clips": {
      "01": {
        "id": "M4-D14-A01",
        "voice": "V04",
        "text": "Is most of that ten percent recirc coming from the new sorters’ lanes?"
      },
      "02": {
        "id": "M4-D14-A02",
        "voice": "V02",
        "text": "Most of it came from walls two, twenty and twelve."
      },
      "03": {
        "id": "M4-D14-A03",
        "voice": "V05",
        "text": "The staffing map still shows yesterday’s training groups."
      },
      "04": {
        "id": "M4-D14-A04",
        "voice": "V03",
        "text": "Four developing sorters were across three walls. We redistributed them."
      },
      "05": {
        "id": "M4-D14-A05",
        "voice": "V02",
        "text": "Did moving them fix it?"
      },
      "06": {
        "id": "M4-D14-A06",
        "voice": "V01",
        "text": "The moves are complete. We need another interval to measure the impact."
      },
      "07": {
        "id": "M4-D14-A07",
        "voice": "V05",
        "text": "Rates dipped after the move."
      },
      "08": {
        "id": "M4-D14-A08",
        "voice": "V06",
        "text": "Compare both rates and recirc before recommending another change."
      },
      "09": {
        "id": "M4-D14-A09",
        "voice": "V03",
        "text": "come from"
      }
    },
    "intent": "Check how much recirc came from the relevant lanes.",
    "misread": "Attribute the full ten percent to newly trained sorters.",
    "quickPrompt": "Confirm the instruction and tell the caller how you will verify it.",
    "quickSeconds": 9,
    "definition": "originate in a place or group",
    "vocabMode": "select",
    "radio": "Main contributors were two, twenty and twelve.",
    "report": "The concentration of recirc led us to redistribute the training group.",
    "supportModel": "The staffing map still shows yesterday’s training groups. When was the last reliable reading?",
    "bridge": "Four developing sorters were spread across three walls and then moved. Report the move and identify the evidence you need to claim improvement.",
    "clarification": "Can you confirm the timing?",
    "leadership": "The moves are complete. We need another interval to measure the impact. Four developing sorters were across three walls. We redistributed them.",
    "pressureSeconds": 40,
    "challenge": {
      "aside": "I can see why people have put two and two together. Before that turns into a coaching point, can we pin down where those folks were actually working during the spike?",
      "reading": "Location at the time of the spike matters before attributing responsibility.",
      "alternative": "The speaker wants coaching restricted to staff currently assigned to those lanes.",
      "other": "The training group’s involvement is established and only its size is uncertain.",
      "cue": "“Put two and two together” describes an inference. The speaker asks for contemporaneous evidence before acting on it.",
      "cloze": "Which lanes did most of the recirculated volume ___ during that interval?",
      "near": "go through",
      "far": "feed into",
      "probe": "Can we match actual sign-ins to the time window of the spike?",
      "detour": "How many people are due to complete training this week?",
      "objection": "Can we credit the staffing move with fixing recirc as soon as the new assignments show up?",
      "reply": "Yes, the redistribution removes the main source of recirc from those lanes.",
      "plan": "Reverse the staffing move using the rate dip alone as the measure of its effect.",
      "defense": "We have evidence of a staffing change, but the map is stale and the outcome has yet to be measured. I’d compare recirc and throughput over matched intervals before crediting the move or reversing it.",
      "brief": "The last interval points to walls 2, 20 and 12. A staffing move has been proposed.",
      "log": "Walls 2, 20 and 12 accounted for most of the recirculated volume. I’ll check the relevant staffing records for that interval before drawing any conclusions about the training group."
    }
  },
  {
    "day": 15,
    "reference": "S06",
    "title": "Active-wall denominator",
    "stage": "Tray count and recirculation",
    "goal": "Separate local constraints from area averages and distinguish dispatch from receipt.",
    "clips": {
      "01": {
        "id": "M4-D15-A01",
        "voice": "V05",
        "text": "We just closed a wall. Are we still in buffer at a little over one forty per wall?"
      },
      "02": {
        "id": "M4-D15-A02",
        "voice": "V04",
        "text": "We’re in buffer under today’s plan. I’ll check again next period."
      },
      "03": {
        "id": "M4-D15-A03",
        "voice": "V02",
        "text": "The denominator still includes the closed wall."
      },
      "04": {
        "id": "M4-D15-A04",
        "voice": "V03",
        "text": "The display used eighteen walls instead of seventeen, understating the average."
      },
      "05": {
        "id": "M4-D15-A05",
        "voice": "V01",
        "text": "Can you publish that average?"
      },
      "06": {
        "id": "M4-D15-A06",
        "voice": "V02",
        "text": "I’ll recalculate using the active wall count first."
      },
      "07": {
        "id": "M4-D15-A07",
        "voice": "V01",
        "text": "A second wall is reopening."
      },
      "08": {
        "id": "M4-D15-A08",
        "voice": "V06",
        "text": "Timestamp both counts and publish the one valid for the reporting window."
      },
      "09": {
        "id": "M4-D15-A09",
        "voice": "V03",
        "text": "in buffer"
      }
    },
    "intent": "Check whether the active walls still meet today’s buffer plan.",
    "misread": "Treat every wall shown on-screen as active.",
    "quickPrompt": "Give the next shift a brief update it can act on.",
    "quickSeconds": 9,
    "definition": "within the planned operating cushion",
    "vocabMode": "dictation",
    "radio": "Still in range after closure.",
    "report": "The current count remains within this shift’s buffer following the closure.",
    "supportModel": "The denominator still includes the closed wall. Has this happened again since the first report?",
    "bridge": "The display divides by 18, but only 17 walls are active. Explain the direction of the error without inventing a tray total.",
    "clarification": "Who has the most recent information?",
    "leadership": "I’ll recalculate using the active wall count first. The display used eighteen walls instead of seventeen, understating the average.",
    "pressureSeconds": 40,
    "challenge": {
      "aside": "I’m less worried about a tray either way than about whether we’re still dividing by a wall that’s already come off the board.",
      "reading": "The reliability of the average depends on the population used.",
      "alternative": "A one-tray margin is enough to approve the figure in the display.",
      "other": "The caller wants the closed wall’s trays excluded regardless of when it closed.",
      "cue": "“Less worried about” ranks two concerns. The wall count takes precedence over rounding.",
      "cloze": "With the corrected average still inside the planned range, we are ___ for this interval.",
      "near": "at capacity",
      "far": "on standby",
      "probe": "Which walls were active at the cutoff used for this average?",
      "detour": "How many walls are scheduled to run by the end of the next shift?",
      "objection": "The display is only one wall out. Why would that change your assessment of the buffer?",
      "reply": "Publish the displayed average now and revise only if the wall reopens.",
      "plan": "Recompute the whole earlier interval using the wall count after the reopening.",
      "defense": "With a fixed total, dividing by eighteen instead of seventeen understates the active-wall average. That could change a borderline call. I’ll verify which walls were online at the cutoff and recalculate for that window.",
      "brief": "Today’s buffer includes the displayed figure, provided the wall count is current.",
      "log": "The displayed average is just above 140 trays per wall, within the planned buffer. I’ll verify that the count reflects the recent closure before publishing the result."
    }
  },
  {
    "day": 16,
    "reference": "S11",
    "title": "Cognex setup",
    "stage": "Tray count and recirculation",
    "goal": "Separate local constraints from area averages and distinguish dispatch from receipt.",
    "clips": {
      "01": {
        "id": "M4-D16-A01",
        "voice": "V06",
        "text": "Induct seventy-one is slowing down. How long has RME been setting up Cognex?"
      },
      "02": {
        "id": "M4-D16-A02",
        "voice": "V03",
        "text": "It’s been over an hour, and we’ve been short on trays."
      },
      "03": {
        "id": "M4-D16-A03",
        "voice": "V06",
        "text": "The scanner reads intermittently during setup."
      },
      "04": {
        "id": "M4-D16-A04",
        "voice": "V01",
        "text": "We lost over an hour of normal scanning while tray supply fluctuated."
      },
      "05": {
        "id": "M4-D16-A05",
        "voice": "V05",
        "text": "Is the scanner back online?"
      },
      "06": {
        "id": "M4-D16-A06",
        "voice": "V04",
        "text": "RME is checking it. I’ll confirm once normal reads resume."
      },
      "07": {
        "id": "M4-D16-A07",
        "voice": "V02",
        "text": "The first scan passed, but the next two failed."
      },
      "08": {
        "id": "M4-D16-A08",
        "voice": "V04",
        "text": "Report intermittent reads and keep the escalation open."
      },
      "09": {
        "id": "M4-D16-A09",
        "voice": "V05",
        "text": "set up"
      }
    },
    "intent": "Report how long the setup has affected Induct 71.",
    "misread": "Close the issue once a single scan succeeds.",
    "quickPrompt": "Name what you can do now and the limit of your commitment.",
    "quickSeconds": 9,
    "definition": "configure equipment for use",
    "vocabMode": "select",
    "radio": "Cognex setup passed the hour mark.",
    "report": "Scanner setup has taken longer than expected amid limited tray availability.",
    "supportModel": "The scanner reads intermittently during setup. Which other stations or records are affected?",
    "bridge": "Setup has lasted over an hour and tray supply has fluctuated. Report the impact and the evidence needed to confirm stability.",
    "clarification": "What do we still need to verify?",
    "leadership": "RME is checking it. I’ll confirm once normal reads resume. We lost over an hour of normal scanning while tray supply fluctuated.",
    "pressureSeconds": 40,
    "challenge": {
      "aside": "There’s talk of calling it a tray issue and moving on. I’d be a little wary of that given how long the tech’s been there, even allowing for the gaps in supply.",
      "reading": "Setup time and supply gaps could both be contributing.",
      "alternative": "Elapsed setup time establishes Cognex as the primary cause.",
      "other": "Tray shortages explain why the technician remained on site.",
      "cue": "“Even allowing for” grants that supply matters without accepting it as the full explanation.",
      "cloze": "How long did it take the tech to ___ the reader for the new configuration?",
      "near": "rule out",
      "far": "look over",
      "probe": "Were the failed reads observed during a period of steady tray supply?",
      "detour": "What was the tray count at shift start before setup began?",
      "objection": "Can we assign the entire hour of lost scanning to the setup if trays were intermittent too?",
      "reply": "The first successful read means we can close the setup issue and monitor trays.",
      "plan": "Record the successful scan as restoration and open two separate incidents for the next failures.",
      "defense": "I’d report an hour of disrupted scanning with two possible contributors. To isolate setup time, I’d compare failed reads with periods of steady tray supply and ask RME to confirm the sequence.",
      "brief": "Setup began over an hour ago. Tray deliveries have been uneven.",
      "log": "Cognex setup at Induct 71 has exceeded an hour. Tray supply has also fluctuated during that period, so both factors remain under review as we assess the slowdown."
    }
  },
  {
    "day": 17,
    "reference": "S12",
    "title": "Trays versus totes",
    "stage": "Tray count and recirculation",
    "goal": "Separate local constraints from area averages and distinguish dispatch from receipt.",
    "clips": {
      "01": {
        "id": "M4-D17-A01",
        "voice": "V02",
        "text": "We inherited fifty-two trays per wall. Are we waiting on trays or totes now?"
      },
      "02": {
        "id": "M4-D17-A02",
        "voice": "V06",
        "text": "We started low on trays. Right now we’re waiting for totes."
      },
      "03": {
        "id": "M4-D17-A03",
        "voice": "V05",
        "text": "The tote buffer indicator is frozen at zero."
      },
      "04": {
        "id": "M4-D17-A04",
        "voice": "V03",
        "text": "The starting count was fifty-two per wall. Tote supply now limits output."
      },
      "05": {
        "id": "M4-D17-A05",
        "voice": "V05",
        "text": "Which shortage should I report?"
      },
      "06": {
        "id": "M4-D17-A06",
        "voice": "V01",
        "text": "Include both in sequence so the current constraint is clear."
      },
      "07": {
        "id": "M4-D17-A07",
        "voice": "V04",
        "text": "Totes arrive but the tray count is stale."
      },
      "08": {
        "id": "M4-D17-A08",
        "voice": "V01",
        "text": "Verify the live count and update the current barrier."
      },
      "09": {
        "id": "M4-D17-A09",
        "voice": "V03",
        "text": "wait on"
      }
    },
    "intent": "Distinguish the inherited tray shortage from the current supply wait.",
    "misread": "Assume trays are still the current bottleneck.",
    "quickPrompt": "Acknowledge the request and name the confirmation you still need.",
    "quickSeconds": 9,
    "definition": "be unable to proceed until something arrives",
    "vocabMode": "select",
    "radio": "Started short on trays. Waiting for totes now.",
    "report": "The constraint has shifted from tray availability to tote supply.",
    "supportModel": "The tote buffer indicator is frozen at zero. Who can verify that this is resolved?",
    "bridge": "The shift started at 52 trays per wall and now waits on totes. Which statement belongs to which time?",
    "clarification": "Can you share the original report?",
    "leadership": "Include both in sequence so the current constraint is clear. The starting count was fifty-two per wall. Tote supply now limits output.",
    "pressureSeconds": 40,
    "challenge": {
      "aside": "I’ve already got the fifty-two in my opening notes. It’s the word “still” in the latest update I’m hesitating over. Is it even the same thing holding us up?",
      "reading": "The lead is questioning whether the original constraint persists.",
      "alternative": "The opening tray figure needs a second count for the historical report.",
      "other": "The lead thinks a new shortage has been added to an unchanged original one.",
      "cue": "Questioning “still” challenges continuity. Two shortages can occur in sequence without overlapping.",
      "cloze": "We had to ___ a fresh supply of totes before Induct could resume.",
      "near": "sort out",
      "far": "check in",
      "probe": "Can someone physically verify tote availability against the frozen indicator?",
      "detour": "How far below plan was the original tray count per wall?",
      "objection": "Why complicate the report with two shortages when one number would fit on the slide?",
      "reply": "Use the opening tray shortage as the headline and assume it carried through the hour.",
      "plan": "Switch back to reporting a tray shortage on the basis of the last stored tray count.",
      "defense": "The opening count of fifty-two explains where we started. Totes now appear to be limiting output, although the display is frozen. I’d verify the physical buffer before changing the recovery plan.",
      "brief": "The shift opened short of trays. The latest floor report says the team is waiting on totes.",
      "log": "The shift began at 52 trays per wall. The latest floor update identifies tote availability as the current constraint. I’ll verify the live supply before revising the recovery estimate."
    }
  },
  {
    "day": 18,
    "reference": "S20B",
    "title": "Tote tank arrivals",
    "stage": "Tray count and recirculation",
    "goal": "Separate local constraints from area averages and distinguish dispatch from receipt.",
    "clips": {
      "01": {
        "id": "M4-D18-A01",
        "voice": "V04",
        "text": "Three full tote tanks came down from A zero four. Can you check A zero three for dwells?"
      },
      "02": {
        "id": "M4-D18-A02",
        "voice": "V02",
        "text": "I’ll check A zero three and confirm what’s still waiting."
      },
      "03": {
        "id": "M4-D18-A03",
        "voice": "V06",
        "text": "The dispatch log shows departures without arrival scans."
      },
      "04": {
        "id": "M4-D18-A04",
        "voice": "V03",
        "text": "Three tanks left the source. Only two arrivals are confirmed."
      },
      "05": {
        "id": "M4-D18-A05",
        "voice": "V06",
        "text": "Can we count the third as available?"
      },
      "06": {
        "id": "M4-D18-A06",
        "voice": "V01",
        "text": "Count it as in transit until the receiving team confirms."
      },
      "07": {
        "id": "M4-D18-A07",
        "voice": "V02",
        "text": "The missing tank went to A zero one."
      },
      "08": {
        "id": "M4-D18-A08",
        "voice": "V05",
        "text": "Confirm its destination and reconcile the receiving log."
      },
      "09": {
        "id": "M4-D18-A09",
        "voice": "V04",
        "text": "send down"
      }
    },
    "intent": "Check A03 for dwells and report what is still waiting.",
    "misread": "Count all three dispatched tanks as received at A03.",
    "quickPrompt": "Use two clauses to make the sequence or condition explicit.",
    "quickSeconds": 9,
    "definition": "dispatch something to another area",
    "vocabMode": "select",
    "vocabOptions": [
      "send down",
      "sign out",
      "free up",
      "back up"
    ],
    "radio": "Checking A zero three for hold-ups.",
    "report": "I’ll trace the outstanding tanks and verify their receiving scans.",
    "supportModel": "The dispatch log shows departures without arrival scans. Can we check for the same issue at the next interval?",
    "bridge": "Three tanks left the source, two arrivals are confirmed. How many are unverified, and what would establish arrival?",
    "bridgeNote": "One arrival is unconfirmed. Check the destination log before reporting it as received.",
    "clarification": "What’s the latest confirmed update?",
    "leadership": "Count it as in transit until the receiving team confirms. Three tanks left the source. Only two arrivals are confirmed.",
    "pressureSeconds": 40,
    "challenge": {
      "aside": "If all three are accounted for at your end, I’ll leave A zero four alone. I’m asking about A zero three because the two handoffs have been getting lumped together.",
      "reading": "Reconcile receipt on the correct route before releasing the sending team.",
      "alternative": "All three have arrived and only their origin is in question.",
      "other": "An A04 departure can stand in for A03 receipt if both areas use the same log.",
      "cue": "“If” makes closure conditional. Grouping two handoffs risks crediting the wrong location.",
      "cloze": "Could A zero four ___ another tank to the receiving area downstairs?",
      "near": "sign off on",
      "far": "hold back",
      "probe": "Can you match each dispatched tank ID to a receiving location and time?",
      "detour": "Was the sending area fully staffed when the tanks left?",
      "objection": "Three departures are in the log. Why should the shift carry an unresolved tank at all?",
      "reply": "Count it as available at A03 as long as the A04 departure was scanned.",
      "plan": "Credit the third tank to A03 because it has now been received somewhere in the building.",
      "defense": "Dispatch establishes that three left. Only two receipts are matched, so one tank remains unverified for planning purposes. A destination scan or a direct receiving confirmation would settle it.",
      "brief": "A04 dispatched three tanks. The receiving team must confirm each one separately.",
      "log": "Three full tanks were dispatched from A04. I’ll check A03 for dwell time and reconcile the receiving records to establish which tanks are available for immediate use."
    }
  },
  {
    "day": 19,
    "reference": "S27",
    "title": "Zipper merge capacity",
    "stage": "Tray count and recirculation",
    "goal": "Separate local constraints from area averages and distinguish dispatch from receipt.",
    "clips": {
      "01": {
        "id": "M4-D19-A01",
        "voice": "V06",
        "text": "Twenty-one’s maxed out at the three-to-one zipper merge. Can Induct keep up?"
      },
      "02": {
        "id": "M4-D19-A02",
        "voice": "V05",
        "text": "They’re waiting for trays to clear before they can keep pace."
      },
      "03": {
        "id": "M4-D19-A03",
        "voice": "V03",
        "text": "Three feeds converge and the downstream lane stays full."
      },
      "04": {
        "id": "M4-D19-A04",
        "voice": "V01",
        "text": "Recirc was seven percent before the stop. The merge was already at capacity."
      },
      "05": {
        "id": "M4-D19-A05",
        "voice": "V05",
        "text": "Is this an individual rate issue?"
      },
      "06": {
        "id": "M4-D19-A06",
        "voice": "V03",
        "text": "The wait is visible at the merge. Check flow before attributing it to pace."
      },
      "07": {
        "id": "M4-D19-A07",
        "voice": "V04",
        "text": "The other two feeds slow down."
      },
      "08": {
        "id": "M4-D19-A08",
        "voice": "V02",
        "text": "Compare clearance times and report whether the queue shrinks."
      },
      "09": {
        "id": "M4-D19-A09",
        "voice": "V01",
        "text": "keep up"
      }
    },
    "intent": "Assess whether Induct can keep pace with the saturated merge.",
    "misread": "Increase Induct because the last recirc reading was only seven percent.",
    "quickPrompt": "Confirm the instruction and tell the caller how you will verify it.",
    "quickSeconds": 9,
    "definition": "maintain the required pace",
    "vocabMode": "recall",
    "radio": "Merge full. Induct waiting.",
    "report": "The shared merge is limiting how quickly inductors can release work.",
    "supportModel": "Three feeds converge and the downstream lane stays full. What should the next shift verify first?",
    "bridge": "Recirc was 7% before the stop and the merge was already at capacity. Explain why the prior rate cannot diagnose the current restriction.",
    "clarification": "Which record are you looking at?",
    "leadership": "The wait is visible at the merge. Check flow before attributing it to pace. Recirc was seven percent before the stop. The merge was already at capacity.",
    "pressureSeconds": 40,
    "challenge": {
      "aside": "People keep telling me the inductors are waiting around. If the only space they’re waiting for is downstream, asking them to go faster would be a bit rich.",
      "reading": "The speaker doubts an individual pace intervention would address the bottleneck.",
      "alternative": "The lead wants a temporary rate increase to test the merge.",
      "other": "Waiting time already establishes a staffing surplus at Induct.",
      "cue": "“A bit rich” expresses skepticism about the fairness of demanding speed when release space is constrained.",
      "cloze": "Can Induct ___ with incoming work at exactly the rate it arrives, without building a queue?",
      "near": "fall behind",
      "far": "break even",
      "probe": "Does the waiting time fall when the downstream lane clears?",
      "detour": "How many units did each inductor handle during the blocked interval?",
      "objection": "Recirc was only seven percent. How can you defend a flow explanation on that reading?",
      "reply": "Compare individual rates first and coach the lowest while the lane is full.",
      "plan": "Use the slowdown on the other feeds to conclude that the downstream queue has cleared.",
      "defense": "Seven percent was recorded before the stop. With three feeds competing for a full lane, I’d compare clearance times as downstream space opens up before drawing any conclusion about individual pace.",
      "brief": "Induct cannot release the next batch until downstream space opens.",
      "log": "Induct is waiting for space at the three-to-one merge on 21. I’ll compare release times with downstream clearance before assessing whether individual pace is contributing to the delay."
    }
  },
  {
    "day": 20,
    "reference": "S26",
    "title": "Catwalk visibility",
    "stage": "Tray count and recirculation",
    "goal": "Separate local constraints from area averages and distinguish dispatch from receipt.",
    "clips": {
      "01": {
        "id": "M4-D20-A01",
        "voice": "V05",
        "text": "With eighteen walls and four tray DJs, who’s calling out spikes from the catwalk?"
      },
      "02": {
        "id": "M4-D20-A02",
        "voice": "V02",
        "text": "I’ll call them out and coordinate the floaters."
      },
      "03": {
        "id": "M4-D20-A03",
        "voice": "V03",
        "text": "The catwalk display has stopped refreshing on the odd side."
      },
      "04": {
        "id": "M4-D20-A04",
        "voice": "V01",
        "text": "Four tray DJs cover eighteen walls. Visibility is limited on one side."
      },
      "05": {
        "id": "M4-D20-A05",
        "voice": "V04",
        "text": "Should we downstack here in AFE one?"
      },
      "06": {
        "id": "M4-D20-A06",
        "voice": "V06",
        "text": "Under today’s plan, radio upstairs immediately for that support."
      },
      "07": {
        "id": "M4-D20-A07",
        "voice": "V02",
        "text": "A floater is free and wall seven is climbing."
      },
      "08": {
        "id": "M4-D20-A08",
        "voice": "V04",
        "text": "Send the floater to the middle finger and request a live count."
      },
      "09": {
        "id": "M4-D20-A09",
        "voice": "V06",
        "text": "call out"
      }
    },
    "intent": "Name who will call out tray spikes and coordinate floaters.",
    "misread": "Assume the screen gives all four tray DJs full visibility.",
    "quickPrompt": "Give the next shift a brief update it can act on.",
    "quickSeconds": 9,
    "definition": "announce a change so others can act on it",
    "vocabMode": "select",
    "radio": "I’ve got spike calls and floaters.",
    "report": "I’ll coordinate mobile support and report recirc changes from the catwalk.",
    "supportModel": "The catwalk display has stopped refreshing on the odd side. What record can we use to verify this?",
    "bridge": "Eighteen walls, four tray DJs, limited visibility on one side. Assign an owner for the blind spot and say how you would confirm coverage.",
    "clarification": "Can you confirm the timing?",
    "leadership": "Under today’s plan, radio upstairs immediately for that support. Four tray DJs cover eighteen walls. Visibility is limited on one side.",
    "pressureSeconds": 40,
    "challenge": {
      "aside": "I’m happy for the four of them to sort out who goes where. What I’d rather not find out halfway through is that each of them thought somebody else was watching the odd side.",
      "reading": "Local allocation is flexible, but somebody must own the blind spot.",
      "alternative": "All four tray DJs should rotate together whenever an odd wall spikes.",
      "other": "The catwalk lead is taking over all four floor assignments.",
      "cue": "The speaker allows discretion about movement while insisting on explicit monitoring responsibility.",
      "cloze": "Who will ___ sudden spikes over the radio so the floaters can respond?",
      "near": "call off",
      "far": "call back",
      "probe": "Who can provide a live odd-side reading while the display is frozen?",
      "detour": "How many walls can each tray DJ cover on an average day?",
      "objection": "Four tray DJs for eighteen walls looks adequate on paper. Why ask for another set of eyes?",
      "reply": "Start downstacking in AFE one while upstairs confirms whether it can help.",
      "plan": "Use the last visible odd-side reading to place the floater for the rest of the hour.",
      "defense": "Four people may cover eighteen walls under normal conditions. A frozen display removes visibility on one side, so I’d assign a live observer and check that the tray DJs can act on the reports.",
      "brief": "You own the spike calls. The middle finger is the response point for wall seven. Upstairs coordinates downstacking in this exercise.",
      "log": "Four tray DJs are covering eighteen walls. I’ll coordinate spike reports from the catwalk, confirm who has visibility on the odd side and redirect available support as conditions change."
    }
  },
  {
    "day": 21,
    "reference": "GUÍA LATERAL",
    "title": "Loose guide rail",
    "stage": "Maintenance and evidence",
    "goal": "Pinpoint the observed symptom, separate evidence from diagnosis, and verify closure.",
    "clips": {
      "01": {
        "id": "M4-D21-A01",
        "voice": "V02",
        "text": "Can you tell the tech which rail came loose and where it’s mounted?"
      },
      "02": {
        "id": "M4-D21-A02",
        "voice": "V04",
        "text": "It’s the side guide rail beside the pick-to-light display."
      },
      "03": {
        "id": "M4-D21-A03",
        "voice": "V03",
        "text": "The rail with the yellow safety end cap is detached from its mounting bracket on the roller conveyor."
      },
      "04": {
        "id": "M4-D21-A04",
        "voice": "V01",
        "text": "One loose rail was reported. The cause and repair time are unknown."
      },
      "05": {
        "id": "M4-D21-A05",
        "voice": "V06",
        "text": "Is the yellow cap itself missing?"
      },
      "06": {
        "id": "M4-D21-A06",
        "voice": "V05",
        "text": "The cap identifies the rail. The bracket connection is the issue."
      },
      "07": {
        "id": "M4-D21-A07",
        "voice": "V04",
        "text": "The tech asks for the exact station."
      },
      "08": {
        "id": "M4-D21-A08",
        "voice": "V06",
        "text": "Verify the station label and add it to the ticket."
      },
      "09": {
        "id": "M4-D21-A09",
        "voice": "V05",
        "text": "come loose"
      }
    },
    "intent": "Identify the exact component and describe where it is mounted.",
    "misread": "Diagnose the root cause from the name of the component.",
    "quickPrompt": "Name what you can do now and the limit of your commitment.",
    "quickSeconds": 8,
    "definition": "become detached or unfastened",
    "vocabMode": "select",
    "radio": "Loose rail by the display.",
    "report": "The affected guide is identifiable by its yellow end cap beside the display.",
    "supportModel": "The rail with the yellow safety end cap is detached from its mounting bracket on the roller conveyor. What have we actually confirmed about the cause?",
    "bridge": "One guide rail is loose. Cause and repair time are unknown. Give a precise report and one question for RME.",
    "clarification": "What do we still need to verify?",
    "leadership": "The cap identifies the rail. The bracket connection is the issue. One loose rail was reported. The cause and repair time are unknown.",
    "pressureSeconds": 35,
    "challenge": {
      "aside": "The last note makes it sound as though we’re short a yellow cap. I only mentioned the color because there are two guides within arm’s reach of that display.",
      "reading": "The color distinguishes the affected guide from a neighboring one.",
      "alternative": "The cap should be logged as the failed component on the guide.",
      "other": "Both guides need to be listed as detached until the location is confirmed.",
      "cue": "“Only mentioned” narrows the function of the color detail to identification.",
      "cloze": "The guide has ___ from its bracket, although the yellow cap is still attached.",
      "near": "worn through",
      "far": "been removed",
      "probe": "Can you confirm where the rail has separated from the bracket and read back the station label?",
      "detour": "Can you confirm whether both rails use the same color cap?",
      "objection": "If we know which part is loose, why can’t we include a repair estimate in the same update?",
      "reply": "Yes, the missing cap is the easiest way to identify the guide that came loose.",
      "plan": "Use the display location as a station identifier and let the tech amend it on arrival.",
      "defense": "The detached guide is a precise observation, but it tells us little about the work required. I’d give RME the exact mount and station, then use their assessment to estimate when coverage can be restored.",
      "brief": "The affected part is beside the pick-to-light display. There are two similar guides.",
      "log": "The reported component is the side guide rail adjacent to the pick-to-light display. I’ll confirm its precise mounting location with the technician so the correct guide can be identified."
    }
  },
  {
    "day": 22,
    "reference": "S17",
    "title": "Button or bottom",
    "stage": "Maintenance and evidence",
    "goal": "Pinpoint the observed symptom, separate evidence from diagnosis, and verify closure.",
    "clips": {
      "01": {
        "id": "M4-D22-A01",
        "voice": "V06",
        "text": "Rebin fifty-three says broken bottom. Did they mean the button at six G zero three three?"
      },
      "02": {
        "id": "M4-D22-A02",
        "voice": "V01",
        "text": "Yes, it’s the button. I’ll correct the ticket wording."
      },
      "03": {
        "id": "M4-D22-A03",
        "voice": "V02",
        "text": "The button registers no input at the reported position."
      },
      "04": {
        "id": "M4-D22-A04",
        "voice": "V04",
        "text": "RME confirmed replacement an hour after dispatch was acknowledged."
      },
      "05": {
        "id": "M4-D22-A05",
        "voice": "V03",
        "text": "Does that cover fifty-five too?"
      },
      "06": {
        "id": "M4-D22-A06",
        "voice": "V05",
        "text": "The reply identifies fifty-three. I’ll request separate confirmation for fifty-five."
      },
      "07": {
        "id": "M4-D22-A07",
        "voice": "V02",
        "text": "Fifty-five reports a different symptom."
      },
      "08": {
        "id": "M4-D22-A08",
        "voice": "V01",
        "text": "Open a separate follow-up and describe the new symptom."
      },
      "09": {
        "id": "M4-D22-A09",
        "voice": "V03",
        "text": "replace"
      }
    },
    "intent": "Confirm the intended component and correct the ticket wording.",
    "misread": "Leave the wording as “bottom” because the location is correct.",
    "quickPrompt": "Acknowledge the request and name the confirmation you still need.",
    "quickSeconds": 8,
    "definition": "take out a part and install another in its place",
    "vocabMode": "select",
    "radio": "Button confirmed. Correcting the wording.",
    "report": "The ticket will be amended to identify the affected button accurately.",
    "supportModel": "The button registers no input at the reported position. Can we cross-check this against another source?",
    "bridge": "RME acknowledged dispatch at 7:47 and confirmed replacement at 8:47. Give the elapsed time and the event that proves replacement.",
    "clarification": "Can you share the original report?",
    "leadership": "The reply identifies fifty-three. I’ll request separate confirmation for fifty-five. RME confirmed replacement an hour after dispatch was acknowledged.",
    "pressureSeconds": 35,
    "challenge": {
      "aside": "I’m fairly sure I heard “button,” but with the line breaking up I wouldn’t want a tech turning up to inspect the underside of a perfectly good station.",
      "reading": "A small transcription error could send the technician to the wrong component.",
      "alternative": "The caller has verified an issue underneath the station as well as a button fault.",
      "other": "The unclear call makes the whole location unusable for dispatch.",
      "cue": "The imagined inspection of the underside illustrates the consequence of mishearing a single vowel.",
      "cloze": "RME intends to ___ the unresponsive button with a new one.",
      "near": "reset",
      "far": "reseat",
      "probe": "Which control failed to register input at the position named in the ticket?",
      "detour": "Was the lower panel checked on the neighboring wall during the same visit?",
      "objection": "Does an hour from acknowledgment to replacement prove that the repair itself took an hour?",
      "reply": "Assume fifty-five was included because it was on the same technician’s route.",
      "plan": "Add fifty-five to the original closure and describe the second symptom as a recurrence.",
      "defense": "The hour runs from dispatch acknowledgment to confirmed replacement. That includes any waiting and verification time. I’d need the start and finish of the actual work before using it as a repair duration.",
      "brief": "The operator has confirmed the word “button” at Rebin 53. You have no report for 55 yet.",
      "log": "The operator has confirmed that the affected component on Rebin 53 is a button. I’ll correct the ticket wording and retain the original position reference for the technician."
    }
  },
  {
    "day": 23,
    "reference": "S19",
    "title": "Recurring jam at 63",
    "stage": "Maintenance and evidence",
    "goal": "Pinpoint the observed symptom, separate evidence from diagnosis, and verify closure.",
    "clips": {
      "01": {
        "id": "M4-D23-A01",
        "voice": "V01",
        "text": "How long has the belt at sixty-three been jamming just before the photo-eye?"
      },
      "02": {
        "id": "M4-D23-A02",
        "voice": "V03",
        "text": "It’s been happening for two days, right before the sensor."
      },
      "03": {
        "id": "M4-D23-A03",
        "voice": "V05",
        "text": "The belt stops upstream of the photo-eye without a confirmed sensor fault."
      },
      "04": {
        "id": "M4-D23-A04",
        "voice": "V06",
        "text": "Three jams occurred today after two days of intermittent trouble."
      },
      "05": {
        "id": "M4-D23-A05",
        "voice": "V04",
        "text": "Should I list a faulty sensor as the cause?"
      },
      "06": {
        "id": "M4-D23-A06",
        "voice": "V05",
        "text": "List the sensor as a landmark until RME confirms the cause."
      },
      "07": {
        "id": "M4-D23-A07",
        "voice": "V03",
        "text": "A video shows the jam farther upstream."
      },
      "08": {
        "id": "M4-D23-A08",
        "voice": "V02",
        "text": "Update the location and preserve the earlier report as an observation."
      },
      "09": {
        "id": "M4-D23-A09",
        "voice": "V04",
        "text": "keep jamming"
      }
    },
    "intent": "Report the duration and the location relative to the photo-eye.",
    "misread": "Report a fault inside the sensor based on the stoppage.",
    "quickPrompt": "Use two clauses to make the sequence or condition explicit.",
    "quickSeconds": 8,
    "definition": "repeatedly stop because something becomes obstructed",
    "vocabMode": "select",
    "vocabOptions": [
      "fall short",
      "keep jamming",
      "follow up",
      "sign out"
    ],
    "radio": "Two days of jams before the sensor.",
    "report": "The obstruction has recurred upstream of the photo-eye for two days.",
    "supportModel": "The belt stops upstream of the photo-eye without a confirmed sensor fault. When was the last reliable reading?",
    "bridge": "Three jams today within two days of intermittent trouble. Distinguish today's count from the duration of the issue.",
    "clarification": "What’s the latest confirmed update?",
    "leadership": "List the sensor as a landmark until RME confirms the cause. Three jams occurred today after two days of intermittent trouble.",
    "pressureSeconds": 35,
    "challenge": {
      "aside": "I’m using the eye as a reference point, by the way. When I said “before,” I meant where the belt stops, not what failed first.",
      "reading": "The photo-eye locates the stop in space without establishing its cause.",
      "alternative": "The sensor fault preceded the stoppage in the recorded sequence.",
      "other": "The speaker has ruled out a sensor fault by locating the jam upstream.",
      "cue": "The repair to the wording is spatial. A landmark alone neither proves nor excludes a failure.",
      "cloze": "Why do packages ___ at that point, clearing briefly each time before the next stoppage?",
      "near": "stay jammed",
      "far": "start backing up downstream",
      "probe": "How far upstream of the photo-eye does the first obstruction appear?",
      "detour": "When was the photo-eye last replaced on this line?",
      "objection": "Can we list three jams over two days as a daily average if all three were seen today?",
      "reply": "Call it a suspected photo-eye failure because every operator used that landmark.",
      "plan": "Replace the initial account with the video location and omit the earlier observation.",
      "defense": "Three describes today’s observations. Two days describes how long the problem has recurred. I’d avoid a daily average until we have comparable event logs for both days.",
      "brief": "There have been intermittent stops in the same area for two days.",
      "log": "Intermittent jams have been reported for two days on the belt at 63. The photo-eye provides a reference for the location. RME will need to establish the underlying cause."
    }
  },
  {
    "day": 24,
    "reference": "S22",
    "title": "Two divert closures",
    "stage": "Maintenance and evidence",
    "goal": "Pinpoint the observed symptom, separate evidence from diagnosis, and verify closure.",
    "clips": {
      "01": {
        "id": "M4-D24-A01",
        "voice": "V06",
        "text": "Were we able to close both walls after the divert issue on fifty-seven and fifty-eight?"
      },
      "02": {
        "id": "M4-D24-A02",
        "voice": "V04",
        "text": "I have a roller repair update for fifty-seven. I’m checking both closures."
      },
      "03": {
        "id": "M4-D24-A03",
        "voice": "V01",
        "text": "The roller repair and the divert alarm have separate timestamps."
      },
      "04": {
        "id": "M4-D24-A04",
        "voice": "V03",
        "text": "One repair is confirmed. Neither wall closure has been verified yet."
      },
      "05": {
        "id": "M4-D24-A05",
        "voice": "V02",
        "text": "Can I close the divert ticket too?"
      },
      "06": {
        "id": "M4-D24-A06",
        "voice": "V05",
        "text": "Ask RME whether the repair addressed that specific alarm."
      },
      "07": {
        "id": "M4-D24-A07",
        "voice": "V01",
        "text": "Fifty-eight closes successfully."
      },
      "08": {
        "id": "M4-D24-A08",
        "voice": "V02",
        "text": "Record fifty-eight as closed and keep fifty-seven pending."
      },
      "09": {
        "id": "M4-D24-A09",
        "voice": "V06",
        "text": "follow up"
      }
    },
    "intent": "Verify the status of walls 57 and 58 individually.",
    "misread": "Close both wall issues based on one roller repair.",
    "quickPrompt": "Confirm the instruction and tell the caller how you will verify it.",
    "quickSeconds": 8,
    "definition": "check back for an update or action",
    "vocabMode": "recall",
    "radio": "Roller fixed. Closures pending verification.",
    "report": "The roller repair is documented separately from the wall closure requests.",
    "supportModel": "The roller repair and the divert alarm have separate timestamps. Has this happened again since the first report?",
    "bridge": "One repair confirmed, two wall closures unverified. What is safe to report, and who should confirm the remaining statuses?",
    "clarification": "Which record are you looking at?",
    "leadership": "Ask RME whether the repair addressed that specific alarm. One repair is confirmed. Neither wall closure has been verified yet.",
    "pressureSeconds": 35,
    "challenge": {
      "aside": "Fifty-seven’s got a note about a roller, which is encouraging. I’d hate to tell Flow we’re in the clear on both only to find that was a separate callout.",
      "reading": "A repair entry may concern a different event from either requested closure.",
      "alternative": "The roller update is enough to clear 57 while 58 awaits confirmation.",
      "other": "Both closures depend entirely on completion of the roller repair.",
      "cue": "“Separate callout” raises an issue of event identity. A matching wall number is insufficient.",
      "cloze": "Please ___ on each closure request and get its own confirmation.",
      "near": "hold off",
      "far": "weigh in",
      "probe": "Which alarm ID, if any, is linked to the roller work order?",
      "detour": "How long did the roller replacement take once work started?",
      "objection": "If RME confirmed a repair on fifty-seven, what specifically keeps you from clearing that wall?",
      "reply": "Close the divert ticket on fifty-seven and leave fifty-eight open pending confirmation.",
      "plan": "Close both walls by combining the roller note for fifty-seven with the closure for fifty-eight.",
      "defense": "A roller repair and a divert alarm can share a wall without sharing a cause. I’d ask RME to link the work order to that alarm and confirm the wall status independently.",
      "brief": "The only repair update in your inbox concerns a roller on 57.",
      "log": "A roller repair has been reported on wall 57. I’ll check the status of the two wall closures independently and verify whether the reported work addressed the divert alarm."
    }
  },
  {
    "day": 25,
    "reference": "INDUCT 20",
    "title": "Obstruction before scanning",
    "stage": "Maintenance and evidence",
    "goal": "Pinpoint the observed symptom, separate evidence from diagnosis, and verify closure.",
    "clips": {
      "01": {
        "id": "M4-D25-A01",
        "voice": "V05",
        "text": "Trays are getting stuck before the scan zone. Is that the metal tab mentioned in the ticket?"
      },
      "02": {
        "id": "M4-D25-A02",
        "voice": "V02",
        "text": "The ticket mentions a metal part. I’ll verify the component name."
      },
      "03": {
        "id": "M4-D25-A03",
        "voice": "V01",
        "text": "The tray catches near the guide before reaching the scanner."
      },
      "04": {
        "id": "M4-D25-A04",
        "voice": "V04",
        "text": "Five trays stopped before scanning. The scan zone itself was clear."
      },
      "05": {
        "id": "M4-D25-A05",
        "voice": "V01",
        "text": "Should we call this a scanner failure?"
      },
      "06": {
        "id": "M4-D25-A06",
        "voice": "V06",
        "text": "Describe the obstruction and ask the tech to identify the part."
      },
      "07": {
        "id": "M4-D25-A07",
        "voice": "V04",
        "text": "RME calls it a tray guard."
      },
      "08": {
        "id": "M4-D25-A08",
        "voice": "V03",
        "text": "Use the confirmed term and retain the original description for reference."
      },
      "09": {
        "id": "M4-D25-A09",
        "voice": "V02",
        "text": "get stuck"
      }
    },
    "intent": "Report where trays stop and verify the part name.",
    "misread": "State that the scan zone itself is blocked.",
    "quickPrompt": "Give the next shift a brief update it can act on.",
    "quickSeconds": 8,
    "definition": "become unable to move through a path",
    "vocabMode": "select",
    "radio": "Checking the part name near the scanner.",
    "report": "We’re verifying the component involved in the obstruction upstream of scanning.",
    "supportModel": "The tray catches near the guide before reaching the scanner. Which other stations or records are affected?",
    "bridge": "Five trays stopped before scanning, with no obstruction in the scan zone. Locate the symptom and suggest a verification.",
    "clarification": "Can you confirm the timing?",
    "leadership": "Describe the obstruction and ask the tech to identify the part. Five trays stopped before scanning. The scan zone itself was clear.",
    "pressureSeconds": 35,
    "challenge": {
      "aside": "Somebody on the floor called it a tab. I’d be inclined to keep that in quotation marks until the tech tells us what they actually call the thing.",
      "reading": "The floor description can be retained with its status made explicit.",
      "alternative": "The term in the ticket should be treated as the technician’s identification.",
      "other": "The component should be omitted until the exact technical term is available.",
      "cue": "“In quotation marks” distances the speaker from the label while preserving a useful observation.",
      "cloze": "The trays ___ against the guide and never reach the scan zone.",
      "near": "feed through",
      "far": "clear the gap",
      "probe": "Where does the first tray catch relative to the scanner entrance?",
      "detour": "What was the read success rate after the last batch passed the scanner?",
      "objection": "How can you justify an obstruction report if nobody agrees on the part name yet?",
      "reply": "Call it a possible read error and ask RME to check the scanner first.",
      "plan": "Change all prior observations to “tray guard” as if that name had been confirmed from the outset.",
      "defense": "We can locate all five stops upstream of a clear scan zone. That makes an obstruction report defensible even while the component name is provisional. I’d quote the floor term and ask RME to identify the part.",
      "brief": "The ticket mentions a metal part. Its technical name still needs verification.",
      "log": "Trays are stopping before the scan zone. The ticket refers to a metal component, and I’ve requested confirmation of its technical name before updating the description."
    }
  },
  {
    "day": 26,
    "reference": "WALL 4",
    "title": "Motor alert after break",
    "stage": "Maintenance and evidence",
    "goal": "Pinpoint the observed symptom, separate evidence from diagnosis, and verify closure.",
    "clips": {
      "01": {
        "id": "M4-D26-A01",
        "voice": "V04",
        "text": "The package takeaway tripped again. Did the motor fault come back after lunch?"
      },
      "02": {
        "id": "M4-D26-A02",
        "voice": "V01",
        "text": "Yes, the same alert returned after the break."
      },
      "03": {
        "id": "M4-D26-A03",
        "voice": "V06",
        "text": "The takeaway reports a recurring motor fault after a brief restart."
      },
      "04": {
        "id": "M4-D26-A04",
        "voice": "V03",
        "text": "Two stops interrupted Pack. RME reported debris and loose hardware."
      },
      "05": {
        "id": "M4-D26-A05",
        "voice": "V05",
        "text": "Was the motor replaced?"
      },
      "06": {
        "id": "M4-D26-A06",
        "voice": "V03",
        "text": "The report mentions debris removal and hardware work only."
      },
      "07": {
        "id": "M4-D26-A07",
        "voice": "V05",
        "text": "The alarm returns during handoff."
      },
      "08": {
        "id": "M4-D26-A08",
        "voice": "V02",
        "text": "Give the next lead both timestamps and request another inspection."
      },
      "09": {
        "id": "M4-D26-A09",
        "voice": "V06",
        "text": "trip"
      }
    },
    "intent": "Confirm whether the same alert returned after the break.",
    "misread": "Report the first repair as a permanent resolution.",
    "quickPrompt": "Name what you can do now and the limit of your commitment.",
    "quickSeconds": 8,
    "definition": "stop when a protection mechanism is activated",
    "vocabMode": "dictation",
    "radio": "Same fault after break.",
    "report": "The takeaway alarm recurred following a temporary recovery.",
    "supportModel": "The takeaway reports a recurring motor fault after a brief restart. Who can verify that this is resolved?",
    "bridge": "Two Pack stops are confirmed. RME reported debris and loose hardware. State what recurred and what the evidence has yet to establish.",
    "clarification": "Who has the most recent information?",
    "leadership": "The report mentions debris removal and hardware work only. Two stops interrupted Pack. RME reported debris and loose hardware.",
    "pressureSeconds": 35,
    "challenge": {
      "aside": "The restart bought us a little time. I’m trying to work out whether the second call came in after lunch or whether we’re looking at a late entry for the first one.",
      "reading": "The second report needs to be distinguished from a delayed entry for the first event.",
      "alternative": "The second call establishes a new motor failure after the restart.",
      "other": "The restart established that the first report was entered late.",
      "cue": "The distinction between event time and entry time determines whether recurrence is supported.",
      "cloze": "Did the takeaway ___ again after the restart, or was the original alarm logged twice?",
      "near": "time out",
      "far": "shut down for a planned stop",
      "probe": "Do the alarm occurrence times show two events separated by a restart?",
      "detour": "Did the same technician acknowledge both entries in the log?",
      "objection": "Can we list the debris as the cause of both stoppages on the strength of the maintenance note?",
      "reply": "The restart after the hardware work implies a replacement was made during lunch.",
      "plan": "Count the returning alarm as a continuation and pass on the most recent timestamp only.",
      "defense": "The technician found debris and loose hardware, both worth recording. To attribute both stops to either finding, we’d need the event history around the restart and RME’s diagnosis.",
      "brief": "The same alarm was seen after lunch. The maintenance note lists debris removal and hardware work.",
      "log": "The same takeaway motor alert was observed again after lunch. I’ll compare the event timestamps with the restart record to distinguish a recurrence from a delayed entry."
    }
  },
  {
    "day": 27,
    "reference": "DIVERT 10",
    "title": "Roller replacement backlog",
    "stage": "Maintenance and evidence",
    "goal": "Pinpoint the observed symptom, separate evidence from diagnosis, and verify closure.",
    "clips": {
      "01": {
        "id": "M4-D27-A01",
        "voice": "V04",
        "text": "RME changed three rollers at divert ten. Are any replacements still outstanding?"
      },
      "02": {
        "id": "M4-D27-A02",
        "voice": "V06",
        "text": "Yes, more work is pending because spare stock is limited."
      },
      "03": {
        "id": "M4-D27-A03",
        "voice": "V03",
        "text": "Worn bearings were reported at the discharge end of the gravity section."
      },
      "04": {
        "id": "M4-D27-A04",
        "voice": "V05",
        "text": "Three rollers were replaced. Limited spares delayed the remaining work."
      },
      "05": {
        "id": "M4-D27-A05",
        "voice": "V02",
        "text": "Is it running or still awaiting parts?"
      },
      "06": {
        "id": "M4-D27-A06",
        "voice": "V01",
        "text": "It can be operational with follow-up work pending. Verify the current status."
      },
      "07": {
        "id": "M4-D27-A07",
        "voice": "V05",
        "text": "The parts arrive without a work date."
      },
      "08": {
        "id": "M4-D27-A08",
        "voice": "V02",
        "text": "Request a maintenance window and keep the parts update separate."
      },
      "09": {
        "id": "M4-D27-A09",
        "voice": "V06",
        "text": "outstanding"
      }
    },
    "intent": "Establish which replacements remain pending given the spare-stock limit.",
    "misread": "Mark all work complete because three rollers were replaced.",
    "quickPrompt": "Acknowledge the request and name the confirmation you still need.",
    "quickSeconds": 8,
    "definition": "still awaiting completion",
    "vocabMode": "select",
    "radio": "More rollers pending parts.",
    "report": "The remaining replacements depend on spare-part availability.",
    "supportModel": "Worn bearings were reported at the discharge end of the gravity section. Can we check for the same issue at the next interval?",
    "bridge": "Three rollers replaced and stock is limited. Summarize what is done and how to confirm remaining work.",
    "clarification": "What do we still need to verify?",
    "leadership": "It can be operational with follow-up work pending. Verify the current status. Three rollers were replaced. Limited spares delayed the remaining work.",
    "pressureSeconds": 35,
    "challenge": {
      "aside": "I heard “running” on the radio, which is welcome news. What I didn’t catch was whether that covered the work they’d put off for lack of spares.",
      "reading": "The speaker is separating present operation from maintenance still owed.",
      "alternative": "A running line confirms that every deferred replacement has been completed.",
      "other": "The shortage means the report that the line is running must be wrong.",
      "cue": "“Whether that covered” questions the scope of the update rather than its accuracy.",
      "cloze": "Which of the deferred replacements are still ___ now that the line is running?",
      "near": "overdue",
      "far": "under way",
      "probe": "Which work-order items remain open, and do they include the reported bearings?",
      "detour": "Was divert ten moving at the time of the last radio check?",
      "objection": "Why show maintenance as pending on a report that also lists the line as operational?",
      "reply": "If the line is running, update the maintenance backlog to reflect completion.",
      "plan": "Schedule the next handoff as the repair window now that the parts are on site.",
      "defense": "Running describes the current service state. Three replacements are recorded, while the remaining work depends on parts. I’d request a maintenance window and report those two statuses separately.",
      "brief": "RME has deferred some replacements because spare stock is limited.",
      "log": "RME replaced three rollers at divert 10. Limited spare stock has delayed the remaining work. I’ll confirm the outstanding items and request a date for the next maintenance window."
    }
  },
  {
    "day": 28,
    "reference": "LONG RANGE",
    "title": "Sorter failure evidence",
    "stage": "Maintenance and evidence",
    "goal": "Pinpoint the observed symptom, separate evidence from diagnosis, and verify closure.",
    "clips": {
      "01": {
        "id": "M4-D28-A01",
        "voice": "V02",
        "text": "The long-range sorter went down. What did the technician find on slat three forty-nine?"
      },
      "02": {
        "id": "M4-D28-A02",
        "voice": "V04",
        "text": "RME reported a broken shoe pin and a fractured shoe cap."
      },
      "03": {
        "id": "M4-D28-A03",
        "voice": "V05",
        "text": "A displaced bearing was found near the damaged shoe assembly."
      },
      "04": {
        "id": "M4-D28-A04",
        "voice": "V06",
        "text": "RME reported one full test revolution and no damage at divert seventeen."
      },
      "05": {
        "id": "M4-D28-A05",
        "voice": "V01",
        "text": "Did they check every divert?"
      },
      "06": {
        "id": "M4-D28-A06",
        "voice": "V03",
        "text": "The report specifically mentions seventeen. I can’t confirm the rest."
      },
      "07": {
        "id": "M4-D28-A07",
        "voice": "V04",
        "text": "Flow asks for a restart timestamp."
      },
      "08": {
        "id": "M4-D28-A08",
        "voice": "V01",
        "text": "Use the release record rather than the time the test began."
      },
      "09": {
        "id": "M4-D28-A09",
        "voice": "V03",
        "text": "go down"
      }
    },
    "intent": "Report what the technician found on slat 349.",
    "misread": "Generalize the finding to every divert.",
    "quickPrompt": "Use two clauses to make the sequence or condition explicit.",
    "quickSeconds": 8,
    "definition": "stop operating",
    "vocabMode": "select",
    "radio": "Broken pin and cap damage reported.",
    "report": "The technician identified damage to the shoe assembly on slat 349.",
    "supportModel": "A displaced bearing was found near the damaged shoe assembly. What should the next shift verify first?",
    "bridge": "One test revolution and no damage reported at divert 17. State the tested scope and any limits on the conclusion.",
    "clarification": "Can you share the original report?",
    "leadership": "The report specifically mentions seventeen. I can’t confirm the rest. RME reported one full test revolution and no damage at divert seventeen.",
    "pressureSeconds": 35,
    "challenge": {
      "aside": "I’ve got the test note in front of me. It names seventeen, and I’m being pressed to turn that into something about the sorter as a whole. How far does the note actually take us?",
      "reading": "The lead wants a defensible limit on what a local test supports.",
      "alternative": "One full revolution is accepted as clearance of every divert.",
      "other": "The test note supersedes the technician’s findings on the damaged slat.",
      "cue": "“Being pressed” reveals external pressure to generalize. The question asks how far the evidence extends.",
      "cloze": "Did the entire sorter ___ unexpectedly, or was just one divert unavailable?",
      "near": "run down",
      "far": "slow down",
      "probe": "Which components and diverts are explicitly covered by the inspection record?",
      "detour": "How long did one test revolution take at the reported speed?",
      "objection": "Why isn’t a successful revolution enough to timestamp the return to production?",
      "reply": "One revolution would have passed every divert, so I’d report them all as inspected.",
      "plan": "Use the start of the test as the restart time and qualify it as approximate.",
      "defense": "One revolution documents a test within a limited scope. Production release is a separate decision. I’d use the release record for the restart time and identify divert seventeen as the inspected location.",
      "brief": "A broken shoe pin and a fractured cap were reported on slat 349. The test note only mentions divert 17.",
      "log": "RME reported a broken shoe pin and a fractured cap on slat 349. I’ll check the inspection record before extending the findings to the rest of the sorter."
    }
  },
  {
    "day": 29,
    "reference": "REBIN 20",
    "title": "Low-voltage scope",
    "stage": "Maintenance and evidence",
    "goal": "Pinpoint the observed symptom, separate evidence from diagnosis, and verify closure.",
    "clips": {
      "01": {
        "id": "M4-D29-A01",
        "voice": "V04",
        "text": "We’ve got a low-voltage report at Rebin twenty. Is the entire wall affected?"
      },
      "02": {
        "id": "M4-D29-A02",
        "voice": "V05",
        "text": "I’ve only confirmed the affected section. RME is checking the scope."
      },
      "03": {
        "id": "M4-D29-A03",
        "voice": "V02",
        "text": "The end cap appears damaged and the display response is intermittent."
      },
      "04": {
        "id": "M4-D29-A04",
        "voice": "V06",
        "text": "One section is affected. We haven’t ruled out a wider issue."
      },
      "05": {
        "id": "M4-D29-A05",
        "voice": "V03",
        "text": "Can we merge the two low-voltage reports?"
      },
      "06": {
        "id": "M4-D29-A06",
        "voice": "V01",
        "text": "Compare the times and locations before treating them as duplicates."
      },
      "07": {
        "id": "M4-D29-A07",
        "voice": "V06",
        "text": "The second report names another bay."
      },
      "08": {
        "id": "M4-D29-A08",
        "voice": "V03",
        "text": "Keep both locations visible and ask RME whether the faults are related."
      },
      "09": {
        "id": "M4-D29-A09",
        "voice": "V04",
        "text": "rule out"
      }
    },
    "intent": "Distinguish the confirmed section from unverified wider impact.",
    "misread": "Report the entire wall as affected by the low-voltage issue.",
    "quickPrompt": "Confirm the instruction and tell the caller how you will verify it.",
    "quickSeconds": 8,
    "definition": "exclude a possibility based on evidence",
    "vocabMode": "select",
    "vocabOptions": [
      "help out",
      "rule out",
      "commit to",
      "keep up"
    ],
    "radio": "One section confirmed so far.",
    "report": "The full extent of the low-voltage issue is being assessed.",
    "supportModel": "The end cap appears damaged and the display response is intermittent. What record can we use to verify this?",
    "bridge": "One section is confirmed affected. State the known scope and ask RME how to test the rest.",
    "clarification": "What’s the latest confirmed update?",
    "leadership": "Compare the times and locations before treating them as duplicates. One section is affected. We haven’t ruled out a wider issue.",
    "pressureSeconds": 35,
    "challenge": {
      "aside": "The two tickets read almost word for word alike. That would have me leaning toward a duplicate if I could get the bay numbers to agree.",
      "reading": "Similar wording suggests duplication, but the locations have yet to match.",
      "alternative": "The matching titles justify combining the tickets pending location checks.",
      "other": "The different bay labels already establish two independent causes.",
      "cue": "The conditional “if I could” signals that a deciding piece of evidence is missing.",
      "cloze": "Can we ___ an impact on the adjacent section on the basis of one local check?",
      "near": "narrow down",
      "far": "pin down",
      "probe": "Do both tickets identify the same bay, time and symptom?",
      "detour": "Were the ticket summaries entered by the same coordinator?",
      "objection": "Is it accurate to describe this as a wall-wide issue just because we can’t exclude wider impact?",
      "reply": "Merge the reports under the wall number and retain both bay labels in the notes.",
      "plan": "Assign independent root causes to the two bays because the locations differ.",
      "defense": "The confirmed impact is one section. A wider problem remains possible, so I’d give the affected bay, request an adjacent-section check and revise the scope when the results come back.",
      "brief": "A local issue is confirmed. RME is still checking the boundaries.",
      "log": "The low-voltage report at Rebin 20 currently applies to one confirmed section. RME is checking the scope, and I’ll compare the bay references before linking any additional reports."
    }
  },
  {
    "day": 30,
    "reference": "REBIN 4",
    "title": "Open root-cause investigation",
    "stage": "Maintenance and evidence",
    "goal": "Pinpoint the observed symptom, separate evidence from diagnosis, and verify closure.",
    "clips": {
      "01": {
        "id": "M4-D30-A01",
        "voice": "V05",
        "text": "Trays are struggling on the incline after leaving the fingers. Do we have a root cause yet?"
      },
      "02": {
        "id": "M4-D30-A02",
        "voice": "V02",
        "text": "The investigation is open. The last ticket entry cuts off."
      },
      "03": {
        "id": "M4-D30-A03",
        "voice": "V04",
        "text": "Trays repeatedly stall while climbing the incline."
      },
      "04": {
        "id": "M4-D30-A04",
        "voice": "V03",
        "text": "Four stalls were observed in this exercise. The original record ends mid-entry."
      },
      "05": {
        "id": "M4-D30-A05",
        "voice": "V01",
        "text": "What can we put in the handoff?"
      },
      "06": {
        "id": "M4-D30-A06",
        "voice": "V06",
        "text": "Include the symptom, location and open investigation without guessing the repair."
      },
      "07": {
        "id": "M4-D30-A07",
        "voice": "V02",
        "text": "The next shift reports normal flow."
      },
      "08": {
        "id": "M4-D30-A08",
        "voice": "V01",
        "text": "Record current flow separately and request the missing technical disposition."
      },
      "09": {
        "id": "M4-D30-A09",
        "voice": "V05",
        "text": "cut off"
      }
    },
    "intent": "Say whether the incomplete ticket establishes a cause.",
    "misread": "Infer the repair from the last partial entry.",
    "quickPrompt": "Give the next shift a brief update it can act on.",
    "quickSeconds": 8,
    "definition": "end abruptly before all information is given",
    "vocabMode": "recall",
    "radio": "Cause pending. Record incomplete.",
    "report": "The available ticket ends before the investigation reaches a conclusion.",
    "supportModel": "Trays repeatedly stall while climbing the incline. When did you first notice this?",
    "bridge": "Four simulated stalls and an incomplete original record. Give the verified count, then identify the missing evidence.",
    "clarification": "Which record are you looking at?",
    "leadership": "Include the symptom, location and open investigation without guessing the repair. Four stalls were observed in this exercise. The original record ends mid-entry.",
    "pressureSeconds": 35,
    "challenge": {
      "aside": "The last line of the ticket trails off after “adjusted.” If the trays are moving now, that’s useful. I’d still be careful about finishing that sentence for the tech.",
      "reading": "Current flow can be reported while the technical disposition remains unknown.",
      "alternative": "The partial word establishes what was adjusted even if the outcome is missing.",
      "other": "A return to normal flow confirms the adjustment addressed the root cause.",
      "cue": "“Finishing that sentence” cautions against filling a gap in another person’s evidence.",
      "cloze": "The last entry was ___ mid-sentence, so the object of the adjustment is missing.",
      "near": "signed off",
      "far": "ruled out",
      "probe": "Can RME supply the complete closing entry for the incline investigation?",
      "detour": "How long has flow looked normal since the last tray cleared?",
      "objection": "Why carry an open investigation if the next shift can see trays moving normally?",
      "reply": "State that an adjustment cleared the incline and leave the part name pending.",
      "plan": "Close the investigation on the next shift’s observation and record the repair as unspecified.",
      "defense": "Normal flow would let us report recovery at that moment. It would still leave the cause of the four stalls undocumented. I’d ask RME for the missing ticket ending and hand off the outstanding investigation.",
      "brief": "The last entry in the available ticket ends in the middle of a sentence.",
      "log": "Trays have stalled on the incline following the fingers. The available maintenance entry ends before the adjustment is described, so I’ve requested the complete technical record."
    }
  },
  {
    "day": 31,
    "reference": "S07",
    "title": "Private coverage follow-up",
    "stage": "Quality and coaching",
    "goal": "Reconstruct the sequence before assigning ownership or responsibility.",
    "clips": {
      "01": {
        "id": "M4-D31-A01",
        "voice": "V01",
        "text": "Can you follow up privately about the coverage gap on twenty-two?"
      },
      "02": {
        "id": "M4-D31-A02",
        "voice": "V04",
        "text": "I’ll ask what happened and check how relief was requested."
      },
      "03": {
        "id": "M4-D31-A03",
        "voice": "V06",
        "text": "The coverage request never reached the desk queue."
      },
      "04": {
        "id": "M4-D31-A04",
        "voice": "V03",
        "text": "One station was unattended for six minutes. We’re reviewing the notification gap."
      },
      "05": {
        "id": "M4-D31-A05",
        "voice": "V05",
        "text": "Did anyone acknowledge the request?"
      },
      "06": {
        "id": "M4-D31-A06",
        "voice": "V06",
        "text": "I haven’t found an acknowledgment. Let’s hear the associate’s account."
      },
      "07": {
        "id": "M4-D31-A07",
        "voice": "V05",
        "text": "The associate says the radio was busy."
      },
      "08": {
        "id": "M4-D31-A08",
        "voice": "V02",
        "text": "Agree on a backup contact and verify the next request reaches someone."
      },
      "09": {
        "id": "M4-D31-A09",
        "voice": "V04",
        "text": "follow up with"
      }
    },
    "intent": "Clarify the coverage gap in a private conversation.",
    "misread": "Discuss the associate’s actions on the group channel.",
    "quickPrompt": "Name what you can do now and the limit of your commitment.",
    "quickSeconds": 7,
    "definition": "contact someone again to check a pending matter",
    "vocabMode": "dictation",
    "radio": "Checking how relief was requested.",
    "report": "I’ll discuss the coverage request privately and establish the sequence of events.",
    "supportModel": "The coverage request never reached the desk queue. Can we cross-check this against another source?",
    "bridge": "A station was unattended for six minutes and a notification is missing. Report the gap and verify how relief was requested.",
    "clarification": "Who has the most recent information?",
    "leadership": "I haven’t found an acknowledgment. Let’s hear the associate’s account. One station was unattended for six minutes. We’re reviewing the notification gap.",
    "pressureSeconds": 30,
    "challenge": {
      "aside": "I’ve already heard three versions of what happened. If you could give them a chance to talk me through theirs before this gets described as someone walking away, I’d appreciate it.",
      "reading": "The lead wants an account of the relief attempt before deciding how to characterize the gap.",
      "alternative": "The lead wants the associate to confirm the version most colleagues agree on.",
      "other": "The lead has accepted that the station was abandoned but wants a private explanation.",
      "cue": "“Before this gets described” challenges the framing of an event whose occurrence is undisputed.",
      "cloze": "Could you ___ the associate privately tomorrow to see whether their request was acknowledged?",
      "near": "fill in for",
      "far": "stand in for",
      "probe": "Which channel did the associate use, and what response did they receive?",
      "detour": "Who else has left that station unattended on earlier shifts?",
      "objection": "Does an empty desk queue justify saying nobody requested relief during those six minutes?",
      "reply": "The queue is empty, so I’d record that the associate made no request.",
      "plan": "Record the busy channel as proof that the request reached the desk and arrange a backup.",
      "defense": "An empty queue shows we found no entry. We still need to know whether a call was attempted, heard or acknowledged. I’d ask privately how the request was made and agree on a backup channel.",
      "brief": "The coverage gap is confirmed. The person involved has yet to give their account.",
      "log": "I’ll follow up privately regarding the gap on 22. The discussion will establish how relief was requested and whether the notification reached anyone in a position to respond."
    }
  },
  {
    "day": 32,
    "reference": "S14",
    "title": "Confidential relief",
    "stage": "Quality and coaching",
    "goal": "Reconstruct the sequence before assigning ownership or responsibility.",
    "clips": {
      "01": {
        "id": "M4-D32-A01",
        "voice": "V05",
        "text": "Fifty-one needs relief. Can you arrange coverage without sharing personal details?"
      },
      "02": {
        "id": "M4-D32-A02",
        "voice": "V06",
        "text": "I’ll send relief and keep the update focused on staffing."
      },
      "03": {
        "id": "M4-D32-A03",
        "voice": "V02",
        "text": "The relief roster lists an unavailable associate."
      },
      "04": {
        "id": "M4-D32-A04",
        "voice": "V04",
        "text": "We filled the gap in eight minutes with a trained replacement."
      },
      "05": {
        "id": "M4-D32-A05",
        "voice": "V01",
        "text": "Why did the first person leave?"
      },
      "06": {
        "id": "M4-D32-A06",
        "voice": "V03",
        "text": "The operational update is that the station is covered."
      },
      "07": {
        "id": "M4-D32-A07",
        "voice": "V01",
        "text": "A manager requests details in the group chat."
      },
      "08": {
        "id": "M4-D32-A08",
        "voice": "V02",
        "text": "Offer a private follow-up through the appropriate channel."
      },
      "09": {
        "id": "M4-D32-A09",
        "voice": "V03",
        "text": "arrange"
      }
    },
    "intent": "Arrange qualified coverage without broadcasting personal details.",
    "misread": "Ask the group to investigate the reason for relief before sending someone.",
    "quickPrompt": "Acknowledge the request and name the confirmation you still need.",
    "quickSeconds": 7,
    "definition": "organize or coordinate something",
    "vocabMode": "select",
    "radio": "Relief headed to fifty-one.",
    "report": "A trained replacement is being arranged while personal details stay private.",
    "supportModel": "The relief roster lists an unavailable associate. When was the last reliable reading?",
    "bridge": "It took eight minutes to arrange trained relief. Report coverage and timing without personal details.",
    "clarification": "What do we still need to verify?",
    "leadership": "The operational update is that the station is covered. We filled the gap in eight minutes with a trained replacement.",
    "pressureSeconds": 30,
    "challenge": {
      "aside": "The group’s getting curious about the gap. They’ll need to know when fifty-one is covered. I can take anything beyond that offline.",
      "reading": "The public update should be limited to the staffing outcome.",
      "alternative": "The lead wants a brief public explanation before a private follow-up.",
      "other": "Even the coverage status should be withheld until the private discussion.",
      "cue": "“Anything beyond that” draws a boundary around what the group needs to know.",
      "cloze": "Please ___ for a qualified replacement to report to fifty-one before the next rotation.",
      "near": "check",
      "far": "make up",
      "probe": "Who accepted the relief assignment, and when did coverage start?",
      "detour": "Who was originally listed on the roster when it was published?",
      "objection": "What can you tell the team about those eight minutes without inviting speculation about the person?",
      "reply": "I’ll share the reason separately with the whole team once the gap has been covered.",
      "plan": "Post a brief account of the personal circumstances since a manager has now requested it.",
      "defense": "The team needs to know when trained relief took over and where to direct work. I’d report the eight-minute gap and the current coverage, then offer to discuss any individual circumstances privately.",
      "brief": "You can arrange a qualified replacement. The group channel is for coverage updates.",
      "log": "I’m arranging qualified relief for station 51. I’ll notify the group when the replacement takes over and handle any individual circumstances through the appropriate private channel."
    }
  },
  {
    "day": 33,
    "reference": "S24",
    "title": "Coaching deadlines",
    "stage": "Quality and coaching",
    "goal": "Reconstruct the sequence before assigning ownership or responsibility.",
    "clips": {
      "01": {
        "id": "M4-D33-A01",
        "voice": "V05",
        "text": "Three Induct, one Rebin and three Pack coachings are open. Which expire first?"
      },
      "02": {
        "id": "M4-D33-A02",
        "voice": "V03",
        "text": "That’s seven total. I’ll sort them by expiration time."
      },
      "03": {
        "id": "M4-D33-A03",
        "voice": "V04",
        "text": "The queue is sorted by creation date instead of deadline."
      },
      "04": {
        "id": "M4-D33-A04",
        "voice": "V06",
        "text": "Seven remain open, including two due within the hour."
      },
      "05": {
        "id": "M4-D33-A05",
        "voice": "V04",
        "text": "Should I cancel the older ones?"
      },
      "06": {
        "id": "M4-D33-A06",
        "voice": "V02",
        "text": "The instruction was to complete all seven, starting with the earliest deadlines."
      },
      "07": {
        "id": "M4-D33-A07",
        "voice": "V03",
        "text": "One associate changes departments."
      },
      "08": {
        "id": "M4-D33-A08",
        "voice": "V01",
        "text": "Locate the associate and coordinate ownership before the deadline."
      },
      "09": {
        "id": "M4-D33-A09",
        "voice": "V05",
        "text": "expire"
      }
    },
    "intent": "Count the open items and prioritize by expiration.",
    "misread": "Work through the list in the order it was created.",
    "quickPrompt": "Use two clauses to make the sequence or condition explicit.",
    "quickSeconds": 7,
    "definition": "reach the end of a time limit",
    "vocabMode": "select",
    "radio": "Seven open. Earliest deadline first.",
    "report": "The coaching queue will be prioritized by time remaining.",
    "supportModel": "The queue is sorted by creation date instead of deadline. Has this happened again since the first report?",
    "bridge": "Three Induct, one Rebin and three Pack items. Two expire this hour. Report the total and the immediate priority.",
    "clarification": "Can you share the original report?",
    "leadership": "The instruction was to complete all seven, starting with the earliest deadlines. Seven remain open, including two due within the hour.",
    "pressureSeconds": 30,
    "challenge": {
      "aside": "I’d start with the oldest myself if that list meant what it appears to mean. Just check which clock it’s actually sorted on before anyone starts calling people over.",
      "reading": "Age is a useful priority only if it tracks the deadlines in this queue.",
      "alternative": "The speaker has instructed the team to clear the oldest referrals first.",
      "other": "The order should be based on department size unless two deadlines coincide.",
      "cue": "The conditional “if” suspends the obvious reading of a sorted list.",
      "cloze": "Which two coaching items will ___ within the hour unless someone acts?",
      "near": "be renewed",
      "far": "be reassigned",
      "probe": "Can we sort by expiration and compare that order with creation time?",
      "detour": "Which department created the most items in the queue?",
      "objection": "Two are due this hour. Can the rest come out of our open total until tomorrow?",
      "reply": "Archive the older ones and keep the two nearest their deadline visible.",
      "plan": "Move the item to the new department’s queue and assume the deadline transfers with it.",
      "defense": "All seven remain outstanding, even though only two expire this hour. I’d assign those first and keep owners and deadlines visible for the other five so the queue stays accurate.",
      "brief": "All seven tasks must be completed. Two expire this hour.",
      "log": "Seven coaching items remain open across Induct, Rebin and Pack. I’ll confirm the expiration order and assign the two due this hour before allocating the remaining work."
    }
  },
  {
    "day": 34,
    "reference": "S42B",
    "title": "Coaching ownership",
    "stage": "Quality and coaching",
    "goal": "Reconstruct the sequence before assigning ownership or responsibility.",
    "clips": {
      "01": {
        "id": "M4-D34-A01",
        "voice": "V03",
        "text": "Can you grab the Pick coaching on sixty-six oh three? Actually, check fifty-six oh two now."
      },
      "02": {
        "id": "M4-D34-A02",
        "voice": "V06",
        "text": "I can take it, but I’ll need the link to see the assignment."
      },
      "03": {
        "id": "M4-D34-A03",
        "voice": "V01",
        "text": "The coaching link opens a blank assignment page."
      },
      "04": {
        "id": "M4-D34-A04",
        "voice": "V02",
        "text": "Two people volunteered. The link arrived, but completion is unconfirmed."
      },
      "05": {
        "id": "M4-D34-A05",
        "voice": "V01",
        "text": "I’ve got it too. Who’s owning this?"
      },
      "06": {
        "id": "M4-D34-A06",
        "voice": "V05",
        "text": "Let’s name one owner and have that person confirm completion."
      },
      "07": {
        "id": "M4-D34-A07",
        "voice": "V06",
        "text": "The original owner goes on break."
      },
      "08": {
        "id": "M4-D34-A08",
        "voice": "V04",
        "text": "Get an explicit handoff and leave the task open until confirmed."
      },
      "09": {
        "id": "M4-D34-A09",
        "voice": "V02",
        "text": "grab"
      }
    },
    "intent": "Confirm the revised assignment and get the correct link.",
    "misread": "Assume the first assignment is yours without opening the link.",
    "quickPrompt": "Confirm the instruction and tell the caller how you will verify it.",
    "quickSeconds": 7,
    "definition": "take responsibility for an available task",
    "vocabMode": "select",
    "vocabOptions": [
      "verify",
      "sign out",
      "grab",
      "reconcile"
    ],
    "radio": "Available. Please send the link.",
    "report": "I can own the coaching once access to the assignment is confirmed.",
    "supportModel": "The coaching link opens a blank assignment page. Which other stations or records are affected?",
    "bridge": "Two volunteers, one link, no verified completion. How would you prevent duplicated work?",
    "clarification": "What’s the latest confirmed update?",
    "leadership": "Let’s name one owner and have that person confirm completion. Two people volunteered. The link arrived, but completion is unconfirmed.",
    "pressureSeconds": 30,
    "challenge": {
      "aside": "I know I said sixty-six oh three a minute ago. Before you take that one off anyone’s hands, see what the link actually opens. We’ve had two people claim the same job already.",
      "reading": "The revised target and single ownership both need verification.",
      "alternative": "The earlier assignment takes priority until the second volunteer withdraws.",
      "other": "The link itself establishes ownership regardless of which assignment it opens.",
      "cue": "The correction changes the target. “Before you take that one” makes acceptance conditional on access.",
      "cloze": "I can ___ the coaching myself if the link gives me access and nobody else has claimed it.",
      "near": "pass on",
      "far": "hand back",
      "probe": "Which assignment ID does the link resolve to, and who currently owns it?",
      "detour": "How long has the second volunteer been available to help?",
      "objection": "If two people volunteered and the link was sent, why keep completion unconfirmed?",
      "reply": "Let’s both attempt it and have whoever finishes first update the queue.",
      "plan": "Treat the break as an automatic transfer to the second volunteer and assume coverage.",
      "defense": "Two volunteers and a delivered link establish interest and access attempts. The page is blank, so I’d verify the assignment ID, name one owner and request a completion record before closing it.",
      "brief": "You are available to take the coaching once the corrected link and owner are confirmed.",
      "log": "I’m available to take the revised Pick coaching assignment. I’ll verify that the link opens the intended record and agree on a single owner before confirming acceptance."
    }
  },
  {
    "day": 35,
    "reference": "S48",
    "title": "Coaching referral context",
    "stage": "Quality and coaching",
    "goal": "Reconstruct the sequence before assigning ownership or responsibility.",
    "clips": {
      "01": {
        "id": "M4-D35-A01",
        "voice": "V03",
        "text": "If I send you the SPOOM, can you speak with the associate before the next period?"
      },
      "02": {
        "id": "M4-D35-A02",
        "voice": "V01",
        "text": "Yes, send it over so I can review the context first."
      },
      "03": {
        "id": "M4-D35-A03",
        "voice": "V04",
        "text": "The attachment is missing the event timestamp."
      },
      "04": {
        "id": "M4-D35-A04",
        "voice": "V02",
        "text": "One referral came in without enough context for a specific conversation."
      },
      "05": {
        "id": "M4-D35-A05",
        "voice": "V06",
        "text": "Can we assume it was a repeat issue?"
      },
      "06": {
        "id": "M4-D35-A06",
        "voice": "V05",
        "text": "I’d verify the earlier record before calling it a repeat."
      },
      "07": {
        "id": "M4-D35-A07",
        "voice": "V04",
        "text": "The earlier event belongs to another station."
      },
      "08": {
        "id": "M4-D35-A08",
        "voice": "V05",
        "text": "Separate the records and discuss only the verified event."
      },
      "09": {
        "id": "M4-D35-A09",
        "voice": "V01",
        "text": "send over"
      }
    },
    "intent": "Review the referral before talking to the associate.",
    "misread": "Start coaching before confirming which event the referral describes.",
    "quickPrompt": "Give the next shift a brief update it can act on.",
    "quickSeconds": 7,
    "definition": "send an item or message to another person",
    "vocabMode": "recall",
    "radio": "Send the context before I follow up.",
    "report": "I’ll review the supporting information before approaching the associate.",
    "supportModel": "The attachment is missing the event timestamp. Who can verify that this is resolved?",
    "bridge": "One referral has no event time. What can you announce, and what must you verify before the conversation?",
    "clarification": "Which record are you looking at?",
    "leadership": "I’d verify the earlier record before calling it a repeat. One referral came in without enough context for a specific conversation.",
    "pressureSeconds": 30,
    "challenge": {
      "aside": "People are calling it a repeat, which would change how I approach it. If you can put the two records side by side first, it might save us a rather different conversation.",
      "reading": "The label “repeat” depends on establishing that both records concern the same event history.",
      "alternative": "The repeated behavior is established and the two records are only needed for coaching examples.",
      "other": "The speaker prefers to postpone any conversation until another incident occurs.",
      "cue": "“Would change” and “if” leave the classification open pending a comparison.",
      "cloze": "Could you ___ the original attachment to my inbox so I can compare the timestamps?",
      "near": "look over",
      "far": "hold on to",
      "probe": "Do both records refer to the same time, station and event history?",
      "detour": "Which record was attached to the coaching request first?",
      "objection": "Can we call this a repeat if the previous note has the same wording but the new one lacks a timestamp?",
      "reply": "Describe it as a probable repeat based on the matching summary and confirm details later.",
      "plan": "Keep the earlier event as a second example even though the station history differs.",
      "defense": "Similar wording can describe unrelated incidents. I’d check the timestamps and station IDs before linking the records. Until then I’d limit the conversation to what we can establish about this event.",
      "brief": "The earlier record may refer to a different station. You can review it before the next period.",
      "log": "I can speak with the associate before the next period once the supporting record arrives. I’ll verify the event details before deciding whether the earlier reference is relevant."
    }
  },
  {
    "day": 36,
    "reference": "CALIDAD INDUCT",
    "title": "Unexpected item in a tote",
    "stage": "Quality and coaching",
    "goal": "Reconstruct the sequence before assigning ownership or responsibility.",
    "clips": {
      "01": {
        "id": "M4-D36-A01",
        "voice": "V04",
        "text": "A tote was marked empty, but an item was found inside. What would you ask first?"
      },
      "02": {
        "id": "M4-D36-A02",
        "voice": "V06",
        "text": "I’d ask how the final tote check went."
      },
      "03": {
        "id": "M4-D36-A03",
        "voice": "V02",
        "text": "The tote history and the physical contents disagree."
      },
      "04": {
        "id": "M4-D36-A04",
        "voice": "V05",
        "text": "One item remained after the empty confirmation. The sequence needs review."
      },
      "05": {
        "id": "M4-D36-A05",
        "voice": "V03",
        "text": "Are we sure the inductor overlooked it?"
      },
      "06": {
        "id": "M4-D36-A06",
        "voice": "V01",
        "text": "We know where it was found. We still need the event sequence."
      },
      "07": {
        "id": "M4-D36-A07",
        "voice": "V02",
        "text": "Another item turns up in a neighboring tote."
      },
      "08": {
        "id": "M4-D36-A08",
        "voice": "V06",
        "text": "Trace each item independently before drawing a pattern."
      },
      "09": {
        "id": "M4-D36-A09",
        "voice": "V03",
        "text": "overlook"
      }
    },
    "intent": "Ask how the final empty check was conducted.",
    "misread": "Assign responsibility based on where the item was found.",
    "quickPrompt": "Name what you can do now and the limit of your commitment.",
    "quickSeconds": 7,
    "definition": "miss something that should have been noticed",
    "vocabMode": "select",
    "radio": "Checking the final tote review.",
    "report": "I’ll establish what was checked before the empty confirmation.",
    "supportModel": "The tote history and the physical contents disagree. Can we check for the same issue at the next interval?",
    "bridge": "One item was found after the tote was marked empty. Separate the observation from the sequence you need to reconstruct.",
    "clarification": "Can you confirm the timing?",
    "leadership": "We know where it was found. We still need the event sequence. One item remained after the empty confirmation. The sequence needs review.",
    "pressureSeconds": 30,
    "challenge": {
      "aside": "I’m less interested in who happened to be standing there when it turned up than in what “empty” meant at the point somebody tapped it.",
      "reading": "Reconstruct the check at the time of confirmation before assigning responsibility.",
      "alternative": "Focus on the person who found the item as the most likely source of the discrepancy.",
      "other": "Treat the system confirmation as decisive unless someone disputes the physical find.",
      "cue": "The comparison shifts attention from the discovery to the conditions at the earlier decision.",
      "cloze": "Could an operator ___ an item tucked under the flap even after checking the tote?",
      "near": "rule out",
      "far": "watch for",
      "probe": "When was the item last scanned relative to the empty confirmation?",
      "detour": "Which associate happened to be closest to the tote when it was found?",
      "objection": "Why can’t we say the final checker missed an item if one was found inside afterward?",
      "reply": "The inductor was the last recorded handler, so that is the most likely explanation.",
      "plan": "Group the neighboring find into the same incident and use it to confirm a recurring individual error.",
      "defense": "The item was present at discovery. We need the last scan and the timing of the empty confirmation to establish whether it was there during the check. I’d reconstruct the sequence before attributing responsibility.",
      "brief": "The item was found after the empty confirmation. The actual sequence is under review.",
      "log": "An item was found in a tote previously marked empty. I’ll review the final check with the associate and reconstruct the sequence before drawing conclusions about how the item was missed."
    }
  },
  {
    "day": 37,
    "reference": "CALIDAD REBIN",
    "title": "Chute handoff mismatch",
    "stage": "Quality and coaching",
    "goal": "Reconstruct the sequence before assigning ownership or responsibility.",
    "clips": {
      "01": {
        "id": "M4-D37-A01",
        "voice": "V06",
        "text": "The chute looks full, but Pack says one unit is missing. Can you walk me through the handoff?"
      },
      "02": {
        "id": "M4-D37-A02",
        "voice": "V02",
        "text": "I’ll check the chute reference and ask when the mismatch appeared."
      },
      "03": {
        "id": "M4-D37-A03",
        "voice": "V05",
        "text": "The display reference differs from the chute reported by Pack."
      },
      "04": {
        "id": "M4-D37-A04",
        "voice": "V04",
        "text": "Two chute references were used for one order. We’re checking the scan history."
      },
      "05": {
        "id": "M4-D37-A05",
        "voice": "V01",
        "text": "Should we coach the last rebinner right away?"
      },
      "06": {
        "id": "M4-D37-A06",
        "voice": "V03",
        "text": "Verify which event belongs to that associate first."
      },
      "07": {
        "id": "M4-D37-A07",
        "voice": "V01",
        "text": "The order was reassigned during the interval."
      },
      "08": {
        "id": "M4-D37-A08",
        "voice": "V03",
        "text": "Rebuild the timeline across both assignments."
      },
      "09": {
        "id": "M4-D37-A09",
        "voice": "V04",
        "text": "walk through"
      }
    },
    "intent": "Trace the two references and find when the discrepancy began.",
    "misread": "Treat the full-looking chute as proof that the order is complete.",
    "quickPrompt": "Acknowledge the request and name the confirmation you still need.",
    "quickSeconds": 7,
    "definition": "explain a process step by step",
    "vocabMode": "dictation",
    "radio": "Verifying the chute and timing.",
    "report": "I’ll trace the mismatch from the chute assignment through the Pack handoff.",
    "supportModel": "The display reference differs from the chute reported by Pack. What should the next shift verify first?",
    "bridge": "One order has two chute references. Report the conflict and name a record that could explain it.",
    "clarification": "Who has the most recent information?",
    "leadership": "Verify which event belongs to that associate first. Two chute references were used for one order. We’re checking the scan history.",
    "pressureSeconds": 30,
    "challenge": {
      "aside": "I’m not disputing what Pack saw. I just can’t make their chute number fit the one on my screen unless something changed hands in between.",
      "reading": "Both references could be accurate for different points in the handoff.",
      "alternative": "Pack’s account takes priority because it is based on a physical inspection.",
      "other": "The display proves the original chute assignment was entered incorrectly.",
      "cue": "“Unless” introduces a possible reconciliation without establishing that it happened.",
      "cloze": "Could you ___ the handoff with me, step by step, from the first scan onward?",
      "near": "follow through on",
      "far": "take over",
      "probe": "Which chute was assigned at each scan, and was there a reassignment in between?",
      "detour": "Which chute has the larger number of orders waiting now?",
      "objection": "Two chute references for one order sounds like a miss. What would make that inference premature?",
      "reply": "Start with the last rebinner because the current screen is tied to their station.",
      "plan": "Replace the original chute with the new one throughout the timeline so the record is consistent.",
      "defense": "An order can change chutes during a handoff. I’d line up both references with the scan history, then confirm which assignment applied at the time of the reported miss.",
      "brief": "The screen and the floor report name different chutes for one order.",
      "log": "The chute reported by Pack differs from the displayed reference. I’ll compare the assignment history with the scan sequence to identify when the two accounts began to diverge."
    }
  },
  {
    "day": 38,
    "reference": "CALIDAD PACK",
    "title": "Defect breakdown",
    "stage": "Quality and coaching",
    "goal": "Reconstruct the sequence before assigning ownership or responsibility.",
    "clips": {
      "01": {
        "id": "M4-D38-A01",
        "voice": "V03",
        "text": "Three defects showed up in fifteen minutes. Is that one wall or one packer?"
      },
      "02": {
        "id": "M4-D38-A02",
        "voice": "V05",
        "text": "The chart groups by wall. I’ll check the individual breakdown."
      },
      "03": {
        "id": "M4-D38-A03",
        "voice": "V02",
        "text": "The chart combines two shifts under the same wall label."
      },
      "04": {
        "id": "M4-D38-A04",
        "voice": "V01",
        "text": "Three defects came from two stations, so the wall total needs context."
      },
      "05": {
        "id": "M4-D38-A05",
        "voice": "V02",
        "text": "Can we identify a single outlier?"
      },
      "06": {
        "id": "M4-D38-A06",
        "voice": "V04",
        "text": "I’d compare station counts and volume before naming one."
      },
      "07": {
        "id": "M4-D38-A07",
        "voice": "V06",
        "text": "A low-volume station has the highest rate."
      },
      "08": {
        "id": "M4-D38-A08",
        "voice": "V05",
        "text": "Report both the count and the denominator."
      },
      "09": {
        "id": "M4-D38-A09",
        "voice": "V06",
        "text": "break down"
      }
    },
    "intent": "Check whether wall-level counts identify a station or person.",
    "misread": "Attribute all three defects to one packer from the wall chart.",
    "quickPrompt": "Use two clauses to make the sequence or condition explicit.",
    "quickSeconds": 7,
    "definition": "split a total into smaller categories for analysis",
    "vocabMode": "select",
    "radio": "Wall total only. Checking stations.",
    "report": "I’ll review the station breakdown before attributing the defects to an individual.",
    "supportModel": "The chart combines two shifts under the same wall label. What record can we use to verify this?",
    "bridge": "Three defects across two stations in fifteen minutes. What denominator would you need to compare defect rates?",
    "clarification": "What do we still need to verify?",
    "leadership": "I’d compare station counts and volume before naming one. Three defects came from two stations, so the wall total needs context.",
    "pressureSeconds": 30,
    "challenge": {
      "aside": "I’d be slow to single anyone out from that chart. Three in fifteen minutes catches the eye, but it matters how much work went through each side in the first place.",
      "reading": "The lead wants comparable exposure before interpreting counts as individual performance.",
      "alternative": "The station with the highest number of defects should be treated as the rate outlier.",
      "other": "The short window makes all three observed defects unsuitable for reporting.",
      "cue": "The speaker questions attribution, not whether the reported events occurred.",
      "cloze": "Could you ___ the total by shift and station so we can compare like with like?",
      "near": "roll up",
      "far": "round off",
      "probe": "What were the units processed and defect counts per station in that same window?",
      "detour": "Which wall has the highest cumulative count across both shifts?",
      "objection": "Three across two stations in fifteen minutes sounds decisive. Why ask for the underlying volume?",
      "reply": "Use the higher raw count to identify the outlier until the volume file arrives.",
      "plan": "Lead with the highest percentage and omit the unusually small sample from the update.",
      "defense": "Counts flag a possible problem, but a fair comparison depends on the number of units processed. I’d compare each station’s defects per unit in the same fifteen minutes before identifying an outlier.",
      "brief": "The first chart groups events by wall. Individual volume is available from a separate report.",
      "log": "Three defects were reported within fifteen minutes. The chart groups events by wall, so I’ll compare station-level counts and processed volume before assessing whether the issue is concentrated."
    }
  },
  {
    "day": 39,
    "reference": "S47",
    "title": "Failed VTO entries",
    "stage": "Quality and coaching",
    "goal": "Reconstruct the sequence before assigning ownership or responsibility.",
    "clips": {
      "01": {
        "id": "M4-D39-A01",
        "voice": "V04",
        "text": "Two associates took VTO, but the time entries won’t save. Can you check what’s missing?"
      },
      "02": {
        "id": "M4-D39-A02",
        "voice": "V05",
        "text": "I’ll verify the time windows and flag the failed entries."
      },
      "03": {
        "id": "M4-D39-A03",
        "voice": "V03",
        "text": "The form rejects overlapping time intervals."
      },
      "04": {
        "id": "M4-D39-A04",
        "voice": "V02",
        "text": "Two entries failed to save. The VTO decisions were already recorded."
      },
      "05": {
        "id": "M4-D39-A05",
        "voice": "V01",
        "text": "Should I submit both again?"
      },
      "06": {
        "id": "M4-D39-A06",
        "voice": "V06",
        "text": "Check for saved entries first so we don’t duplicate them."
      },
      "07": {
        "id": "M4-D39-A07",
        "voice": "V03",
        "text": "One entry appears after a refresh."
      },
      "08": {
        "id": "M4-D39-A08",
        "voice": "V01",
        "text": "Verify the saved interval and escalate only the remaining error."
      },
      "09": {
        "id": "M4-D39-A09",
        "voice": "V05",
        "text": "code time"
      }
    },
    "intent": "Check time windows and distinguish failed entries from approved VTO.",
    "misread": "Create duplicate entries because the first attempts show an error.",
    "quickPrompt": "Confirm the instruction and tell the caller how you will verify it.",
    "quickSeconds": 7,
    "definition": "classify and record time in the correct category",
    "vocabMode": "select",
    "radio": "VTO recorded. Time coding pending.",
    "report": "The time entries require reconciliation following a save error.",
    "supportModel": "The form rejects overlapping time intervals. When did you first notice this?",
    "bridge": "Two save attempts failed and the VTO decisions are recorded. Report the distinction and say what to check before retrying.",
    "clarification": "Can you share the original report?",
    "leadership": "Check for saved entries first so we don’t duplicate them. Two entries failed to save. The VTO decisions were already recorded.",
    "pressureSeconds": 30,
    "challenge": {
      "aside": "They’ve both had their VTO approved. It’s the coding I’m chasing. If the first save went through after the error popped up, we could be giving ourselves a second problem.",
      "reading": "Check whether the failed save persisted before attempting a second entry.",
      "alternative": "Repeat both approval requests because a save error cancels the original VTO.",
      "other": "The error establishes that both coding records are absent.",
      "cue": "“If the first save went through” raises a duplicate-entry risk separate from approval.",
      "cloze": "We still need to ___ under the correct category for the two approved windows.",
      "near": "log out",
      "far": "assign shifts",
      "probe": "Which intervals are already stored, and where exactly do the times overlap?",
      "detour": "Who originally approved VTO for the two associates?",
      "objection": "Why distinguish approval from coding if the same two people appear in both reports?",
      "reply": "Resubmit both using the approved windows and ask Payroll to remove any duplicates.",
      "plan": "Retry both intervals together to keep the transactions synchronized after the refresh.",
      "defense": "The approval and the time entry record different events. Repeating an approved transaction could duplicate it. I’d verify stored intervals after a refresh and escalate only the unresolved entry.",
      "brief": "Both VTO decisions are on file. The disputed records relate to time coding.",
      "log": "Both VTO decisions have been recorded. I’ll verify the affected time windows and check which entries were saved before requesting any correction to the coding records."
    }
  },
  {
    "day": 40,
    "reference": "S46",
    "title": "Labor share sign-in",
    "stage": "Quality and coaching",
    "goal": "Reconstruct the sequence before assigning ownership or responsibility.",
    "clips": {
      "01": {
        "id": "M4-D40-A01",
        "voice": "V01",
        "text": "Was that associate part of labor share, or did they sign into a station on their own?"
      },
      "02": {
        "id": "M4-D40-A02",
        "voice": "V06",
        "text": "I’ll compare the original direction with the sign-in history."
      },
      "03": {
        "id": "M4-D40-A03",
        "voice": "V04",
        "text": "The station log records a sign-in and sign-out minutes apart."
      },
      "04": {
        "id": "M4-D40-A04",
        "voice": "V03",
        "text": "One associate appears in two areas because the destination changed in the record."
      },
      "05": {
        "id": "M4-D40-A05",
        "voice": "V02",
        "text": "Can we call this self-assignment?"
      },
      "06": {
        "id": "M4-D40-A06",
        "voice": "V05",
        "text": "Let’s ask what instructions they received before labeling the move."
      },
      "07": {
        "id": "M4-D40-A07",
        "voice": "V02",
        "text": "A second lead confirms giving different directions."
      },
      "08": {
        "id": "M4-D40-A08",
        "voice": "V06",
        "text": "Reconcile the instructions and confirm one reporting location."
      },
      "09": {
        "id": "M4-D40-A09",
        "voice": "V04",
        "text": "sign out"
      }
    },
    "intent": "Compare the original direction with actual sign-in history.",
    "misread": "Use a station sign-in alone to prove the associate acted independently.",
    "quickPrompt": "Give the next shift a brief update it can act on.",
    "quickSeconds": 7,
    "definition": "log out of a system or station",
    "vocabMode": "select",
    "vocabOptions": [
      "work down",
      "send down",
      "sign out",
      "reconcile"
    ],
    "radio": "Checking directions against logins.",
    "report": "I’ll reconstruct the associate’s route using instructions and station records.",
    "supportModel": "The station log records a sign-in and sign-out minutes apart. What have we actually confirmed about the cause?",
    "bridge": "One associate appears in two areas after a destination change. What evidence could resolve the mismatch?",
    "clarification": "What’s the latest confirmed update?",
    "leadership": "Let’s ask what instructions they received before labeling the move. One associate appears in two areas because the destination changed in the record.",
    "pressureSeconds": 30,
    "challenge": {
      "aside": "It’s easy enough to tell when they signed in. What I can’t tell from that screen is whose idea it was to send them there, if anyone’s.",
      "reading": "The log establishes activity but leaves the source of the instruction open.",
      "alternative": "The sign-in proves the associate chose the destination independently.",
      "other": "The two area entries establish that both leads approved the move.",
      "cue": "“If anyone’s” leaves open even the existence of a direction. The screen only records the action.",
      "cloze": "Did they ___ of the first station before moving to the second one?",
      "near": "check in",
      "far": "clock in",
      "probe": "Which instructions preceded each login, and did either lead revise the destination?",
      "detour": "How many minutes elapsed between sign-in and sign-out alone?",
      "objection": "If the associate appears in two areas, why can’t we report self-assignment?",
      "reply": "Describe it as self-assignment provisionally until a lead disputes the sign-in record.",
      "plan": "Treat the later direction as final without confirming which location the associate is now covering.",
      "defense": "The log tells us where the associate signed in. A destination change could have come from another lead. I’d compare the directions with the timestamps and confirm one reporting location.",
      "brief": "The associate received a destination change. You have the login history and can ask both leads.",
      "log": "The associate appears in two areas following a destination change. I’ll compare the instructions issued by the leads with the login history to establish which assignment applied at each point."
    }
  },
  {
    "day": 41,
    "reference": "S39",
    "title": "Hourly tray-count bridge",
    "stage": "Leadership and reporting",
    "goal": "Quantify the result, name the comparison window, and qualify the claim.",
    "clips": {
      "01": {
        "id": "M4-D41-A01",
        "voice": "V02",
        "text": "Send the hourly tray count and explain anything below one fifty per wall for this shift."
      },
      "02": {
        "id": "M4-D41-A02",
        "voice": "V05",
        "text": "We’re at one forty-six, four below this shift’s reporting threshold."
      },
      "03": {
        "id": "M4-D41-A03",
        "voice": "V03",
        "text": "The hourly report pulls the previous interval."
      },
      "04": {
        "id": "M4-D41-A04",
        "voice": "V04",
        "text": "We averaged one forty-six against one fifty after a wall reopened."
      },
      "05": {
        "id": "M4-D41-A05",
        "voice": "V05",
        "text": "Should I use the latest snapshot instead?"
      },
      "06": {
        "id": "M4-D41-A06",
        "voice": "V01",
        "text": "Use the interval average and label the current reading separately."
      },
      "07": {
        "id": "M4-D41-A07",
        "voice": "V03",
        "text": "The snapshot is already at one fifty-two."
      },
      "08": {
        "id": "M4-D41-A08",
        "voice": "V06",
        "text": "Report the earlier miss alongside the current recovery."
      },
      "09": {
        "id": "M4-D41-A09",
        "voice": "V02",
        "text": "bridge"
      }
    },
    "intent": "Report the rate and explain the gap to the shift threshold.",
    "misread": "Omit the earlier miss because a wall has already reopened.",
    "quickPrompt": "Name what you can do now and the limit of your commitment.",
    "quickSeconds": 6,
    "definition": "explain a gap between an actual result and its target",
    "vocabMode": "select",
    "radio": "Four below the trigger.",
    "report": "The hourly count was four trays per wall below the reporting threshold.",
    "supportModel": "The hourly report pulls the previous interval. When was the last reliable reading?",
    "bridge": "146 versus the 150 reporting threshold after a reopening. Calculate the miss and identify the time window.",
    "bridgeNote": "The result was four trays per wall below the reporting threshold.",
    "clarification": "Can you confirm the timing?",
    "leadership": "Use the interval average and label the current reading separately. We averaged one forty-six against one fifty after a wall reopened.",
    "pressureSeconds": 25,
    "challenge": {
      "aside": "I know the number’s come up since we reopened. If we quietly swap that in for the hour, though, I’ll have a job explaining why the trigger went off in the first place.",
      "reading": "The report needs the original interval and a separately labeled recovery reading.",
      "alternative": "The latest value can replace the hourly result once the reopening is documented.",
      "other": "The recovery reading should be withheld because the earlier alert already went out.",
      "cue": "“Swap that in” questions substitution, not the value of including a recovery update.",
      "cloze": "For the hourly performance review, can you ___ the four-tray miss by documenting the driver and the corrective action?",
      "near": "make up for",
      "far": "write off",
      "probe": "What are the exact start and end times behind the report and the live snapshot?",
      "detour": "When did the most recent dashboard refresh finish loading?",
      "objection": "The live count is higher now. Why should leadership still see a miss for the hour?",
      "reply": "Use the latest snapshot as the hourly result and put the original average in the notes.",
      "plan": "Replace the hourly miss with 152 because that is the figure the next shift will inherit.",
      "defense": "The hour came in four trays per wall below the trigger. A later recovery is useful context, but substituting it would erase the period we were asked to explain. I’d show both readings with their times.",
      "brief": "The interval average was 146. The reporting threshold for this shift is 150 trays per wall.",
      "log": "The hourly tray count averaged 146 per wall, four below the reporting threshold. I’ll verify the interval affected by the reopening and record the latest reading separately."
    }
  },
  {
    "day": 42,
    "reference": "S39B",
    "title": "Strict divert threshold",
    "stage": "Leadership and reporting",
    "goal": "Quantify the result, name the comparison window, and qualify the claim.",
    "clips": {
      "01": {
        "id": "M4-D42-A01",
        "voice": "V01",
        "text": "Which walls exceeded fifty missed diverts? Leave out anything right at fifty."
      },
      "02": {
        "id": "M4-D42-A02",
        "voice": "V06",
        "text": "I’ll include fifty-one and above for this report."
      },
      "03": {
        "id": "M4-D42-A03",
        "voice": "V04",
        "text": "The chart highlights values greater than or equal to fifty."
      },
      "04": {
        "id": "M4-D42-A04",
        "voice": "V03",
        "text": "Of three counts, forty-nine, fifty and fifty-four, only fifty-four exceeded the threshold."
      },
      "05": {
        "id": "M4-D42-A05",
        "voice": "V04",
        "text": "Why did the chart flag two walls?"
      },
      "06": {
        "id": "M4-D42-A06",
        "voice": "V05",
        "text": "Its filter includes equality. The written request says over fifty."
      },
      "07": {
        "id": "M4-D42-A07",
        "voice": "V06",
        "text": "A late event raises fifty to fifty-one."
      },
      "08": {
        "id": "M4-D42-A08",
        "voice": "V02",
        "text": "Revise the count to two and note when the data changed."
      },
      "09": {
        "id": "M4-D42-A09",
        "voice": "V01",
        "text": "exceed"
      }
    },
    "intent": "Include counts greater than 50 and exclude exactly 50.",
    "misread": "Include all counts of 50 or more.",
    "quickPrompt": "Acknowledge the request and name the confirmation you still need.",
    "quickSeconds": 6,
    "definition": "go above a stated limit",
    "vocabMode": "dictation",
    "radio": "Only counts above fifty qualify.",
    "report": "The report excludes walls that landed exactly on the threshold.",
    "supportModel": "The chart highlights values greater than or equal to fifty. Has this happened again since the first report?",
    "bridge": "Counts are 49, 50 and 54. Which qualifies under a strict greater-than-50 rule?",
    "clarification": "Who has the most recent information?",
    "leadership": "Its filter includes equality. The written request says over fifty. Of three counts, forty-nine, fifty and fifty-four, only fifty-four exceeded the threshold.",
    "pressureSeconds": 25,
    "challenge": {
      "aside": "I’m aware the chart has already colored a couple of them red. The wording we agreed for the call was fairly deliberate, especially that little word “over.”",
      "reading": "The written comparison operator governs inclusion even when the chart flags equality.",
      "alternative": "The red flag controls inclusion unless the count falls below fifty.",
      "other": "The caller wants all flagged walls discussed, with equality mentioned as a caveat.",
      "cue": "“Deliberate” signals that the threshold language was chosen to settle borderline cases.",
      "cloze": "A count of fifty-one would ___ the limit of fifty by exactly one.",
      "near": "meet",
      "far": "fall within",
      "probe": "Does the dashboard flag equality while the written request excludes it?",
      "detour": "How many rows have already been colored red in the chart?",
      "objection": "Why are you leaving a red wall out of a report that is supposed to cover missed diverts?",
      "reply": "The chart probably included a late event. Report both flagged walls for now.",
      "plan": "Retain the original count of one because the list was already circulated before the correction.",
      "defense": "The chart flags equality while the agreed wording excludes it. Of forty-nine, fifty and fifty-four, only fifty-four qualifies. If a late event changes a count, I’ll issue a timestamped revision.",
      "brief": "Use the written threshold for the call. The current counts are 49, 50 and 54.",
      "log": "The agreed reporting rule includes only walls with more than fifty missed diverts. I’ll check the source counts against that wording before sharing the list with leadership."
    }
  },
  {
    "day": 43,
    "reference": "S51",
    "title": "Pack volume miss",
    "stage": "Leadership and reporting",
    "goal": "Quantify the result, name the comparison window, and qualify the claim.",
    "clips": {
      "01": {
        "id": "M4-D43-A01",
        "voice": "V06",
        "text": "Pack fell just short of thirteen thousand. Was low PPW related to excess staffing?"
      },
      "02": {
        "id": "M4-D43-A02",
        "voice": "V04",
        "text": "It may have contributed. I’ll compare staffing with available work."
      },
      "03": {
        "id": "M4-D43-A03",
        "voice": "V03",
        "text": "The volume report includes a duplicate staffing interval."
      },
      "04": {
        "id": "M4-D43-A04",
        "voice": "V05",
        "text": "Pack finished at twelve thousand eight hundred, two hundred below plan."
      },
      "05": {
        "id": "M4-D43-A05",
        "voice": "V02",
        "text": "Are we blaming the extra packers?"
      },
      "06": {
        "id": "M4-D43-A06",
        "voice": "V01",
        "text": "I’d describe the staffing mismatch and verify the work available per wall."
      },
      "07": {
        "id": "M4-D43-A07",
        "voice": "V03",
        "text": "The corrected roster removes the apparent excess."
      },
      "08": {
        "id": "M4-D43-A08",
        "voice": "V02",
        "text": "Withdraw the staffing explanation and reopen the volume review."
      },
      "09": {
        "id": "M4-D43-A09",
        "voice": "V04",
        "text": "fall short"
      }
    },
    "intent": "Quantify the miss and verify whether staffing contributed.",
    "misread": "Treat excess staffing as the proven cause of the miss.",
    "quickPrompt": "Use two clauses to make the sequence or condition explicit.",
    "quickSeconds": 6,
    "definition": "finish below a stated target",
    "vocabMode": "select",
    "radio": "Possible staffing mismatch. Checking PPW.",
    "report": "Staffing may have contributed, pending a review of available work.",
    "supportModel": "The volume report includes a duplicate staffing interval. Which other stations or records are affected?",
    "bridge": "Plan 13,000, actual 12,800. Calculate the miss and name a record to check before assigning cause.",
    "clarification": "What do we still need to verify?",
    "leadership": "I’d describe the staffing mismatch and verify the work available per wall. Pack finished at twelve thousand eight hundred, two hundred below plan.",
    "pressureSeconds": 25,
    "challenge": {
      "aside": "I can see how that story would hang together. What I’d like to know before I repeat it upstairs is whether we had the extra people when the work actually ran thin.",
      "reading": "An apparent staffing surplus must coincide with low work availability to support the proposed explanation.",
      "alternative": "A shortfall plus low PPW is sufficient to attribute the miss to excess labor.",
      "other": "The speaker has dismissed staffing as a factor pending a better explanation.",
      "cue": "“Would hang together” grants that a story is coherent. The time overlap still needs evidence.",
      "cloze": "How far did Pack ___ of its plan once duplicate entries were removed?",
      "near": "pull ahead",
      "far": "come out on top",
      "probe": "Does removing the duplicate interval change the apparent staffing surplus during the miss?",
      "detour": "How many packers were listed at the end of the shift?",
      "objection": "If the gap is only two hundred units, is an unverified but plausible staffing explanation good enough for the call?",
      "reply": "Extra packers are the strongest explanation, so I’d lead with that pending the roster check.",
      "plan": "Retain excess staffing as the leading cause and mention the correction as a reporting caveat.",
      "defense": "We can stand behind the two-hundred-unit gap. A duplicate staffing interval could be inflating apparent headcount. I’d reconcile that interval against available work before attributing the shortfall to labor.",
      "brief": "Pack finished at 12,800. The hourly staffing extract is awaiting validation.",
      "log": "Pack closed two hundred units below plan. The apparent staffing surplus is one possible contributor. I’ll compare actual staffing with available work over the affected period before attributing the miss."
    }
  },
  {
    "day": 44,
    "reference": "S44",
    "title": "Yard estimate verification",
    "stage": "Leadership and reporting",
    "goal": "Quantify the result, name the comparison window, and qualify the claim.",
    "clips": {
      "01": {
        "id": "M4-D44-A01",
        "voice": "V06",
        "text": "Someone mentioned millions of units sitting in the yard. Can you verify that before the call?"
      },
      "02": {
        "id": "M4-D44-A02",
        "voice": "V02",
        "text": "I’ve heard the estimate, but I haven’t seen a confirmed count."
      },
      "03": {
        "id": "M4-D44-A03",
        "voice": "V05",
        "text": "The yard dashboard shows trailers rather than units."
      },
      "04": {
        "id": "M4-D44-A04",
        "voice": "V04",
        "text": "We can confirm twelve waiting trailers. Unit volume is still unknown."
      },
      "05": {
        "id": "M4-D44-A05",
        "voice": "V01",
        "text": "Can we convert that to units using yesterday’s average?"
      },
      "06": {
        "id": "M4-D44-A06",
        "voice": "V05",
        "text": "Only as a labeled estimate, with the assumptions included."
      },
      "07": {
        "id": "M4-D44-A07",
        "voice": "V01",
        "text": "The trailer mix differs from yesterday’s."
      },
      "08": {
        "id": "M4-D44-A08",
        "voice": "V03",
        "text": "Drop that estimate and ask for a current inventory count."
      },
      "09": {
        "id": "M4-D44-A09",
        "voice": "V06",
        "text": "verify"
      }
    },
    "intent": "Check whether the unit estimate has a verified source.",
    "misread": "Repeat the estimate as fact because trailers are waiting.",
    "quickPrompt": "Confirm the instruction and tell the caller how you will verify it.",
    "quickSeconds": 6,
    "definition": "check a claim against reliable evidence",
    "vocabMode": "select",
    "radio": "Yard count unverified.",
    "report": "The volume estimate remains unconfirmed pending inventory data.",
    "supportModel": "The yard dashboard shows trailers rather than units. Who can verify that this is resolved?",
    "bridge": "Twelve trailers confirmed, unit count unknown. Which claim can go into the call, and what evidence would support an estimate?",
    "clarification": "Can you share the original report?",
    "leadership": "Only as a labeled estimate, with the assumptions included. We can confirm twelve waiting trailers. Unit volume is still unknown.",
    "pressureSeconds": 25,
    "challenge": {
      "aside": "I could put a number against each trailer using yesterday’s mix. The minute that estimate lands on a slide, though, somebody’s going to quote it back to me as a count.",
      "reading": "A derived estimate risks being repeated as an observed quantity.",
      "alternative": "The speaker wants yesterday’s average presented as a conservative confirmed count.",
      "other": "The speaker believes even the number of waiting trailers is unavailable.",
      "cue": "The concern is how a figure changes status as it travels from an estimate to a reported fact.",
      "cloze": "Which inventory record could independently ___ the unit total before the call?",
      "near": "project",
      "far": "extrapolate",
      "probe": "Can we obtain a unit-level inventory for this particular set of trailers?",
      "detour": "What was the average unit volume of yesterday’s trailers?",
      "objection": "Can we use a precise unit estimate from yesterday’s mix if we put a small caveat in the notes?",
      "reply": "Yes, yesterday’s average should be close enough to present as the current yard count.",
      "plan": "Keep yesterday’s average as the midpoint even though today’s load mix has changed.",
      "defense": "A caveat buried in the notes may disappear when the slide is quoted. I’d lead with twelve confirmed trailers and offer a labeled range only if the current mix supports the assumption behind it.",
      "brief": "Twelve waiting trailers are confirmed. The unit inventory has yet to arrive.",
      "log": "The yard count confirms twelve waiting trailers. Unit volume remains unverified, so I’ll request a current inventory breakdown before circulating an estimate for the leadership call."
    }
  },
  {
    "day": 45,
    "reference": "SW3 PICK",
    "title": "Zone-level staffing",
    "stage": "Leadership and reporting",
    "goal": "Quantify the result, name the comparison window, and qualify the claim.",
    "clips": {
      "01": {
        "id": "M4-D45-A01",
        "voice": "V04",
        "text": "Pick is staffed to plan overall. Why are two zones still missing rate?"
      },
      "02": {
        "id": "M4-D45-A02",
        "voice": "V05",
        "text": "I’ll compare actual headcount and pace by zone over the last fifteen minutes."
      },
      "03": {
        "id": "M4-D45-A03",
        "voice": "V03",
        "text": "The zone view aggregates two separate work pools."
      },
      "04": {
        "id": "M4-D45-A04",
        "voice": "V01",
        "text": "Total headcount matched plan, but one zone was short three and another was over by three."
      },
      "05": {
        "id": "M4-D45-A05",
        "voice": "V04",
        "text": "Would more headcount solve it?"
      },
      "06": {
        "id": "M4-D45-A06",
        "voice": "V03",
        "text": "I’d review distribution first since the total already matches."
      },
      "07": {
        "id": "M4-D45-A07",
        "voice": "V06",
        "text": "The next audit shows the same imbalance."
      },
      "08": {
        "id": "M4-D45-A08",
        "voice": "V02",
        "text": "Bring the repeated gap to Flow and request a plan review."
      },
      "09": {
        "id": "M4-D45-A09",
        "voice": "V06",
        "text": "staff to plan"
      }
    },
    "intent": "Compare staffing and pace by zone despite the site-wide total.",
    "misread": "Assume every zone meets plan because the total headcount does.",
    "quickPrompt": "Give the next shift a brief update it can act on.",
    "quickSeconds": 6,
    "definition": "assign people in line with a staffing plan",
    "vocabMode": "select",
    "vocabOptions": [
      "check in",
      "help out",
      "staff to plan",
      "call out"
    ],
    "radio": "Checking each zone against plan.",
    "report": "We’ll compare labor distribution and productivity over the same interval.",
    "supportModel": "The zone view aggregates two separate work pools. Can we check for the same issue at the next interval?",
    "bridge": "One zone is short three and another is over by three. Explain why the net zero conceals a problem.",
    "clarification": "What’s the latest confirmed update?",
    "leadership": "I’d review distribution first since the total already matches. Total headcount matched plan, but one zone was short three and another was over by three.",
    "pressureSeconds": 25,
    "challenge": {
      "aside": "I’m happy to sign off on the building total. Ask me whether the right people were in the right pools at the right time and I’d have to come back to you.",
      "reading": "The aggregate is accepted while allocation across pools remains unverified.",
      "alternative": "The lead has confirmed that both pools met plan at different times.",
      "other": "The building total needs to be recalculated before local distribution can be examined.",
      "cue": "“Sign off” is limited to the building total. The speaker withholds endorsement of the distribution.",
      "cloze": "We can ___ across the building and still have too few people in one pool.",
      "near": "run below plan",
      "far": "exceed plan",
      "probe": "Can we separate each pool’s actual headcount and pace for the same fifteen minutes?",
      "detour": "What is the combined headcount for the two pools at the end of the hour?",
      "objection": "If one zone is three over and the other three under, why can’t they simply trade three people?",
      "reply": "Request three additional people now and leave the overstaffed zone at its current level.",
      "plan": "Move three people immediately on the second audit without confirming that the pools can exchange staff.",
      "defense": "The opposite gaps cancel in the building total. Before moving people I’d verify that their skills transfer and that both pools were measured over the same interval. Otherwise we could simply relocate the constraint.",
      "brief": "The two zones use different work pools. A fifteen-minute breakdown is available.",
      "log": "Pick’s total staffing matches plan while two zones are below rate. I’ll compare labor distribution and pace within each pool over the same fifteen-minute period before recommending a transfer."
    }
  },
  {
    "day": 46,
    "reference": "SW3 AFE",
    "title": "Rate-gap projection",
    "stage": "Leadership and reporting",
    "goal": "Quantify the result, name the comparison window, and qualify the claim.",
    "clips": {
      "01": {
        "id": "M4-D46-A01",
        "voice": "V02",
        "text": "We’re at eighteen thousand nine hundred units an hour. How far are we from the exercise target of nineteen thousand five hundred?"
      },
      "02": {
        "id": "M4-D46-A02",
        "voice": "V05",
        "text": "We’re six hundred units an hour short. I’ll check available capacity."
      },
      "03": {
        "id": "M4-D46-A03",
        "voice": "V01",
        "text": "The throughput chart mixes hourly totals with a projected rate."
      },
      "04": {
        "id": "M4-D46-A04",
        "voice": "V06",
        "text": "At the current pace, the gap is six hundred units per hour, or three hundred in half an hour."
      },
      "05": {
        "id": "M4-D46-A05",
        "voice": "V01",
        "text": "Can we guarantee recovery by lunch?"
      },
      "06": {
        "id": "M4-D46-A06",
        "voice": "V04",
        "text": "That depends on the remaining time and sustainable rate."
      },
      "07": {
        "id": "M4-D46-A07",
        "voice": "V05",
        "text": "The projection rises but actual output stays flat."
      },
      "08": {
        "id": "M4-D46-A08",
        "voice": "V03",
        "text": "Report the actual result first and label the projection."
      },
      "09": {
        "id": "M4-D46-A09",
        "voice": "V02",
        "text": "make up for"
      }
    },
    "intent": "Calculate the hourly gap and qualify the capacity estimate.",
    "misread": "Report the hourly difference as the loss over thirty minutes.",
    "quickPrompt": "Name what you can do now and the limit of your commitment.",
    "quickSeconds": 6,
    "definition": "offset an earlier loss",
    "vocabMode": "recall",
    "radio": "Six hundred an hour short.",
    "report": "The current pace leaves a projected half-hour deficit of three hundred units.",
    "supportModel": "The throughput chart mixes hourly totals with a projected rate. What should the next shift verify first?",
    "bridge": "19,500 target versus 18,900 per hour. Project the difference over 30 minutes at the same pace.",
    "clarification": "Which record are you looking at?",
    "leadership": "That depends on the remaining time and sustainable rate. At the current pace, the gap is six hundred units per hour, or three hundred in half an hour.",
    "pressureSeconds": 25,
    "challenge": {
      "aside": "If the last ten minutes are anything to go by, we could pull some of that back. I’d hold off putting a recovery time on it until we know how long we can keep that up.",
      "reading": "A recent improvement may inform a forecast if its duration can be justified.",
      "alternative": "The last ten minutes establish the recovery rate for the rest of the shift.",
      "other": "A recovery projection is impossible until the entire shift has finished.",
      "cue": "“If ... anything to go by” marks the sample as provisional. A short burst is not a sustained rate.",
      "cloze": "How much extra output would it take to ___ the earlier loss and bring the cumulative total back to plan?",
      "near": "account for",
      "far": "allow for",
      "probe": "Which series is measured output, and what time horizon does the projection assume?",
      "detour": "How far above the last forecast is the new projected rate?",
      "objection": "Why report a three-hundred-unit risk over half an hour if the chart says six hundred short?",
      "reply": "We can guarantee recovery if we use the improved ten-minute projection for the rest of the shift.",
      "plan": "Raise the reported actual output to reflect the revised projection, subject to a later count.",
      "defense": "The hourly rate is six hundred below target. Over half an hour that implies a three-hundred-unit gap if the pace holds. I’d label it as a projection and report measured output separately.",
      "brief": "You have both rates and a thirty-minute planning horizon. The duration of the recent improvement is unclear.",
      "log": "Current output is six hundred units per hour below target. At a constant pace, that would leave a gap of three hundred units in thirty minutes. I’ll reassess when the next actual count arrives."
    }
  },
  {
    "day": 47,
    "reference": "S40",
    "title": "Recirc measurement windows",
    "stage": "Leadership and reporting",
    "goal": "Quantify the result, name the comparison window, and qualify the claim.",
    "clips": {
      "01": {
        "id": "M4-D47-A01",
        "voice": "V04",
        "text": "AFE one averaged four percent last hour. Can you look into the last ten minutes separately?"
      },
      "02": {
        "id": "M4-D47-A02",
        "voice": "V02",
        "text": "I’ll isolate the last ten minutes and compare them with the full hour."
      },
      "03": {
        "id": "M4-D47-A03",
        "voice": "V01",
        "text": "The time filter resets to sixty minutes after refresh."
      },
      "04": {
        "id": "M4-D47-A04",
        "voice": "V03",
        "text": "The hour averaged four percent while the last ten minutes reached eight percent."
      },
      "05": {
        "id": "M4-D47-A05",
        "voice": "V06",
        "text": "Did recirc double across the whole hour?"
      },
      "06": {
        "id": "M4-D47-A06",
        "voice": "V03",
        "text": "The shorter window is twice the hourly average. The windows overlap."
      },
      "07": {
        "id": "M4-D47-A07",
        "voice": "V06",
        "text": "The newest five minutes drop to six percent."
      },
      "08": {
        "id": "M4-D47-A08",
        "voice": "V05",
        "text": "Describe the recent easing without declaring a full recovery."
      },
      "09": {
        "id": "M4-D47-A09",
        "voice": "V04",
        "text": "look into"
      }
    },
    "intent": "Isolate the last ten minutes and compare with the hour.",
    "misread": "Treat the ten-minute figure and hourly figure as two successive hours.",
    "quickPrompt": "Acknowledge the request and name the confirmation you still need.",
    "quickSeconds": 6,
    "definition": "investigate the details of an issue",
    "vocabMode": "select",
    "radio": "Pulling the ten-minute view.",
    "report": "I’ll compare the latest interval with the broader hourly trend.",
    "supportModel": "The time filter resets to sixty minutes after refresh. What record can we use to verify this?",
    "bridge": "The hour averaged 4%; its final ten minutes reached 8%. Explain what the shorter window changes about the report.",
    "clarification": "Can you confirm the timing?",
    "leadership": "The shorter window is twice the hourly average. The windows overlap. The hour averaged four percent while the last ten minutes reached eight percent.",
    "pressureSeconds": 25,
    "challenge": {
      "aside": "I’m getting two very different versions of the same hour. If the last few minutes are doing all the damage, that’s a rather different call from saying it’s been bad throughout.",
      "reading": "The speaker wants to locate deterioration within the hour before characterizing the trend.",
      "alternative": "The lead thinks one of the two measurements must be inaccurate.",
      "other": "The shorter reading should replace the hourly figure because it is more recent.",
      "cue": "“Throughout” concerns duration. A short interval can be elevated while the hour remains lower.",
      "cloze": "Could you ___ the discrepancy and tell me whether the filter reset?",
      "near": "look past",
      "far": "look forward to",
      "probe": "Can you verify the selected time range after refreshing and export both windows?",
      "detour": "What was the highest displayed percentage at any time during the shift?",
      "objection": "Can I tell the team recirc doubled if the last ten minutes show eight and the hour shows four?",
      "reply": "Yes, it doubled from four to eight between the two periods we compared.",
      "plan": "Describe the latest six percent as a return to baseline because it is below eight.",
      "defense": "The final ten minutes ran at twice the hourly average, but they are part of that hour. I’d describe a concentrated spike and compare adjacent ten-minute windows before claiming a doubling over time.",
      "brief": "The last ten minutes fall inside the reported hour. The chart allows a custom range.",
      "log": "AFE one averaged four percent recirc for the hour. I’ll isolate the final ten minutes and compare adjacent intervals to establish whether the deterioration was sustained or concentrated near the end."
    }
  },
  {
    "day": 48,
    "reference": "S38",
    "title": "Phased PS reduction",
    "stage": "Leadership and reporting",
    "goal": "Quantify the result, name the comparison window, and qualify the claim.",
    "clips": {
      "01": {
        "id": "M4-D48-A01",
        "voice": "V01",
        "text": "Leadership wants fewer people in Problem Solve, but collection is already behind. What can we offer?"
      },
      "02": {
        "id": "M4-D48-A02",
        "voice": "V04",
        "text": "I’d propose a phased reduction tied to the size of the queue."
      },
      "03": {
        "id": "M4-D48-A03",
        "voice": "V03",
        "text": "The queue includes items already collected but awaiting a scan."
      },
      "04": {
        "id": "M4-D48-A04",
        "voice": "V05",
        "text": "The dashboard lists thirty pending items. Eight are already collected."
      },
      "05": {
        "id": "M4-D48-A05",
        "voice": "V02",
        "text": "How many still need pickup?"
      },
      "06": {
        "id": "M4-D48-A06",
        "voice": "V06",
        "text": "Twenty-two need pickup if those eight are the only completed items."
      },
      "07": {
        "id": "M4-D48-A07",
        "voice": "V02",
        "text": "Five more collections are confirmed."
      },
      "08": {
        "id": "M4-D48-A08",
        "voice": "V05",
        "text": "Update the physical backlog to seventeen and reconcile the scans."
      },
      "09": {
        "id": "M4-D48-A09",
        "voice": "V01",
        "text": "phase in"
      }
    },
    "intent": "Tie any reduction to the queue and verify collection.",
    "misread": "Remove the requested headcount immediately based on the dashboard alone.",
    "quickPrompt": "Use two clauses to make the sequence or condition explicit.",
    "quickSeconds": 6,
    "definition": "introduce a change gradually",
    "vocabMode": "dictation",
    "radio": "Reduce in stages as the queue clears.",
    "report": "I recommend linking staffing reductions to verified collection progress.",
    "supportModel": "The queue includes items already collected but awaiting a scan. When did you first notice this?",
    "bridge": "The dashboard shows 30 pending, but eight are already collected. Reconcile the records before proposing a reduction.",
    "bridgeNote": "If the eight collected items are part of the same dashboard count, twenty-two still need collection. Verify that match first.",
    "clarification": "Who has the most recent information?",
    "leadership": "Twenty-two need pickup if those eight are the only completed items. The dashboard lists thirty pending items. Eight are already collected.",
    "pressureSeconds": 25,
    "challenge": {
      "aside": "I’m not looking for a reason to hang on to every head. I’d just like to know how many of those items are physically waiting before we start taking people off collection.",
      "reading": "The lead is open to reductions linked to verified physical demand.",
      "alternative": "The lead wants to eliminate collection coverage once scans catch up.",
      "other": "The displayed total should determine the first reduction before a physical check.",
      "cue": "“Not looking for a reason” anticipates an objection. The qualification concerns the basis for a staffing change.",
      "cloze": "We could ___ the reduction over three intervals, reviewing the queue after each one.",
      "near": "bring forward",
      "far": "hold off on",
      "probe": "Which of the dashboard items were collected but still lack a scan?",
      "detour": "How many people were originally scheduled for the collection role?",
      "objection": "Can you authorize a reduction now if the dashboard still lists thirty but eight are physically complete?",
      "reply": "Thirty still need pickup until the dashboard reflects all eight collections.",
      "plan": "Leave the physical backlog at twenty-two until the five new collections appear on-screen.",
      "defense": "If the eight pickups belong to those thirty entries, twenty-two still need collection. I’d reconcile the scans and release people in stages if the physical queue keeps shrinking.",
      "brief": "Some items may have been picked up before their scans posted. Reductions can be phased.",
      "log": "I recommend reducing Problem Solve staffing in stages. We’ll reconcile collected items with the displayed queue and assess the physical backlog before releasing each additional person."
    }
  },
  {
    "day": 49,
    "reference": "S52",
    "title": "Daily and weekly limits",
    "stage": "Leadership and reporting",
    "goal": "Quantify the result, name the comparison window, and qualify the claim.",
    "clips": {
      "01": {
        "id": "M4-D49-A01",
        "voice": "V06",
        "text": "Can everyone confirm they understand the daily and weekly limits in today’s message?"
      },
      "02": {
        "id": "M4-D49-A02",
        "voice": "V05",
        "text": "I understand the stated limits. I’ll check my recorded hours before committing."
      },
      "03": {
        "id": "M4-D49-A03",
        "voice": "V02",
        "text": "The timecard is missing yesterday’s final punch."
      },
      "04": {
        "id": "M4-D49-A04",
        "voice": "V01",
        "text": "The record shows fifty-six hours before a missing two-hour block."
      },
      "05": {
        "id": "M4-D49-A05",
        "voice": "V03",
        "text": "Can you cover three more hours under the stated sixty-hour cap?"
      },
      "06": {
        "id": "M4-D49-A06",
        "voice": "V04",
        "text": "With the missing block included, three more would bring me to sixty-one."
      },
      "07": {
        "id": "M4-D49-A07",
        "voice": "V02",
        "text": "The lead offers a shorter assignment."
      },
      "08": {
        "id": "M4-D49-A08",
        "voice": "V04",
        "text": "Verify the daily total too before accepting any additional time."
      },
      "09": {
        "id": "M4-D49-A09",
        "voice": "V06",
        "text": "commit to"
      }
    },
    "intent": "Verify recorded hours before making a commitment.",
    "misread": "Confirm availability based only on the weekly total shown.",
    "quickPrompt": "Confirm the instruction and tell the caller how you will verify it.",
    "quickSeconds": 6,
    "definition": "agree to a definite obligation",
    "vocabMode": "select",
    "radio": "Checking hours before accepting.",
    "report": "Any additional coverage depends on reconciling my timecard against both limits.",
    "supportModel": "The timecard is missing yesterday’s final punch. What have we actually confirmed about the cause?",
    "bridge": "56 recorded hours plus two omitted. Calculate the corrected total and explain what daily check still remains.",
    "bridgeNote": "With the missing two-hour block, the total would be fifty-eight hours. Check the daily breakdown before committing.",
    "clarification": "What do we still need to verify?",
    "leadership": "With the missing block included, three more would bring me to sixty-one. The record shows fifty-six hours before a missing two-hour block.",
    "pressureSeconds": 25,
    "challenge": {
      "aside": "The offer’s there if the hours work out. I wouldn’t read too much into the green tick next to the week until yesterday’s punch is straightened out.",
      "reading": "The offer remains conditional on corrected records and both applicable limits.",
      "alternative": "The weekly indicator authorizes the work as long as the missing time is added afterward.",
      "other": "The missing punch invalidates the offer even if corrected hours fit both limits.",
      "cue": "“If the hours work out” reserves acceptance. A weekly indicator cannot settle the daily question.",
      "cloze": "Before I ___ another block, I need the corrected daily and weekly totals.",
      "near": "account for",
      "far": "look into",
      "probe": "Which hours are missing, and how do they change each applicable total?",
      "detour": "Which shifts did the weekly indicator show as available before correction?",
      "objection": "Two hours look available under the weekly cap. Why won’t you accept a two-hour block right now?",
      "reply": "Three hours fit the displayed weekly balance. I’ll take them and correct yesterday’s punch afterward.",
      "plan": "Accept two hours because the corrected weekly total would reach exactly sixty.",
      "defense": "The missing block would bring the weekly total to fifty-eight. A two-hour assignment would exhaust the weekly allowance, and the daily limit still needs checking. I’ll confirm both before accepting.",
      "brief": "The exercise uses a sixty-hour weekly cap and a separate daily limit. Two hours are missing from the timecard.",
      "log": "I’ve reviewed the daily and weekly limits for this exercise. Any additional assignment depends on reconciling the missing time entry and checking the revised totals against both limits."
    }
  },
  {
    "day": 50,
    "reference": "S39 TUB",
    "title": "Two metrics, two bridges",
    "stage": "Leadership and reporting",
    "goal": "Quantify the result, name the comparison window, and qualify the claim.",
    "clips": {
      "01": {
        "id": "M4-D50-A01",
        "voice": "V05",
        "text": "We’re at sixteen percent TUB and sixty-four TPH. Which measures need a bridge under this plan?"
      },
      "02": {
        "id": "M4-D50-A02",
        "voice": "V03",
        "text": "Both do. TUB is above fifteen percent and TPH is below sixty-five."
      },
      "03": {
        "id": "M4-D50-A03",
        "voice": "V01",
        "text": "The TUB widget rounds a decimal before applying the alert."
      },
      "04": {
        "id": "M4-D50-A04",
        "voice": "V06",
        "text": "TUB is one percentage point above the trigger. TPH is one unit below its threshold."
      },
      "05": {
        "id": "M4-D50-A05",
        "voice": "V04",
        "text": "Can I say both missed by one percent?"
      },
      "06": {
        "id": "M4-D50-A06",
        "voice": "V01",
        "text": "Use percentage points for TUB and units per hour for TPH."
      },
      "07": {
        "id": "M4-D50-A07",
        "voice": "V03",
        "text": "The corrected TUB figure is exactly fifteen percent."
      },
      "08": {
        "id": "M4-D50-A08",
        "voice": "V02",
        "text": "Keep the TPH bridge and note that TUB no longer exceeds the trigger."
      },
      "09": {
        "id": "M4-D50-A09",
        "voice": "V05",
        "text": "account for"
      }
    },
    "intent": "Assess high TUB and low TPH using separate thresholds.",
    "misread": "Explain only TUB because its number is closer to the trigger.",
    "quickPrompt": "Give the next shift a brief update it can act on.",
    "quickSeconds": 6,
    "definition": "explain or take responsibility for a result",
    "vocabMode": "select",
    "radio": "Both measures need explaining.",
    "report": "Each metric crossed its reporting threshold in a different direction.",
    "supportModel": "The TUB widget rounds a decimal before applying the alert. Can we cross-check this against another source?",
    "bridge": "TUB 16% against a 15% trigger, TPH 64 against 65. State both gaps with their correct units.",
    "clarification": "Can you share the original report?",
    "leadership": "Use percentage points for TUB and units per hour for TPH. TUB is one percentage point above the trigger. TPH is one unit below its threshold.",
    "pressureSeconds": 25,
    "challenge": {
      "aside": "Someone’s put “one off on both” in the draft. It reads neatly, but I suspect I’ll be asked one of what, and in which direction.",
      "reading": "The draft omits the distinct units and direction of each miss.",
      "alternative": "The two misses can share a percentage because each differs by one.",
      "other": "The speaker wants both metrics converted to hourly counts before reporting.",
      "cue": "“One of what” challenges the unit. “Which direction” asks whether each metric sits above or below its own trigger.",
      "cloze": "Which factors could ___ the discrepancy and explain why these two readings differ?",
      "near": "mask",
      "far": "widen",
      "probe": "What unrounded value is being compared with the trigger, and when is it rounded?",
      "detour": "How many TUB alerts appeared alongside low TPH this week?",
      "objection": "Why can’t a short handoff just say both metrics missed by one percent?",
      "reply": "Use one percent for TUB and one unit for TPH since both differences are one.",
      "plan": "Keep both alerts because the corrected TUB is now at the threshold and TPH is still low.",
      "defense": "TUB was one percentage point over its trigger, while TPH was one unit per hour below its threshold. Calling both one percent would change the meaning. I’d also check how the raw TUB value was rounded.",
      "brief": "Explain TUB above 15% and TPH below 65 for this exercise.",
      "log": "TUB is one percentage point above its trigger and TPH is one unit per hour below its threshold. I’ll confirm the underlying readings and prepare a separate explanation for each measure."
    }
  },
  {
    "day": 51,
    "reference": "S23",
    "title": "Multiple staffing and tray updates",
    "stage": "Peak priorities and handoffs",
    "goal": "Reprioritize as facts change and hand off open risks with owners and checkpoints.",
    "clips": {
      "01": {
        "id": "M4-D51-A01",
        "voice": "V04",
        "text": "We started nearly five hundred fifty trays short, two sorters haven’t arrived, and retraining is underway. What’s our first update?"
      },
      "02": {
        "id": "M4-D51-A02",
        "voice": "V01",
        "text": "We’ve added nearly five hundred fifty trays. I’m checking staffing and the training wall separately."
      },
      "03": {
        "id": "M4-D51-A03",
        "voice": "V05",
        "text": "The training wall displays two inductors but only one active login."
      },
      "04": {
        "id": "M4-D51-A04",
        "voice": "V02",
        "text": "The tray gap has narrowed. Two staffing gaps and retraining still affect rate."
      },
      "05": {
        "id": "M4-D51-A05",
        "voice": "V06",
        "text": "Is this the regular squads setup?"
      },
      "06": {
        "id": "M4-D51-A06",
        "voice": "V03",
        "text": "This wall is running a retrain. Verify the staffing purpose before comparing its rate with squads."
      },
      "07": {
        "id": "M4-D51-A07",
        "voice": "V02",
        "text": "One late arrival is qualified only for Pack."
      },
      "08": {
        "id": "M4-D51-A08",
        "voice": "V06",
        "text": "Update available skills and request a trained sorter for the remaining gap."
      },
      "09": {
        "id": "M4-D51-A09",
        "voice": "V04",
        "text": "rebalance"
      }
    },
    "intent": "Report recovered trays and keep staffing and retraining separate.",
    "misread": "Declare the whole area recovered after adding trays.",
    "quickPrompt": "Name what you can do now and the limit of your commitment.",
    "quickSeconds": 5,
    "definition": "redistribute resources to restore balance",
    "vocabMode": "recall",
    "radio": "Trays added. Staffing still under review.",
    "report": "Tray recovery is underway while we assess attendance and retraining separately.",
    "supportModel": "The training wall displays two inductors but only one active login. Has this happened again since the first report?",
    "bridge": "Nearly 550 trays added, two Sort gaps and retraining ongoing. Which part recovered and what can still affect output?",
    "clarification": "Which record are you looking at?",
    "leadership": "This wall is running a retrain. Verify the staffing purpose before comparing its rate with squads. The tray gap has narrowed. Two staffing gaps and retraining still affect rate.",
    "pressureSeconds": 20,
    "challenge": {
      "aside": "I’m quite happy to lead with the trays if that’s genuinely where we’ve made ground. Just bear in mind the two people on the training wall might not give us the capacity the roster implies.",
      "reading": "The visible staffing figure may overstate productive capacity even if tray supply recovers.",
      "alternative": "A restored tray count provides a sufficient basis for returning to planned rate.",
      "other": "Two people on the wall establish that a standard squads arrangement is in place.",
      "cue": "“Might not give us” signals a reservation about effective capacity. A training pair may be serving a different purpose.",
      "cloze": "With headcount fixed, we need to ___ labor across the walls by moving people between pools.",
      "near": "increase",
      "far": "forecast",
      "probe": "What is the second person assigned to do, and which roles can each arrival actually cover?",
      "detour": "How many names appear on the training wall when both people are visible?",
      "objection": "If almost 550 trays have been added, what stops us from declaring the startup loss recovered?",
      "reply": "Two people on one line meets the headcount definition, so use the standard squads rate.",
      "plan": "Reduce the Sort shortage by one using the new arrival and keep the original forecast.",
      "defense": "The tray addition addresses one part of the startup deficit. Two missing sorters and a training assignment still affect capacity. I’d verify available skills and the purpose of the second position before revising the rate forecast.",
      "brief": "Nearly 550 trays have now been added. Two Sort absences and a training assignment are still under review.",
      "log": "Nearly 550 trays have been added since startup. Two sorting positions remain open and retraining is underway. I’ll confirm available skills before revising the capacity estimate."
    }
  },
  {
    "day": 52,
    "reference": "S32",
    "title": "Sequence versus cause",
    "stage": "Peak priorities and handoffs",
    "goal": "Reprioritize as facts change and hand off open risks with owners and checkpoints.",
    "clips": {
      "01": {
        "id": "M4-D52-A01",
        "voice": "V05",
        "text": "Defects spiked around eleven forty-five, then we had gridlock and a divert jam. Which event triggered the others?"
      },
      "02": {
        "id": "M4-D52-A02",
        "voice": "V02",
        "text": "We know the order of the reports. We haven’t established what triggered what."
      },
      "03": {
        "id": "M4-D52-A03",
        "voice": "V06",
        "text": "Trays on the long range enter recirc instead of reaching the expected divert."
      },
      "04": {
        "id": "M4-D52-A04",
        "voice": "V04",
        "text": "Defects rose before the jam was reported. The equipment timeline is still under review."
      },
      "05": {
        "id": "M4-D52-A05",
        "voice": "V03",
        "text": "Should I say the jam caused the spike?"
      },
      "06": {
        "id": "M4-D52-A06",
        "voice": "V01",
        "text": "Say the events coincided and request timestamped evidence from RME."
      },
      "07": {
        "id": "M4-D52-A07",
        "voice": "V03",
        "text": "One system clock is five minutes ahead."
      },
      "08": {
        "id": "M4-D52-A08",
        "voice": "V01",
        "text": "Align the clocks and revise the sequence before discussing cause."
      },
      "09": {
        "id": "M4-D52-A09",
        "voice": "V05",
        "text": "trigger"
      }
    },
    "intent": "Report the sequence without claiming which event caused the rest.",
    "misread": "Treat the first timestamp as proof of the root cause.",
    "quickPrompt": "Acknowledge the request and name the confirmation you still need.",
    "quickSeconds": 5,
    "definition": "cause another event to begin",
    "vocabMode": "select",
    "radio": "Sequence known. Cause open.",
    "report": "The timeline is provisional until the equipment records are aligned.",
    "supportModel": "Trays on the long range enter recirc instead of reaching the expected divert. Which other stations or records are affected?",
    "bridge": "Defects spiked around 11:45 and a jam was reported later. What evidence would distinguish event time from report time?",
    "clarification": "Can you confirm the timing?",
    "leadership": "Say the events coincided and request timestamped evidence from RME. Defects rose before the jam was reported. The equipment timeline is still under review.",
    "pressureSeconds": 20,
    "challenge": {
      "aside": "I’ve got one timeline that fits the story everyone’s telling and another that puts the equipment call a few minutes later. Before we settle on either, whose clock are we going by?",
      "reading": "The timelines need a common time base before the order can support an explanation.",
      "alternative": "The account received first is the most reliable sequence of physical events.",
      "other": "A later maintenance call rules out an earlier equipment issue as a contributor.",
      "cue": "“Whose clock” challenges whether the records are comparable. Even aligned times establish order more readily than cause.",
      "cloze": "Could the jam have been the initial cause? What evidence would show it did ___ the spike?",
      "near": "follow",
      "far": "outlast",
      "probe": "Can we align device times and compare the first misroute with the first defect and alarm?",
      "detour": "Which department submitted the first written summary of the incident?",
      "objection": "If the defect spike appears first in the log, why not call it the trigger for the jam?",
      "reply": "Say the jam probably triggered the spike and cite the order the alerts reached us.",
      "plan": "Move the jam time back by five minutes before checking which system is ahead.",
      "defense": "The first recorded spike may reflect a different clock or reporting delay. I’d align occurrence times with the equipment log before proposing a sequence, then ask RME what evidence supports a causal link.",
      "brief": "The reports arrived in sequence. Their clocks have yet to be reconciled.",
      "log": "The defect spike was reported around 11:45, followed by reports of gridlock and a divert jam. I’ll reconcile equipment and reporting times before proposing a causal sequence."
    }
  },
  {
    "day": 53,
    "reference": "S24 CPT",
    "title": "Earlier cutoffs",
    "stage": "Peak priorities and handoffs",
    "goal": "Reprioritize as facts change and hand off open risks with owners and checkpoints.",
    "clips": {
      "01": {
        "id": "M4-D53-A01",
        "voice": "V02",
        "text": "Fifteen minutes left for the earlier cutoffs. Keep the later lines draining while Pack and SLAM work through the first batch."
      },
      "02": {
        "id": "M4-D53-A02",
        "voice": "V04",
        "text": "I’ll confirm ownership of the earlier batch and keep visibility on the later lines."
      },
      "03": {
        "id": "M4-D53-A03",
        "voice": "V03",
        "text": "The SLAM completion feed trails Pack by four minutes."
      },
      "04": {
        "id": "M4-D53-A04",
        "voice": "V06",
        "text": "Ninety units remain with fifteen minutes left. We need six completions per minute on average."
      },
      "05": {
        "id": "M4-D53-A05",
        "voice": "V04",
        "text": "Can we call all packed units shipped?"
      },
      "06": {
        "id": "M4-D53-A06",
        "voice": "V01",
        "text": "Verify the required completion event before reporting them as cleared."
      },
      "07": {
        "id": "M4-D53-A07",
        "voice": "V03",
        "text": "Thirty units clear in the first five minutes."
      },
      "08": {
        "id": "M4-D53-A08",
        "voice": "V05",
        "text": "Sixty remain in ten minutes. Keep tracking six per minute and check the later queue."
      },
      "09": {
        "id": "M4-D53-A09",
        "voice": "V02",
        "text": "work down"
      }
    },
    "intent": "Assign ownership for the early batch and keep later lines draining.",
    "misread": "Stop every later line until the first batch is cleared.",
    "quickPrompt": "Use two clauses to make the sequence or condition explicit.",
    "quickSeconds": 5,
    "definition": "reduce a backlog through steady work",
    "vocabMode": "dictation",
    "radio": "Earlier batch first. Keep later lines moving.",
    "report": "We’ll prioritize the nearest cutoff while protecting the next departure window.",
    "supportModel": "The SLAM completion feed trails Pack by four minutes. Who can verify that this is resolved?",
    "bridge": "Ninety units remain with fifteen minutes left. Calculate the minimum average completion rate and identify the closing checkpoint.",
    "clarification": "Who has the most recent information?",
    "leadership": "Verify the required completion event before reporting them as cleared. Ninety units remain with fifteen minutes left. We need six completions per minute on average.",
    "pressureSeconds": 20,
    "challenge": {
      "aside": "I can live with a slightly untidy queue behind it. What I can’t have is everyone chasing the earlier cut and nobody in a position to tell me what we’ve just done to the next one.",
      "reading": "The earlier batch takes priority while the later queue still needs active oversight.",
      "alternative": "The next cutoff should get equal resources because its risk is less visible.",
      "other": "The later batch can be left unattended as long as its delay is described afterward.",
      "cue": "“Can live with” tolerates a limited cost. It does not remove the obligation to monitor downstream impact.",
      "cloze": "Can we ___ the earlier backlog steadily while keeping the later lines moving?",
      "near": "write off",
      "far": "carry over",
      "probe": "Which completion event counts toward the cutoff, and how far behind is that feed?",
      "detour": "How many items has Pack touched since the last SLAM refresh?",
      "objection": "Six units per minute sounds achievable. Why won’t you count Pack completions as cleared shipments?",
      "reply": "Count Pack completions now and adjust the total if a later SLAM scan fails.",
      "plan": "Increase the required pace above six because five minutes have elapsed, keeping all support on the early queue.",
      "defense": "Six per minute is the required pace. With SLAM reporting four minutes behind Pack, counting packed units as shipped could overstate clearance. I’d verify the qualifying event and keep someone watching the later queue.",
      "brief": "The first batch has priority. Keep an owner on the later lines while checking SLAM completions.",
      "log": "The earlier batch has fifteen minutes remaining. I’ll confirm who owns completion checks at Pack and SLAM while assigning someone to monitor the later lines for emerging cutoff risks."
    }
  },
  {
    "day": 54,
    "reference": "S33 S45",
    "title": "Upstream and downstream recovery",
    "stage": "Peak priorities and handoffs",
    "goal": "Reprioritize as facts change and hand off open risks with owners and checkpoints.",
    "clips": {
      "01": {
        "id": "M4-D54-A01",
        "voice": "V06",
        "text": "We’ve had back-to-back jams on the ship sorter, a collector belt alert and a request to raise Induct. Can you reconcile those updates?"
      },
      "02": {
        "id": "M4-D54-A02",
        "voice": "V03",
        "text": "I’ll verify which paths are moving before committing to a higher rate."
      },
      "03": {
        "id": "M4-D54-A03",
        "voice": "V02",
        "text": "The singulator is moving again while the collector alert remains active."
      },
      "04": {
        "id": "M4-D54-A04",
        "voice": "V05",
        "text": "Two sorter jams cleared. One downstream alert is still open."
      },
      "05": {
        "id": "M4-D54-A05",
        "voice": "V01",
        "text": "Does “we’re rolling” cover the whole path?"
      },
      "06": {
        "id": "M4-D54-A06",
        "voice": "V04",
        "text": "It confirms movement at the reported point only. I’ll check downstream."
      },
      "07": {
        "id": "M4-D54-A07",
        "voice": "V05",
        "text": "Ship Dock reports a growing queue."
      },
      "08": {
        "id": "M4-D54-A08",
        "voice": "V01",
        "text": "Flag the downstream constraint and reassess the rate request with Flow."
      },
      "09": {
        "id": "M4-D54-A09",
        "voice": "V06",
        "text": "back up"
      }
    },
    "intent": "Verify that the paths are moving before raising Induct.",
    "misread": "Increase Induct as soon as two sorter jams clear.",
    "quickPrompt": "Confirm the instruction and tell the caller how you will verify it.",
    "quickSeconds": 5,
    "definition": "accumulate behind a blockage or delay",
    "vocabMode": "select",
    "radio": "Verifying downstream flow before ramp-up.",
    "report": "An increase at Induct depends on confirmed downstream capacity.",
    "supportModel": "The singulator is moving again while the collector alert remains active. Can we check for the same issue at the next interval?",
    "bridge": "Two jams cleared and one collector alert is still open. What would you verify before committing to a rate increase?",
    "clarification": "What do we still need to verify?",
    "leadership": "It confirms movement at the reported point only. I’ll check downstream. Two sorter jams cleared. One downstream alert is still open.",
    "pressureSeconds": 20,
    "challenge": {
      "aside": "When they said “we’re rolling,” I took that to mean the sorter. If somebody’s heard the same from the far end, that rather changes what I’m prepared to sign off on.",
      "reading": "Movement at one point is acknowledged while the proposed rate depends on downstream evidence.",
      "alternative": "The report from the sorter is enough to authorize a trial increase throughout the path.",
      "other": "The collector alarm establishes that every downstream segment has stopped.",
      "cue": "“If somebody’s heard” makes authorization contingent on a second source with wider scope.",
      "cloze": "If output stalls while work keeps arriving, the queue could ___ all the way to the singulator.",
      "near": "run down",
      "far": "clear out",
      "probe": "Which downstream points have confirmed movement since the collector alarm appeared?",
      "detour": "At what time did the two earlier sorter jams clear?",
      "objection": "Two jams cleared and the singulator is moving. What specific risk would justify holding off on a rate increase?",
      "reply": "I’d take “rolling” as a path-wide release unless someone reports a second stop.",
      "plan": "Raise Induct for a short trial because the sorter is moving and reassess the Ship Dock queue afterward.",
      "defense": "Clearing two jams restores movement at the sorter. An open collector alert could mean more input simply builds a downstream queue. I’d ask Flow to verify end-to-end clearance before raising the rate.",
      "brief": "The sorter is moving. A separate downstream alert still needs verification.",
      "log": "Two sorter jams and a collector alert have been reported. I’ll verify movement across the entire path with Flow before authorizing any increase in the Induct rate."
    }
  },
  {
    "day": 55,
    "reference": "SW3 BREAK",
    "title": "Break checkpoints",
    "stage": "Peak priorities and handoffs",
    "goal": "Reprioritize as facts change and hand off open risks with owners and checkpoints.",
    "clips": {
      "01": {
        "id": "M4-D55-A01",
        "voice": "V05",
        "text": "Break starts in thirty minutes. We need named coverage, a plan for late returns and someone watching both jackpots."
      },
      "02": {
        "id": "M4-D55-A02",
        "voice": "V04",
        "text": "I’ll confirm the roster, assign the checks and flag any gaps before break."
      },
      "03": {
        "id": "M4-D55-A03",
        "voice": "V01",
        "text": "The break roster assigns one person to two distant checkpoints."
      },
      "04": {
        "id": "M4-D55-A04",
        "voice": "V02",
        "text": "Four of twenty indirects are scheduled for direct coverage in this exercise. One checkpoint still needs an owner."
      },
      "05": {
        "id": "M4-D55-A05",
        "voice": "V01",
        "text": "Can the same person watch both locations?"
      },
      "06": {
        "id": "M4-D55-A06",
        "voice": "V03",
        "text": "Let’s assign separate owners if one person can’t see both areas."
      },
      "07": {
        "id": "M4-D55-A07",
        "voice": "V06",
        "text": "One relief associate returns fifteen minutes late."
      },
      "08": {
        "id": "M4-D55-A08",
        "voice": "V03",
        "text": "Extend confirmed coverage by agreement and update the return plan."
      },
      "09": {
        "id": "M4-D55-A09",
        "voice": "V06",
        "text": "stagger"
      }
    },
    "intent": "Name relief, plan for late returns and assign both jackpot checks.",
    "misread": "Treat a roster count as sufficient even when a checkpoint has no owner.",
    "quickPrompt": "Give the next shift a brief update it can act on.",
    "quickSeconds": 5,
    "definition": "schedule groups to start at different times",
    "vocabMode": "select",
    "radio": "Confirming names and jackpot coverage.",
    "report": "We’re validating individual assignments and contingencies for late returns.",
    "supportModel": "The break roster assigns one person to two distant checkpoints. What should the next shift verify first?",
    "bridge": "Twenty indirects, 20% assigned to direct coverage, one checkpoint has no owner. Calculate coverage and name the outstanding action.",
    "clarification": "Can you share the original report?",
    "leadership": "Let’s assign separate owners if one person can’t see both areas. Four of twenty indirects are scheduled for direct coverage in this exercise. One checkpoint still needs an owner.",
    "pressureSeconds": 20,
    "challenge": {
      "aside": "I’m not asking you to double up on everything. I just want to be sure the name that looks so reassuring in both boxes can actually see what’s going on in both places.",
      "reading": "The apparent overlap needs a practical check of simultaneous coverage.",
      "alternative": "Each checkpoint must have two people regardless of visibility.",
      "other": "The same name satisfies both assignments provided the person is reachable by radio.",
      "cue": "“Looks so reassuring” expresses skepticism about paper coverage. The test is what one person can observe in practice.",
      "cloze": "Could we ___ returns by five minutes so each relief person is back before the next one leaves?",
      "near": "synchronize",
      "far": "bring forward",
      "probe": "Can the named person see both checkpoints at the same time, and who covers a late return?",
      "detour": "How many indirects are on the schedule before the relief assignments begin?",
      "objection": "Why ask for names when twenty percent of twenty people have already been set aside for direct coverage?",
      "reply": "One person can take both if they agree to alternate between the two points.",
      "plan": "Shift the missing associate’s coverage to the double-booked person until the late return.",
      "defense": "Twenty percent gives four people assigned to direct coverage. It says little about who can see both checkpoints or take a late return. I’d confirm names, sightlines and a backup before break.",
      "brief": "You can name relief associates, but the break plan needs a backup for a late return.",
      "log": "Break begins in thirty minutes. I’ll confirm named owners for both jackpot checks and establish a backup for late returns before the first group leaves the floor."
    }
  },
  {
    "day": 56,
    "reference": "SW3 JACKPOT",
    "title": "Rolling divert threshold",
    "stage": "Peak priorities and handoffs",
    "goal": "Reprioritize as facts change and hand off open risks with owners and checkpoints.",
    "clips": {
      "01": {
        "id": "M4-D56-A01",
        "voice": "V04",
        "text": "One divert logged six containers in five minutes, another logged five, and the lower jackpot is building up. Which one crossed the exercise threshold?"
      },
      "02": {
        "id": "M4-D56-A02",
        "voice": "V06",
        "text": "Six crossed the threshold. Five was right at it. I’ll flag the buildup too."
      },
      "03": {
        "id": "M4-D56-A03",
        "voice": "V02",
        "text": "A stale counter retains events outside the rolling window."
      },
      "04": {
        "id": "M4-D56-A04",
        "voice": "V03",
        "text": "Six appeared in the first view, but one event was older than five minutes."
      },
      "05": {
        "id": "M4-D56-A05",
        "voice": "V05",
        "text": "Should we leave the alert in the summary?"
      },
      "06": {
        "id": "M4-D56-A06",
        "voice": "V02",
        "text": "Document the initial alert and the corrected count of five."
      },
      "07": {
        "id": "M4-D56-A07",
        "voice": "V05",
        "text": "A fresh container arrives before any others age out."
      },
      "08": {
        "id": "M4-D56-A08",
        "voice": "V01",
        "text": "The live count is six again. Notify the assigned lead with the new timestamp."
      },
      "09": {
        "id": "M4-D56-A09",
        "voice": "V04",
        "text": "build up"
      }
    },
    "intent": "Separate six from exactly five and report the lower jackpot buildup.",
    "misread": "Treat both diverts as above the threshold.",
    "quickPrompt": "Name what you can do now and the limit of your commitment.",
    "quickSeconds": 5,
    "definition": "increase gradually as more arrives",
    "vocabMode": "select",
    "vocabOptions": [
      "expire",
      "build up",
      "unassign",
      "keep up"
    ],
    "radio": "Six crossed. Five didn’t.",
    "report": "Only the first divert exceeded the specified five-minute trigger.",
    "supportModel": "A stale counter retains events outside the rolling window. What record can we use to verify this?",
    "bridge": "Six events appeared on screen, but one was older than five minutes. Recalculate and compare with a strict above-five rule.",
    "bridgeNote": "After excluding the older event, five remain in the window. Exactly five does not exceed the threshold.",
    "clarification": "What’s the latest confirmed update?",
    "leadership": "Document the initial alert and the corrected count of five. Six appeared in the first view, but one event was older than five minutes.",
    "pressureSeconds": 20,
    "challenge": {
      "aside": "I’m not questioning what you saw when you rang it in. I’m asking whether you’d still get six if you ran the five-minute window from where we’re standing now.",
      "reading": "A valid earlier alert can cease to meet the trigger as the window moves.",
      "alternative": "The lead wants the first report withdrawn because a later count is lower.",
      "other": "The six events remain eligible until the next fixed five-minute reporting period.",
      "cue": "“Still” tests persistence at a new cutoff. A rolling window can lose an event without changing history.",
      "cloze": "Without an outlet, containers will ___ behind the divert faster than they can be cleared.",
      "near": "level off",
      "far": "spread out",
      "probe": "Which timestamps are inside the five minutes ending now, and when will the oldest leave?",
      "detour": "How many containers have arrived since the beginning of the shift?",
      "objection": "If the corrected count falls to five, should the initial alert disappear from the shift record?",
      "reply": "Remove the original alert once the corrected window is available to keep the summary consistent.",
      "plan": "Keep the earlier correction of five until the next fixed interval even though another event just arrived.",
      "defense": "The initial six explain why the alert was raised. One event then fell outside the window, leaving five at the threshold. I’d retain both timestamps so the next lead can reconstruct the change.",
      "brief": "The exercise trigger is strictly more than five events in a rolling five-minute window.",
      "log": "The first divert recorded six events in five minutes, exceeding the exercise threshold. The second recorded exactly five. I’ll verify the rolling counts and report the lower jackpot buildup separately."
    }
  },
  {
    "day": 57,
    "reference": "S35 S28",
    "title": "Capacity through break",
    "stage": "Peak priorities and handoffs",
    "goal": "Reprioritize as facts change and hand off open risks with owners and checkpoints.",
    "clips": {
      "01": {
        "id": "M4-D57-A01",
        "voice": "V03",
        "text": "We’re tracking twenty-three ninety-two trays without full Sort staffing. Senior leaders want to know whether we can sustain it through break."
      },
      "02": {
        "id": "M4-D57-A02",
        "voice": "V02",
        "text": "I’ll check coverage by wall, recent recirc and the break plan before forecasting capacity."
      },
      "03": {
        "id": "M4-D57-A03",
        "voice": "V06",
        "text": "The wall list includes a station that is unavailable for break coverage."
      },
      "04": {
        "id": "M4-D57-A04",
        "voice": "V05",
        "text": "Two of eighteen walls have coverage gaps despite a stable overall rate."
      },
      "05": {
        "id": "M4-D57-A05",
        "voice": "V01",
        "text": "Can we promise the same output next period?"
      },
      "06": {
        "id": "M4-D57-A06",
        "voice": "V04",
        "text": "I’d give a conditional forecast tied to confirmed replacements."
      },
      "07": {
        "id": "M4-D57-A07",
        "voice": "V06",
        "text": "A floater is reassigned to another department."
      },
      "08": {
        "id": "M4-D57-A08",
        "voice": "V01",
        "text": "Recalculate coverage and identify which assumption changed."
      },
      "09": {
        "id": "M4-D57-A09",
        "voice": "V04",
        "text": "sustain"
      }
    },
    "intent": "Check staffing by wall before forecasting sustained output.",
    "misread": "Use the current tray total as proof of capacity through break.",
    "quickPrompt": "Acknowledge the request and name the confirmation you still need.",
    "quickSeconds": 5,
    "definition": "maintain a rate or condition over time",
    "vocabMode": "recall",
    "radio": "Forecast pending break coverage.",
    "report": "A sustainable output estimate requires confirmed staffing and current recirc by wall.",
    "supportModel": "The wall list includes a station that is unavailable for break coverage. When did you first notice this?",
    "bridge": "Two of eighteen walls lack full coverage although the overall rate is stable. What additional evidence could support a forecast?",
    "clarification": "Which record are you looking at?",
    "leadership": "I’d give a conditional forecast tied to confirmed replacements. Two of eighteen walls have coverage gaps despite a stable overall rate.",
    "pressureSeconds": 20,
    "challenge": {
      "aside": "I’m being asked for something firmer than “so far, so good.” I can defend that as a description of the last period. I’m less sure I can sell it as a promise about the next one.",
      "reading": "The present rate is credible, but extending it through break requires staffing assumptions.",
      "alternative": "The current rate is in doubt because the lead has been asked for a firmer figure.",
      "other": "The lead intends to commit to current output using the most recent period alone.",
      "cue": "The contrast between “description” and “promise” separates a measured result from a forecast.",
      "cloze": "Can we ___ the current pace without any drop throughout break if two relief positions are still open?",
      "near": "regain",
      "far": "reach",
      "probe": "Which active walls have confirmed break replacements after excluding the unavailable station?",
      "detour": "How close was the building-wide rate to plan before the break schedule changed?",
      "objection": "If sixteen of eighteen walls are fully covered, why can’t you promise the same output for one more period?",
      "reply": "Use the current stable rate as the commitment and only update it if a replacement falls through.",
      "plan": "Keep the original forecast because the floater’s reassignment has yet to affect the observed rate.",
      "defense": "Sixteen covered walls help explain current performance. Break changes the available skill mix and the distribution of work. I’d offer a conditional forecast based on confirmed relief and recent wall-level recirc.",
      "brief": "Two walls have partial coverage. The total rate held during the last interval.",
      "log": "The current tray count is 2,392 with partial Sort staffing. I’ll review break coverage and recent recirc by wall before estimating whether the current pace is sustainable."
    }
  },
  {
    "day": 58,
    "reference": "S36 CODING",
    "title": "Roster versus on-floor staffing",
    "stage": "Peak priorities and handoffs",
    "goal": "Reprioritize as facts change and hand off open risks with owners and checkpoints.",
    "clips": {
      "01": {
        "id": "M4-D58-A01",
        "voice": "V01",
        "text": "SCC shows five in Problem Solve, only three are coded there and one person is headed to Ship Dock. How many are actually working in PS?"
      },
      "02": {
        "id": "M4-D58-A02",
        "voice": "V04",
        "text": "I’ll reconcile the roster, time codes and physical locations before giving a count."
      },
      "03": {
        "id": "M4-D58-A03",
        "voice": "V02",
        "text": "A transfer appears in staffing before the coding update posts."
      },
      "04": {
        "id": "M4-D58-A04",
        "voice": "V06",
        "text": "Five are listed and three coded. The difference is two records, not necessarily two missing people."
      },
      "05": {
        "id": "M4-D58-A05",
        "voice": "V03",
        "text": "Should we correct both codes immediately?"
      },
      "06": {
        "id": "M4-D58-A06",
        "voice": "V02",
        "text": "Verify actual work and time windows before requesting corrections."
      },
      "07": {
        "id": "M4-D58-A07",
        "voice": "V05",
        "text": "The person headed to Ship Dock was never on the PS list."
      },
      "08": {
        "id": "M4-D58-A08",
        "voice": "V03",
        "text": "Exclude that transfer from the explanation and verify the two unmatched records."
      },
      "09": {
        "id": "M4-D58-A09",
        "voice": "V05",
        "text": "reconcile"
      }
    },
    "intent": "Reconcile roster, time codes and physical locations.",
    "misread": "Use the roster count as the number physically in Problem Solve.",
    "quickPrompt": "Use two clauses to make the sequence or condition explicit.",
    "quickSeconds": 5,
    "definition": "compare records and resolve inconsistencies",
    "vocabMode": "select",
    "radio": "Checking roster, codes and locations.",
    "report": "We’ll establish actual PS staffing by reconciling three independent records.",
    "supportModel": "A transfer appears in staffing before the coding update posts. What have we actually confirmed about the cause?",
    "bridge": "Five listed in SCC, three coded. Quantify the discrepancy and state what it can and cannot establish.",
    "clarification": "Can you confirm the timing?",
    "leadership": "Verify actual work and time windows before requesting corrections. Five are listed and three coded. The difference is two records, not necessarily two missing people.",
    "pressureSeconds": 20,
    "challenge": {
      "aside": "It would be tempting to knock one off for the transfer and call the other one a coding delay. I’d feel a lot happier about that if I knew who was in the five to begin with.",
      "reading": "The transfer cannot explain part of the discrepancy until roster membership is established.",
      "alternative": "The lead has provisionally settled on one transfer and one coding delay.",
      "other": "Three coded people are the only ones who can currently be counted as present.",
      "cue": "“It would be tempting” introduces an appealing hypothesis. The missing membership check prevents treating it as fact.",
      "cloze": "We need to ___ the three records against actual assignments before we amend any time codes.",
      "near": "combine",
      "far": "archive",
      "probe": "Can we match the five roster IDs to the three codes and the transfer’s effective time?",
      "detour": "When did Ship Dock last request an extra associate from any department?",
      "objection": "If two records are unmatched, what prevents you from reporting a two-person attendance gap?",
      "reply": "Correct one code for the transfer immediately and investigate the second mismatch separately.",
      "plan": "Remove one from the five to account for the person headed to Ship Dock and check the remaining mismatch.",
      "defense": "Five listed against three coded leaves two unmatched records. A transfer or coding lag might explain either. I’d verify individual IDs, time windows and physical assignments before describing an attendance problem.",
      "brief": "You have the roster, the coding report and access to the floor leads. Membership of the group needs checking.",
      "log": "SCC lists five people in Problem Solve while three are coded there. I’ll match the roster to physical assignments and transfer records before issuing an on-floor count."
    }
  },
  {
    "day": 59,
    "reference": "S27 S15B",
    "title": "Staffing versus flow restriction",
    "stage": "Peak priorities and handoffs",
    "goal": "Reprioritize as facts change and hand off open risks with owners and checkpoints.",
    "clips": {
      "01": {
        "id": "M4-D59-A01",
        "voice": "V04",
        "text": "The quads are free on one line, wall twenty-one is waiting on merge clearance and seven needs help filling chutes. Where would support make a difference?"
      },
      "02": {
        "id": "M4-D59-A02",
        "voice": "V06",
        "text": "I’d confirm the quads are clear and send available help to seven while checking the merge at twenty-one."
      },
      "03": {
        "id": "M4-D59-A03",
        "voice": "V03",
        "text": "The merge queue blocks tray clearance even with a fully staffed wall."
      },
      "04": {
        "id": "M4-D59-A04",
        "voice": "V02",
        "text": "Seven has a labor gap. Twenty-one has a flow constraint. One staffing move won’t resolve both."
      },
      "05": {
        "id": "M4-D59-A05",
        "voice": "V05",
        "text": "Can you explain why seven gets help first?"
      },
      "06": {
        "id": "M4-D59-A06",
        "voice": "V01",
        "text": "Extra hands can help fill seven. At twenty-one we need to understand the blocked flow."
      },
      "07": {
        "id": "M4-D59-A07",
        "voice": "V06",
        "text": "The quads’ home line receives new work and seven still needs support."
      },
      "08": {
        "id": "M4-D59-A08",
        "voice": "V05",
        "text": "Restore home-line coverage, request a floater for seven and keep the merge follow-up open."
      },
      "09": {
        "id": "M4-D59-A09",
        "voice": "V04",
        "text": "free up"
      }
    },
    "intent": "Send available support to the labor gap and verify the merge constraint separately.",
    "misread": "Send the quads to the saturated merge and assume that fixes both gaps.",
    "quickPrompt": "Confirm the instruction and tell the caller how you will verify it.",
    "quickSeconds": 5,
    "definition": "make people or capacity available",
    "vocabMode": "dictation",
    "radio": "Help seven. Check the merge at twenty-one.",
    "report": "We’re matching available labor to the wall where staffing is the constraint.",
    "supportModel": "The merge queue blocks tray clearance even with a fully staffed wall. Can we cross-check this against another source?",
    "bridge": "Wall 7 needs labor and wall 21 needs merge space. Give different next steps for the two blockers.",
    "clarification": "Who has the most recent information?",
    "leadership": "Extra hands can help fill seven. At twenty-one we need to understand the blocked flow. Seven has a labor gap. Twenty-one has a flow constraint. One staffing move won’t resolve both.",
    "pressureSeconds": 20,
    "challenge": {
      "aside": "I’d rather not borrow a pair of hands just to have them standing in a different queue. If you do move the quads, what would bring them straight back?",
      "reading": "Move help where labor can change output and define a recall condition for the home line.",
      "alternative": "The blocked merge should get the available people because its queue is longest.",
      "other": "Once support reaches seven, its local lead decides when the quads can return.",
      "cue": "The metaphor “standing in a different queue” questions the benefit of adding labor to a constrained path. The last question requires a recall trigger.",
      "cloze": "Can we ___ two people for wall seven once their home line has drained?",
      "near": "tie up",
      "far": "call back",
      "probe": "Does the merge clear faster when extra people arrive, or is downstream space still the constraint?",
      "detour": "Which of the two queues has more trays in it right now?",
      "objection": "Why does seven get the labor if twenty-one has the more visible queue?",
      "reply": "Seven is closer to the available quads, so we can move them there until the end of the period.",
      "plan": "Leave the quads on seven until its backlog clears and use the requested floater on their home line.",
      "defense": "Additional people can fill chutes at seven, whereas the queue at twenty-one depends on downstream space. I’d send available help to seven with a recall condition and ask Flow to verify merge clearance.",
      "brief": "The quads must return if work reaches their home line. Seven has a labor gap, while 21 is waiting for space.",
      "log": "I’ll offer the quads to wall seven once their home line is clear and recall them if work returns. Wall twenty-one requires a separate check of downstream merge space."
    }
  },
  {
    "day": 60,
    "reference": "PEAK FINAL",
    "title": "Peak handoff",
    "stage": "Peak priorities and handoffs",
    "goal": "Reprioritize as facts change and hand off open risks with owners and checkpoints.",
    "clips": {
      "01": {
        "id": "M4-D60-A01",
        "voice": "V05",
        "text": "Before handoff, reconcile the volume miss, the open repair, the coaching deadline and the change in staffing. What can the next lead rely on?"
      },
      "02": {
        "id": "M4-D60-A02",
        "voice": "V02",
        "text": "I’ll separate verified results from open risks and name an owner and next check for each."
      },
      "03": {
        "id": "M4-D60-A03",
        "voice": "V01",
        "text": "The repair ticket says complete, but the station hasn’t passed a live production check."
      },
      "04": {
        "id": "M4-D60-A04",
        "voice": "V03",
        "text": "We processed twelve thousand six hundred against thirteen thousand. The four-hundred-unit gap remains under review."
      },
      "05": {
        "id": "M4-D60-A05",
        "voice": "V02",
        "text": "Can I tell leadership everything is closed except volume?"
      },
      "06": {
        "id": "M4-D60-A06",
        "voice": "V06",
        "text": "Keep the live check and coaching confirmation open. Include the staffing change in the handoff."
      },
      "07": {
        "id": "M4-D60-A07",
        "voice": "V03",
        "text": "A trained replacement arrives, coaching is confirmed and the station fails its live check."
      },
      "08": {
        "id": "M4-D60-A08",
        "voice": "V04",
        "text": "Confirm the replacement, close coaching, escalate the failed check to RME and hand off the volume investigation with a review time."
      },
      "09": {
        "id": "M4-D60-A09",
        "voice": "V01",
        "text": "hand off"
      }
    },
    "intent": "Separate verified results from open risks and assign follow-up.",
    "misread": "Close the repair based on the ticket while leaving the failed live test out.",
    "quickPrompt": "Give the next shift a brief update it can act on.",
    "quickSeconds": 5,
    "definition": "transfer responsibility and useful context to the next owner",
    "vocabMode": "select",
    "radio": "Handoff by owner and next check.",
    "report": "The next shift will receive confirmed results and a separate list of unresolved items.",
    "supportModel": "The repair ticket says complete, but the station hasn’t passed a live production check. When was the last reliable reading?",
    "bridge": "12,600 actual against 13,000, cause under review. Calculate the gap and name what the next lead should verify.",
    "clarification": "What do we still need to verify?",
    "leadership": "Keep the live check and coaching confirmation open. Include the staffing change in the handoff. We processed twelve thousand six hundred against thirteen thousand. The four-hundred-unit gap remains under review.",
    "pressureSeconds": 20,
    "challenge": {
      "aside": "The outgoing lead is keen to call this a clean handoff. I’m happy to put my name to that if it means every loose end has an owner. If it means every issue has gone away, we’re having two different conversations.",
      "reading": "The speaker accepts a transfer of accountability while challenging a claim of full resolution.",
      "alternative": "The speaker is prepared to close the shift only when all open investigations are resolved.",
      "other": "Assigning owners would allow all outstanding issues to be recorded as complete.",
      "cue": "The two uses of “clean” distinguish the quality of a handoff from the status of its contents.",
      "cloze": "Before leaving, can you ___ the remaining investigation to the incoming lead and agree on a review time?",
      "near": "wrap up",
      "far": "sign off on",
      "probe": "What did the live production check establish, and who can verify the other open items separately?",
      "detour": "Which ticket was marked complete most recently in the outgoing report?",
      "objection": "I have room for one line in the executive summary. Why not simply say “all closed except volume”?",
      "reply": "Confirm the repair on the ticket, then keep only the volume and coaching items open pending the next update.",
      "plan": "Transfer the failed check as a routine follow-up under the closed repair and make volume the only open escalation.",
      "defense": "We missed plan by four hundred units, and the repair ticket still lacks a successful live check. I’d name owners for both investigations and keep coaching and staffing visible until each is confirmed.",
      "brief": "The repair needs a live check. The replacement and coaching are pending separate confirmations. Volume is under review.",
      "log": "The outgoing handoff will distinguish verified results from open investigations. I’ll assign an owner and review time to each outstanding issue and confirm the status of staffing, coaching and the repair individually."
    }
  }
];
