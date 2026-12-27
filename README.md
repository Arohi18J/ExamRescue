# ExamRescue

**Live app:** https://examrescue-ashen.vercel.app

**An AI teacher and study planner for Class 10 board exams, for students who are running out of time.**

![The AI teacher solving an exam question by hand](docs/lesson.png)

## The problem

In 2024, **22.17 lakh Class 10 students in India failed their board exams** ([Education Ministry figures, reported by Business Standard](https://www.business-standard.com/india-news/centre-recommends-7-states-to-adopt-common-board-after-poor-exam-outcomes-125061801387_1.html)).

Often the trouble starts years earlier. In a 2023 survey of rural India, only **43.3% of 14 to 18 year olds could divide a 3-digit number by a 1-digit number** ([ASER 2023](https://asercentre.org/wp-content/uploads/2022/12/ASER-2023-Main-Findings_Jan-16-2024-1.pdf)). A student who is unsure about minus signs can't solve a quadratic equation, however many times the chapter is explained.

Weak students get stuck in four places, and most study apps help with none of them:

| What the student feels | What usually happens | What ExamRescue does |
| --- | --- | --- |
| "I don't know where to start." | A timetable that treats all chapters the same | Shows the pass line, and the few chapters that could get them there first |
| "I don't know why I got it wrong." | The right answer is shown, and the app moves on | An agent asks tiny questions until it finds the missing idea |
| "I forgot the basics." | The same chapter is explained again | Teaches that idea in about two minutes, then goes back to the chapter |
| "I'm scared of being wrong." | A red cross and a low score | A second try in practice, kind words, and a plan that changes instead of failing |

## What it does

Pick your board and subject. Nine subjects are ready: **CBSE Maths and Science**, and **Maharashtra SSC Maths 1, Maths 2, Science 1, Science 2, English, Hindi and Marathi**.

1. **Plans your days.** Say when you want to finish and how long you can study. Chapters that give the most marks for your time come first.
2. **Teaches by hand and voice.** The AI teacher writes each step on a notebook page while she explains it aloud. All 77 chapters start with the main idea in about two minutes. In Maths and Science, 225 more short lessons then teach the rest of the chapter, one topic at a time, with ticks for what is done. Hindi is taught in Hindi, and Marathi in Marathi.
3. **Helps you remember.** Each chapter has a short card to learn by heart, and its drawings explained part by part, with how to draw them.
4. **Shows how to write answers.** 763 solved questions of every board type: one-mark, short, long, give reasons, differences, proofs, diagrams, activities, case studies, assertion and reason, passages, letters, essays and grammar. Each shows how to write it, where every mark comes from, and why, in easy words.
5. **Shows what the board really asks.** 527 of those questions carry the years in which the board asked them, or something very like them. *Questions and answers* is one click from every main page, even without a plan. It lists a whole subject, the most asked first, and a tap on a question shows its answer. You can search it or pick a chapter. The Maharashtra years cover 2019 to 2026.
6. **Marks your handwriting.** Take a photo of your answer. The AI compares it with the model answer and says what is missing. In a language paper it also shows a grammar or spelling mistake and corrects it.
7. **Gives practice papers.** Two for each Maths and Science subject and one for each language, with the board's pattern, marks and time. The result goes into your plan.
8. **Answers doubts live.** Tap *I don't get this* or ask anything. The AI writes a new lesson on the spot, in English, Hindi or Marathi.
9. **Finds what is blocking a student.** After a bad quiz, the agent looks at the wrong picks, asks up to three tiny questions, and names the older idea that is missing. Twenty-one short lessons on basics are ready, like minus signs, fractions, finding x and tenses.
10. **Lets the student explain.** Chintu, a confused AI classmate, believes a common mistake. The student has to say why it's wrong, by typing or speaking. The agent judges the reason, asks back about what is missing, and opens a short lesson if the student is stuck too.
11. **Tests and replans.** Four quick questions per chapter, with a second try. Do badly and the agent rethinks the plan and says why.

**Have your own past papers?** Upload them, for these or any other subject. The agent finds the topics, builds a plan from them and writes practice questions on those topics.

![An answer, marked line by line](docs/answer.png)

![The most asked questions, with their years](docs/asked.png)

![A Hindi grammar lesson, taught in Hindi](docs/hindi.png)

![The study plan](docs/plan.png)

![Explaining an idea to Chintu](docs/chintu.png)

![The agent finds the older idea that blocks a student](docs/coach.png)

## How the AI agent helps

A chatbot waits for a good question. A weak student often can't ask one, because they don't know what they don't know. So the agent takes the first step. It gets a goal and tools, picks the next tool itself, reads the result, and decides again until the goal is met.

**Example: a student fails Quadratic equations**

1. **Looks.** The agent reads what the student picked. They chose -3 and -4 where the answer was 3 and 4.
2. **Guesses.** Perhaps the minus signs are the problem, not the chapter.
3. **Tests the guess.** It writes one tiny question, such as (-5) × (-5). Code checks the sum, and a second AI call answers it blind before the student sees it.
4. **Decides.** If the student gets it wrong the way it expected, it names the gap. If they get it right, it drops that guess and tries another.
5. **Acts.** It opens the short lesson on plus and minus signs, or writes a new one if none fits. Then the student tries the chapter questions again.
6. **Replans.** A planning agent has already given the chapter more time, and says why.

| Goal | Tools it can choose from |
| --- | --- |
| Find what blocks a student | `calculate`, `ask_student`, `name_gap` |
| Check real understanding, as Chintu | `calculate`, `open_with_mistake`, `ask_back`, `understood`, `study_together` |
| Teach a doubt | `calculate`, `write_board` |
| Replan | `preview_plan`, `adjust_topics`, `finish` |
| Mark an answer | `submit_marks`, refused until every line is judged |
| Write new questions | `save_lesson`, `save_questions`, `finish` |
| Map your own papers | `list_documents`, `read_document`, `search_documents`, `save_topics`, `save_questions`, `finish` |

What keeps it honest:

- **Wrong sums never reach the page.** `write_board` works out every sum in code and sends the lesson back if one is false.
- **A second AI reads each lesson first.** It answers the check question without knowing the marked answer. If it disagrees, the lesson is rewritten. If doubt remains, the student is told.
- **Code does the planning maths.** Marks and time are calculated in `lib/planner.ts`. The AI can only change priorities, and plans that give up too many marks are refused.
- **Quotes are checked.** A past question that isn't in the uploaded paper is rejected. A grammar mistake is only shown if the student really wrote those words.
- **It fails safely.** The lessons, voices, solved answers, practice papers, plan and quizzes work with no AI at all. If the AI is busy, it switches models or waits and says so.

## Run it

You need [Node.js](https://nodejs.org) 20.9 or later.

**Easiest:** double-click `start-windows.bat` or `start-mac.command`. The first start takes a few minutes. Then http://localhost:3000 opens by itself.

**Or in a terminal:**

```bash
npm install
npm run dev
```

To switch on the live AI, copy `.env.example` to `.env.local` and add a Gemini or Claude key.

## Deploy on Vercel

1. Import this repository in Vercel.
2. Add `GEMINI_API_KEY` or `ANTHROPIC_API_KEY` under Environment Variables.
3. Deploy.

A free Gemini key is enough for a demo. When we tested, it allowed 15 requests a minute on the main model, and there is a daily limit too. The site has a basic limit on requests per visitor. If your key is a paid one, set a spending limit on it.

## Test it

```bash
npm test
npm run typecheck
```

The tests check every lesson, solved answer and practice paper: marks add up, sums are true, drawings exist, no question repeats, and each recording matches its words. Every CBSE year shown in the app must also name the papers it came from, in `tests/evidence.json`.

## How it is built

Next.js, React, TypeScript and the AI SDK, with Gemini or Claude. No database and no accounts.

| File | What it holds |
| --- | --- |
| `lib/course/` | Lessons, solved answers, drawings, practice papers and voice timings |
| `lib/course/parts/` | The short lessons that teach the rest of each chapter |
| `lib/course/board/` | Questions from past papers, in our own words, with their years |
| `lib/coach.ts` | The agent that finds what blocks a student |
| `lib/chum.ts` | Chintu, the classmate who needs an explanation |
| `lib/teach.ts` | The live teacher |
| `lib/mark.ts` | The examiner that reads typed or photographed answers |
| `lib/agent.ts` | The planning agent |
| `lib/planner.ts` | Marks, time and scheduling |
| `components/Board.tsx` | The page that writes and talks |
| `public/voice/` | The recorded lessons |

## Limits

- **Past papers can't predict an exam.** The years show what the board has asked before, not what comes next.
- **We wrote the questions in our own words.** They are not copies of the papers. A year means a paper had that question or one very like it, often with other numbers or words.
- **The years have gaps.** CBSE held no Class 10 exam in 2021, and its 2022 papers covered half of the syllabus. We found few CBSE papers before 2022, and none for Science 2018 and 2020. The Maharashtra papers were scans: we read ten papers for each subject, from 2019 to 2026, and one of them, Algebra of September 2021, was only partly readable.
- **CBSE years were found by a text search** of the papers and their marking schemes. We looked at one match for each year, not at every match.
- Past board questions cover Maths and Science. English, Hindi and Marathi have questions in the board's style only.
- Paper patterns follow the 2026-27 CBSE sample papers and recent Maharashtra papers, as described online. Check them with your teacher.
- AI marking can be wrong. The student can change every tick. We tried it with typed answers and with pictures made in a handwriting font, not yet with pages from real notebooks.
- Lessons and answers were written with AI, then checked by a second AI and by code. **No teacher has reviewed them yet.** Use them with your textbook.
- **English, Hindi and Marathi teach the skills of the paper:** reading, grammar and writing. The lessons and poems of the textbook are not included, because they are under copyright. Practice passages are our own, and the poems are old ones. The paper patterns come from online descriptions: English and Marathi as first languages, Hindi as second or third language (Lokbharati).
- The recorded Marathi has a Hindi accent, because the voice was made for Hindi.
- The lessons cover the topics of each chapter, not every exercise. The three languages have the main lesson only.
- Chapter marks are estimates. CBSE publishes marks per unit, and we split them by chapter. Maharashtra marks come from recent papers.
- Exam dates come from news sites. Check your hall ticket.
- The pass line is 33% of the paper for CBSE and 35% for Maharashtra. Schools apply more rules, such as internal marks. The time to reach it is an estimate.
- We tested the gap finder with live AI on five made-up students, not in a classroom yet. It can guess wrong. If a student gets all three small questions right, the app says it is only a best guess.
- Chintu judges an explanation with AI, so he can accept a weak reason or doubt a good one. We tried him with live AI on three short made-up talks. Speaking works only in browsers with speech recognition, such as Chrome.
- Live lessons use your device's own voice. Some devices have no Hindi or Marathi voice, and then the teacher writes without speaking.
- Scanned PDFs have no text to read. Paste the questions instead.

ExamRescue is not connected with CBSE or the Maharashtra State Board.

## Privacy

Progress is saved only in the browser. Questions you ask, answers or photos you send for marking, and text from your papers go to the AI provider, so leave out anything private. So does what you tell Chintu. If you speak to him, your browser may send the sound to its own speech service. With a free Gemini key, Google may use them to improve its products, and people may review them.

## Credits

Voice made with [Kokoro](https://github.com/hexgrad/kokoro). Handwriting: Kalam, plus symbols based on Mansalva. Both fonts use the SIL Open Font License.
