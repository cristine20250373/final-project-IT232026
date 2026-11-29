# AI Log

## Entry 1: [11/21/26]
- **User story:** US1: Search for a Bible story by keyword (Bible Story Library)
- **What I asked:** I gave Claude a full project description for an interactive Bible story website (HTML, CSS, JavaScript only, with a story library, search, quizzes, XP, badges, and a daily streak).
- **What the AI suggested:** A project with 3 files (`index.html`, `style.css`, `script.js`) and 24 Bible stories. The search bar filters story cards by title, reference, description, story text, and characters, and shows a "No stories match your search" message when nothing matches.
- **What I changed or rejected, and why:** I decided to drop the extra Wild Wonders project and continue only with the Bible project, which became Faith Quest. I also rejected the admin page and the leaderboard because my project is client-side only and has no backend.
- **How I tested it:** (fill in after testing) AC2.1: type "jonah" and check that only "Jonah and the Great Fish" shows. AC2.2: type "xyz" and check that "No stories match your search" shows. Result: ___
- **What I learned:** The search uses `.filter` to keep only the stories that match, and it converts the text to lowercase so "JONAH" and "jonah" work the same.

## Entry 2: [11/21/26]
- **User story:** US2: See right away if my quiz answer is correct (Story Quizzes)
- **What I asked:** I asked "is this really in our project 100%?" and then asked Claude to make the code "very connected" to my user stories.
- **What the AI suggested:** Claude told me that only 5 stories had quizzes and that answers had no explanation. It then changed `script.js` so all 24 stories have a quiz built from the story's own data (reference, characters, lesson, key verse), and every answer shows a short explanation. It ran a test on all 24 stories before publishing.
- **What I changed or rejected, and why:** I did not accept the first version because it did not match my user stories. I asked for the fix so the app matches what the document says. I kept the 5 hand-written quizzes first, and the generated ones for the rest.
- **How I tested it:** (fill in after testing) AC2.1: answer correctly and check for green and "Correct!" with an explanation. AC2.2: answer wrongly and check for red, the green correct answer, and "Not quite". Result: ___
- **What I learned:** The quiz questions are made by a function that picks 3 wrong answers from other stories and shuffles them with `shuffle()`.

## Entry 3: [11/28/26]
- **User story:** US3: Earn XP for finishing a story (XP Rewards)
- **What I asked:** I asked Claude to explain how the code works line by line, and how it stops the XP from being claimed twice.
- **What the AI suggested:** The function `completeStory()` checks if the story is already in `state.done`. If it is, it shows "You already earned XP for this story" and stops. Claude also changed the Completed button so it stays clickable and shows this notice instead of being disabled.
- **What I changed or rejected, and why:** I asked for the acceptance criteria to match the real behavior of the button, so the document says "shows an already earned notice" and not just that it is disabled.
- **How I tested it:** (fill in after testing) AC3.1: click **Mark as Completed** and check for "+20 XP" and the higher XP on the Dashboard. AC3.2: click it again and check that XP does not change. Result: ___
- **What I learned:** Progress is saved in `localStorage` as text with `JSON.stringify`, and loaded back with `JSON.parse`, so it stays after a refresh.

## Entry 4: [11/28/26]
- **User story:** Project scope (all user stories)
- **What I asked:** I asked Claude to change my project to follow my class proposal format, to remove the admin, and to explain who can access the website.
- **What the AI suggested:** Rename the project to Faith Quest, remove the Admin page and the leaderboard, add 3 reading modes (Little Explorer, Youth, Scholar), and add name validation (not empty, at least 2 characters, letters, numbers and spaces only).
- **What I changed or rejected, and why:** I chose to have no admin because a real admin needs a login and a backend, which is outside my scope. I also asked Claude to change my proposal's Problem Statement and Tech Stack so it only lists tools we really used (no Figma or GitHub, since we did not use them).
- **How I tested it:** (fill in after testing) Open the User Profile page, switch the three modes, and check the colors and quiz length change (3, 4, 5 questions). Type "A" and "Ana!" as the name and check for an error message. Result: ___
- **What I learned:** A theme can be switched with CSS variables and a `data-theme` attribute on the body, so one change updates the whole app.

## Entry 5: [11/29/26]
- **User story:** All user stories (documentation and content check)
- **What I asked:** I asked where the Bible content came from, and I asked Claude to write the User Stories, Acceptance Criteria, and README using my class templates, with only 2 criteria per story.
- **What the AI suggested:** Claude said it wrote the story summaries in its own words and the verses from memory (KJV, public domain), so I should check them against a real Bible. It then wrote the documents in the Given/When/Then format.
- **What I changed or rejected, and why:** I asked to shorten the criteria to 2 per story and to follow the template exactly. I removed the Figma and GitHub lines because I did not use them.
- **How I tested it:** (fill in after checking) Compare each verse and reference in the list of 24 stories with the KJV on a Bible website. Result: ___
- **What I learned:** An acceptance criterion must be something a classmate can test and mark as pass or fail.