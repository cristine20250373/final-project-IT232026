# Acceptance Criteria

### Feature: Bible Story Library & Reading
US1: Read a short Bible story
- AC1.1: Given I am on the Bible Stories page, when I click **Read Story** on a story card, then a pop-up opens showing the story title, Bible reference, introduction, story text, key characters, a KJV key verse, the lesson, and a reflection question.
- AC1.2: Given the story pop-up is open, when I click the ✕ button or the dark area outside the pop-up, then the pop-up closes and I see the story list again.
- AC1.3: Given I already completed a story, when I open it again, then the completion button shows "✅ Completed" instead of "Mark as Completed".

US2: Search for a story by keyword
- AC2.1: Given I am on the Bible Stories page, when I type "jonah" in the search bar, then I see only the stories that match, such as "Jonah and the Great Fish".
- AC2.2: Given I typed "jonah", when I type "JONAH" instead, then I see the same results.
- AC2.3: Given I am on the Bible Stories page, when I type "xyz" in the search bar, then I see "No stories match your search" instead of a blank page.

US3: Filter stories by category
- AC3.1: Given I am on the Bible Stories page, when I click **Old Testament**, then I see only Old Testament stories and the button is highlighted.
- AC3.2: Given I am on the Bible Stories page, when I click **Bible Heroes**, then I see only the stories of Moses, Joshua, David, Daniel, Esther, and Joseph.
- AC3.3: Given **Parables** is selected, when I type "jonah" in the search bar, then I see "No stories match your search".

### Feature: Quizzes & Rewards
US1: Take a quiz after reading a story
- AC1.1: Given I opened a story, when I click **Start Quiz**, then a quiz opens showing "Question 1 of N", a progress bar, and four answer choices.
- AC1.2: Given my Reading Mode is Little Explorer, Youth, or Scholar, when I start a quiz, then it has 3, 4, or 5 questions, in that order.
- AC1.3: Given I answered the last question, when I click **See Results**, then I see my score, the number of correct and incorrect answers, and a **Restart Quiz** button.

US2: See right away if my answer is correct
- AC2.1: Given a quiz question is shown, when I choose the correct answer, then it turns green and I see "Correct!" with a short explanation.
- AC2.2: Given a quiz question is shown, when I choose a wrong answer, then my choice turns red, the correct answer turns green, and I see "Not quite" with the correct answer and a short explanation.
- AC2.3: Given I already answered a question, when I click another choice, then nothing changes.

US3: Earn XP for finishing a story
- AC3.1: Given I have not completed a story, when I click **Mark as Completed**, then I see a "+20 XP" notification and my total XP on the Dashboard is 20 higher.
- AC3.2: Given I already completed a story, when I click the completion button again, then I see "You already earned XP for this story" and my XP does not change.

US4: Unlock badges for my achievements
- AC4.1: Given I have not completed any story, when I complete my first story, then I see an "Achievement unlocked: Story Starter" notification.
- AC4.2: Given I am on the Milestones page, when I look at the badges, then an unlocked badge shows its unlock date, and a locked badge is gray and shows its requirement.
- AC4.3: Given I have never scored 100% on a quiz, when I answer every question correctly, then the **Perfect Score** badge is unlocked.

### Feature: Progress & Daily Habit
US1: See my progress on a dashboard
- AC1.1: Given I open the Dashboard, when it loads, then I see my total XP, level name and number, streak, and completed stories out of 24.
- AC1.2: Given I completed a story, when I go back to the Dashboard, then my XP, completed story count, and level progress bar are updated.
- AC1.3: Given I refresh the page in the same browser, when the Dashboard loads, then my XP and completed stories are still there.

US2: Keep a daily streak
- AC2.1: Given I completed a story, a quiz, or the daily challenge today, when I open the Dashboard, then my streak shows at least 1 day.
- AC2.2: Given I did several activities today, when I check my streak, then today counts as one day only.
- AC2.3: Given I did no activity for a full day, when I open the Dashboard the next day, then my streak starts over.

US3: Save a story as a favorite
- AC3.1: Given I am on the Bible Stories page, when I click the 🤍 button on a story card, then the heart changes to ❤️ and the story appears on the My Favorites page.
- AC3.2: Given a story is in My Favorites, when I click its ❤️ button again, then it is removed from My Favorites.
- AC3.3: Given I have no favorites, when I open the My Favorites page, then I see a "No favorite stories yet" message.
