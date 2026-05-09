const STORAGE_KEYS = {
  user: "superscore:user",
  attempts: "superscore:attempts",
  chat: "superscore:chat"
};

const routes = [
  { id: "dashboard", label: "Dashboard", icon: "S", title: "Today's SAT plan", eyebrow: "Command Center" },
  { id: "practice", label: "Practice", icon: "Q", title: "Question bank", eyebrow: "Practice" },
  { id: "quiz", label: "Quiz Lab", icon: "T", title: "Timed adaptive sets", eyebrow: "Quiz Lab" },
  { id: "analytics", label: "Analytics", icon: "%", title: "Score intelligence", eyebrow: "Analytics" },
  { id: "tutor", label: "Tutor", icon: "AI", title: "Ask Superscore AI", eyebrow: "Tutor" },
  { id: "resources", label: "Resources", icon: "Go", title: "Trusted prep sources", eyebrow: "Resources" },
  { id: "profile", label: "Profile", icon: "ID", title: "Profile and billing", eyebrow: "Account" }
];

const questionBank = [
  {
    id: "m-alg-01",
    domain: "Math",
    skill: "Linear equations",
    difficulty: "Foundations",
    prompt:
      "A streaming service charges a flat setup fee plus a monthly fee. The total cost for 4 months is $63, and the total cost for 10 months is $135. What is the monthly fee?",
    choices: ["$8", "$10", "$12", "$18"],
    answer: 2,
    explanation:
      "The cost increases by $135 - $63 = $72 over 10 - 4 = 6 months. The monthly fee is $72 / 6 = $12.",
    strategy: "When two totals are given, compare the change in cost to the change in time.",
    tags: ["algebra", "rates", "systems"],
    source: "Original Superscore practice"
  },
  {
    id: "m-adv-01",
    domain: "Math",
    skill: "Quadratics",
    difficulty: "Advanced",
    prompt:
      "The function f is defined by f(x) = x^2 - 6x + k, where k is a constant. If the minimum value of f is -5, what is k?",
    choices: ["-14", "-5", "4", "9"],
    answer: 2,
    explanation:
      "Complete the square: x^2 - 6x + k = (x - 3)^2 + k - 9. The minimum is k - 9, so k - 9 = -5 and k = 4.",
    strategy: "For quadratics, rewrite in vertex form to read the minimum or maximum directly.",
    tags: ["advanced math", "vertex form"],
    source: "Original Superscore practice"
  },
  {
    id: "m-psda-01",
    domain: "Math",
    skill: "Percent change",
    difficulty: "Medium",
    prompt:
      "A school club had 80 members in September. By December, membership had increased by 25%. In January, 10 members left. How many members were in the club after January?",
    choices: ["90", "94", "100", "110"],
    answer: 0,
    explanation:
      "A 25% increase from 80 is 20, so December membership was 100. After 10 members left, 90 remained.",
    strategy: "Convert the percent change into an actual number before applying the next event.",
    tags: ["problem solving", "percent"],
    source: "Original Superscore practice"
  },
  {
    id: "m-geo-01",
    domain: "Math",
    skill: "Right triangles",
    difficulty: "Medium",
    prompt:
      "A right triangle has legs with lengths 9 and 12. A second right triangle is similar to the first and has a shorter leg of length 15. What is the length of the longer leg of the second triangle?",
    choices: ["18", "20", "24", "27"],
    answer: 1,
    explanation:
      "The scale factor from the shorter leg is 15 / 9 = 5/3. The longer leg is 12 x 5/3 = 20.",
    strategy: "Match corresponding sides first, then use one scale factor across the whole shape.",
    tags: ["geometry", "similarity"],
    source: "Original Superscore practice"
  },
  {
    id: "m-data-01",
    domain: "Math",
    skill: "Data interpretation",
    difficulty: "Advanced",
    prompt:
      "A list of five numbers has a mean of 18. After one number is removed, the mean of the remaining four numbers is 16. What number was removed?",
    choices: ["20", "24", "26", "28"],
    answer: 2,
    explanation:
      "The original sum is 5 x 18 = 90. The remaining sum is 4 x 16 = 64. The removed number is 90 - 64 = 26.",
    strategy: "Means are easier when turned back into sums.",
    tags: ["statistics", "mean"],
    source: "Original Superscore practice"
  },
  {
    id: "r-info-01",
    domain: "Reading",
    skill: "Main idea",
    difficulty: "Foundations",
    prompt:
      "A passage describes how urban rooftop gardens can lower building temperatures, provide habitats for insects, and give residents access to fresh herbs. Which choice best states the main idea?",
    choices: [
      "Rooftop gardens require expensive maintenance.",
      "Urban rooftop gardens can offer several environmental and community benefits.",
      "Most city residents prefer herbs to vegetables.",
      "Insects are the most important part of city ecosystems."
    ],
    answer: 1,
    explanation:
      "The passage lists multiple benefits of rooftop gardens, so the main idea should capture the broad benefit rather than one detail.",
    strategy: "Main idea answers should be broad enough to include all major details without adding unsupported claims.",
    tags: ["information and ideas", "central idea"],
    source: "Original Superscore practice"
  },
  {
    id: "r-craft-01",
    domain: "Reading",
    skill: "Words in context",
    difficulty: "Medium",
    prompt:
      "In the sentence 'The scientist's explanation was spare but precise,' what does 'spare' most nearly mean?",
    choices: ["Generous", "Minimal", "Temporary", "Uncertain"],
    answer: 1,
    explanation:
      "The contrast with 'precise' suggests the explanation used few words while still being exact. 'Minimal' is the best fit.",
    strategy: "Use nearby tone and contrast words to test each answer in the sentence.",
    tags: ["craft and structure", "vocabulary"],
    source: "Original Superscore practice"
  },
  {
    id: "r-evidence-01",
    domain: "Reading",
    skill: "Textual evidence",
    difficulty: "Advanced",
    prompt:
      "A passage argues that noise pollution affects bird migration because some birds rely on calls to coordinate movement. Which finding would most directly support the argument?",
    choices: [
      "Bird species have different wing shapes depending on habitat.",
      "Birds exposed to traffic noise were less likely to respond to flock calls.",
      "Many migratory birds travel at night rather than during the day.",
      "Some cities have planted more trees along busy roads."
    ],
    answer: 1,
    explanation:
      "The argument depends on noise disrupting call-based coordination. Evidence that traffic noise reduces responses to flock calls directly supports it.",
    strategy: "Find the claim's hinge: here, noise must interfere with calls that guide movement.",
    tags: ["evidence", "inference"],
    source: "Original Superscore practice"
  },
  {
    id: "w-trans-01",
    domain: "Writing",
    skill: "Transitions",
    difficulty: "Foundations",
    prompt:
      "The museum expected low attendance for the weekday lecture. _____, every seat in the auditorium was filled before the speaker arrived. Which transition best completes the text?",
    choices: ["Similarly", "However", "For example", "Therefore"],
    answer: 1,
    explanation:
      "The second sentence contrasts with the expectation of low attendance, so 'However' is the best transition.",
    strategy: "Before choosing a transition, label the relationship between the two ideas.",
    tags: ["expression of ideas", "transitions"],
    source: "Original Superscore practice"
  },
  {
    id: "w-grammar-01",
    domain: "Writing",
    skill: "Commas",
    difficulty: "Medium",
    prompt:
      "Which choice completes the text so that it conforms to Standard English? 'The coach reviewed the schedule with the team _____ then opened the floor for questions.'",
    choices: [", and", "and,", ",", "and"],
    answer: 0,
    explanation:
      "The sentence joins two independent clauses: 'The coach reviewed...' and 'then opened...' A comma plus 'and' is correct.",
    strategy: "Check whether both sides of a connector could stand as complete sentences.",
    tags: ["standard english", "punctuation"],
    source: "Original Superscore practice"
  },
  {
    id: "w-rhet-01",
    domain: "Writing",
    skill: "Rhetorical synthesis",
    difficulty: "Advanced",
    prompt:
      "A student wants to emphasize that the novelist's work changed over time. Which sentence best uses the notes? Notes: Early novels: realistic settings; Later novels: experimental structure; Critics: later work influenced younger writers.",
    choices: [
      "The novelist wrote both early and later novels, and critics have discussed those books.",
      "Although the novelist's early books used realistic settings, the later books adopted experimental structures that influenced younger writers.",
      "Younger writers were influenced by critics who studied novels with realistic settings.",
      "Experimental structure is one feature that appears in some novels."
    ],
    answer: 1,
    explanation:
      "This option clearly contrasts early and later work and includes the later influence, matching the student's goal.",
    strategy: "For synthesis questions, choose the answer that directly serves the stated writing goal.",
    tags: ["rhetorical synthesis", "expression of ideas"],
    source: "Original Superscore practice"
  },
  {
    id: "w-bound-01",
    domain: "Writing",
    skill: "Sentence boundaries",
    difficulty: "Medium",
    prompt:
      "Which choice completes the text so that it conforms to Standard English? 'The telescope captured a detailed image of the comet _____ its tail appeared brighter than expected.'",
    choices: ["and", ", and", ",", "because"],
    answer: 1,
    explanation:
      "The text contains two independent clauses, so a comma plus coordinating conjunction is needed.",
    strategy: "A comma alone cannot join two complete sentences.",
    tags: ["standard english", "boundaries"],
    source: "Original Superscore practice"
  }
];

const trustedResources = [
  {
    name: "College Board Bluebook practice",
    type: "Official",
    description:
      "Full-length digital SAT practice tests and test previews from the organization that administers the SAT.",
    url: "https://bluebook.collegeboard.org/students/practice"
  },
  {
    name: "College Board SAT practice tests",
    type: "Official",
    description:
      "College Board page for Bluebook full-length practice tests and test preview guidance.",
    url: "https://satsuite.collegeboard.org/practice/practice-tests/bluebook"
  },
  {
    name: "Khan Academy Digital SAT",
    type: "Free",
    description:
      "Free official Digital SAT prep courses with skill practice, articles, videos, and practice exercises.",
    url: "https://www.khanacademy.org/test-prep/digital-sat"
  },
  {
    name: "Schoolhouse SAT bootcamps",
    type: "Free tutoring",
    description:
      "Free peer tutoring bootcamps promoted through Khan Academy for eligible SAT prep students.",
    url: "https://schoolhouse.world/sat-bootcamp"
  },
  {
    name: "Digital SAT Math map",
    type: "Study path",
    description:
      "Use the Superscore analytics page to decide which Khan Academy math unit to study next.",
    url: "https://www.khanacademy.org/test-prep/digital-sat/x0d47bcec73eb6c4b:dsat-math"
  },
  {
    name: "Digital SAT Reading and Writing",
    type: "Study path",
    description:
      "Pair Reading and Writing weak spots from Superscore with official free lessons and practice.",
    url: "https://www.khanacademy.org/test-prep/digital-sat/x0d47bcec73eb6c4b:dsat-reading-and-writing"
  }
];

let state = {
  route: "dashboard",
  user: loadUser(),
  attempts: loadAttempts(),
  selectedQuestionId: questionBank[0].id,
  selectedChoices: {},
  checkedQuestions: {},
  quiz: null,
  timerId: null,
  chat: loadChat(),
  filters: {
    domain: "all",
    difficulty: "all"
  }
};

const elements = {};

document.addEventListener("DOMContentLoaded", () => {
  bindElements();
  buildNavigation();
  bindGlobalEvents();
  seedStarterData();
  render();
  drawScoreOrbit();
  drawAccuracyChart();

  if (!state.user.hasSeenAuth) {
    openAuthModal();
  }
});

function bindElements() {
  [
    "navList",
    "sectionEyebrow",
    "sectionTitle",
    "profileButton",
    "profileInitial",
    "profileName",
    "targetScoreLabel",
    "targetProgressBar",
    "testDateLabel",
    "dashboardMetrics",
    "recommendationList",
    "weakSpotList",
    "questionList",
    "practiceQuestionPanel",
    "domainFilter",
    "difficultyFilter",
    "quizDomain",
    "quizLength",
    "quizLengthLabel",
    "quizDifficulty",
    "startQuizButton",
    "newQuizButton",
    "quizRunner",
    "accuracyChart",
    "sectionBreakdown",
    "suggestionList",
    "resetDataButton",
    "chatWindow",
    "chatForm",
    "chatInput",
    "useMistakeButton",
    "resourceGrid",
    "profileForm",
    "profileNameInput",
    "profileEmailInput",
    "profileTargetInput",
    "profileDateInput",
    "upgradeButton",
    "checkoutStatus",
    "authModal",
    "authForm",
    "authName",
    "authEmail",
    "authTarget",
    "guestButton",
    "toast",
    "menuButton",
    "focusModeButton",
    "scoreCanvas",
    "estimatedScore"
  ].forEach((id) => {
    elements[id] = document.getElementById(id);
  });
}

function buildNavigation() {
  elements.navList.innerHTML = routes
    .map(
      (route) => `
        <button class="nav-item" data-route="${route.id}" type="button">
          <span class="nav-icon">${route.icon}</span>
          <span>${route.label}</span>
        </button>
      `
    )
    .join("");
}

function bindGlobalEvents() {
  document.body.addEventListener("click", (event) => {
    const routeButton = event.target.closest("[data-route]");
    if (routeButton) {
      navigate(routeButton.dataset.route);
      return;
    }

    const choiceButton = event.target.closest("[data-choice]");
    if (choiceButton) {
      selectChoice(choiceButton.dataset.questionId, Number(choiceButton.dataset.choice));
      return;
    }

    const listButton = event.target.closest("[data-question-id]");
    if (listButton) {
      state.selectedQuestionId = listButton.dataset.questionId;
      renderPractice();
      return;
    }
  });

  elements.domainFilter.addEventListener("change", () => {
    state.filters.domain = elements.domainFilter.value;
    const visible = getFilteredQuestions();
    state.selectedQuestionId = visible[0]?.id || questionBank[0].id;
    renderPractice();
  });

  elements.difficultyFilter.addEventListener("change", () => {
    state.filters.difficulty = elements.difficultyFilter.value;
    const visible = getFilteredQuestions();
    state.selectedQuestionId = visible[0]?.id || questionBank[0].id;
    renderPractice();
  });

  elements.quizLength.addEventListener("input", () => {
    elements.quizLengthLabel.textContent = `${elements.quizLength.value} questions`;
  });

  elements.startQuizButton.addEventListener("click", startQuiz);
  elements.newQuizButton.addEventListener("click", () => {
    clearQuizTimer();
    state.quiz = null;
    renderQuiz();
  });

  elements.resetDataButton.addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEYS.attempts);
    state.attempts = [];
    seedStarterData(true);
    render();
    toast("Demo analytics reset.");
  });

  elements.chatForm.addEventListener("submit", handleTutorSubmit);
  elements.useMistakeButton.addEventListener("click", useLatestMistake);

  elements.profileButton.addEventListener("click", () => navigate("profile"));
  elements.profileForm.addEventListener("submit", saveProfile);
  elements.upgradeButton.addEventListener("click", startCheckout);

  elements.authForm.addEventListener("submit", saveAuthProfile);
  elements.guestButton.addEventListener("click", continueAsGuest);

  elements.menuButton.addEventListener("click", () => {
    document.querySelector(".sidebar").classList.toggle("open");
  });

  elements.focusModeButton.addEventListener("click", () => {
    document.body.classList.toggle("focus-mode");
    elements.focusModeButton.textContent = document.body.classList.contains("focus-mode")
      ? "Exit focus"
      : "Focus mode";
  });

  window.addEventListener("resize", () => {
    drawScoreOrbit();
    drawAccuracyChart();
  });
}

function render() {
  renderShell();
  renderDashboard();
  renderPractice();
  renderQuiz();
  renderAnalytics();
  renderTutor();
  renderResources();
  renderProfile();
}

function renderShell() {
  const route = routes.find((item) => item.id === state.route) || routes[0];
  document.querySelectorAll(".view").forEach((view) => view.classList.remove("active"));
  document.getElementById(`${state.route}View`)?.classList.add("active");

  document.querySelectorAll(".nav-item").forEach((item) => {
    item.classList.toggle("active", item.dataset.route === state.route);
  });

  elements.sectionTitle.textContent = route.title;
  elements.sectionEyebrow.textContent = route.eyebrow;
  elements.profileName.textContent = state.user.name || "Guest";
  elements.profileInitial.textContent = (state.user.name || "G").slice(0, 1).toUpperCase();
  elements.targetScoreLabel.textContent = state.user.targetScore || 1450;
  elements.testDateLabel.textContent = state.user.testDate
    ? `Test date: ${formatDate(state.user.testDate)}`
    : "Set your test date";

  const score = estimateScore();
  const target = Number(state.user.targetScore || 1450);
  const progress = Math.max(0, Math.min(100, ((score - 400) / (target - 400)) * 100));
  elements.targetProgressBar.style.width = `${progress}%`;
  elements.estimatedScore.textContent = score;
}

function renderDashboard() {
  const stats = calculateStats();
  const streak = calculateStreak();
  const minutes = Math.max(18, state.attempts.length * 4);
  const weakest = getWeakestSkills();

  const metrics = [
    { label: "Estimated score", value: estimateScore(), detail: `${Math.max(0, Number(state.user.targetScore || 1450) - estimateScore())} points to target` },
    { label: "Accuracy", value: `${Math.round(stats.accuracy * 100)}%`, detail: `${stats.correct}/${stats.total} correct` },
    { label: "Study streak", value: `${streak}d`, detail: "Keep it warm daily" },
    { label: "Prep time", value: `${minutes}m`, detail: "Tracked practice effort" }
  ];

  elements.dashboardMetrics.innerHTML = metrics
    .map(
      (metric) => `
        <article class="metric-card">
          <p class="eyebrow">${metric.label}</p>
          <strong>${metric.value}</strong>
          <small>${metric.detail}</small>
        </article>
      `
    )
    .join("");

  const recommended = buildRecommendations();
  elements.recommendationList.innerHTML = recommended
    .map(
      (item) => `
        <article class="recommendation-item">
          <div>
            <strong>${item.title}</strong>
            <p>${item.detail}</p>
          </div>
          <button class="text-button" data-route="${item.route}" type="button">${item.action}</button>
        </article>
      `
    )
    .join("");

  elements.weakSpotList.innerHTML = weakest
    .map((item) => renderProgressItem(item.skill, `${Math.round(item.accuracy * 100)}%`, item.accuracy, item.domain))
    .join("");

  drawScoreOrbit();
}

function renderPractice() {
  const questions = getFilteredQuestions();
  elements.domainFilter.value = state.filters.domain;
  elements.difficultyFilter.value = state.filters.difficulty;

  elements.questionList.innerHTML = questions
    .map(
      (question) => `
        <button data-question-id="${question.id}" class="${question.id === state.selectedQuestionId ? "active" : ""}" type="button">
          <strong>${question.skill}</strong>
          <small>${question.domain} &bull; ${question.difficulty}</small>
        </button>
      `
    )
    .join("");

  const question = questions.find((item) => item.id === state.selectedQuestionId) || questions[0];
  if (!question) {
    elements.practiceQuestionPanel.innerHTML = `<p>No questions match those filters.</p>`;
    return;
  }

  state.selectedQuestionId = question.id;
  elements.practiceQuestionPanel.innerHTML = renderQuestion(question, "practice");
  bindPracticeQuestionActions();
}

function renderQuiz() {
  if (!state.quiz) {
    elements.quizRunner.innerHTML = `
      <p class="eyebrow">Ready</p>
      <h3>Build a set and press start.</h3>
      <p class="result-note">Quiz Lab pulls from the same original question bank, then records your results into analytics.</p>
    `;
    return;
  }

  const quiz = state.quiz;
  if (quiz.completed) {
    renderQuizResults();
    return;
  }

  const question = quiz.questions[quiz.index];
  const selected = quiz.answers[question.id];
  elements.quizRunner.innerHTML = `
    <div class="quiz-status">
      <strong>Question ${quiz.index + 1} of ${quiz.questions.length}</strong>
      <span class="timer">${formatSeconds(quiz.remainingSeconds)}</span>
    </div>
    ${renderQuestion(question, "quiz", selected)}
    <div class="quiz-actions">
      <button class="secondary-button" id="prevQuizQuestion" type="button" ${quiz.index === 0 ? "disabled" : ""}>Previous</button>
      <button class="primary-button" id="nextQuizQuestion" type="button">${quiz.index === quiz.questions.length - 1 ? "Finish quiz" : "Next"}</button>
    </div>
  `;

  document.getElementById("prevQuizQuestion").addEventListener("click", () => {
    state.quiz.index = Math.max(0, state.quiz.index - 1);
    renderQuiz();
  });

  document.getElementById("nextQuizQuestion").addEventListener("click", advanceQuiz);
}

function renderQuizResults() {
  clearQuizTimer();
  const quiz = state.quiz;
  const correct = quiz.questions.filter((question) => quiz.answers[question.id] === question.answer).length;
  const total = quiz.questions.length;
  const accuracy = Math.round((correct / total) * 100);
  const review = quiz.questions
    .map((question) => {
      const selected = quiz.answers[question.id];
      const ok = selected === question.answer;
      return `
        <article class="suggestion-item">
          <strong>${ok ? "Correct" : "Review"}: ${question.skill}</strong>
          <p>${ok ? question.strategy : question.explanation}</p>
        </article>
      `;
    })
    .join("");

  elements.quizRunner.innerHTML = `
    <p class="eyebrow">Quiz complete</p>
    <h3>${correct}/${total} correct &bull; ${accuracy}%</h3>
    <p class="result-note">${buildResultMessage(accuracy)}</p>
    <div class="quiz-actions">
      <button class="primary-button" id="reviewWeakestButton" type="button">Review weak spots</button>
      <button class="secondary-button" id="retryQuizButton" type="button">New quiz</button>
    </div>
    <div class="suggestion-list">${review}</div>
  `;

  document.getElementById("reviewWeakestButton").addEventListener("click", () => navigate("analytics"));
  document.getElementById("retryQuizButton").addEventListener("click", () => {
    state.quiz = null;
    renderQuiz();
  });
}

function renderAnalytics() {
  const breakdown = ["Math", "Reading", "Writing"].map((domain) => getDomainStats(domain));
  elements.sectionBreakdown.innerHTML = breakdown
    .map((item) => renderProgressItem(item.domain, `${Math.round(item.accuracy * 100)}%`, item.accuracy, `${item.correct}/${item.total} correct`))
    .join("");

  const suggestions = buildSuggestions();
  elements.suggestionList.innerHTML = suggestions
    .map(
      (suggestion) => `
        <article class="suggestion-item">
          <strong>${suggestion.title}</strong>
          <p>${suggestion.detail}</p>
        </article>
      `
    )
    .join("");

  drawAccuracyChart();
}

function renderTutor() {
  if (!state.chat.length) {
    state.chat = [
      {
        role: "assistant",
        content:
          "Tell me what you missed, or ask for a study plan. I can break a question into steps, suggest drills, or turn your analytics into a next session.",
        time: new Date().toISOString()
      }
    ];
  }

  elements.chatWindow.innerHTML = state.chat
    .map(
      (message) => `
        <article class="chat-message ${message.role}">
          <small>${message.role === "user" ? "You" : "Superscore"}</small>
          <div>${escapeHtml(message.content).replace(/\n/g, "<br>")}</div>
        </article>
      `
    )
    .join("");
  elements.chatWindow.scrollTop = elements.chatWindow.scrollHeight;
}

function renderResources() {
  elements.resourceGrid.innerHTML = trustedResources
    .map(
      (resource) => `
        <article class="resource-card">
          <div>
            <span class="tag">${resource.type}</span>
            <h3>${resource.name}</h3>
            <p>${resource.description}</p>
          </div>
          <a class="secondary-button" href="${resource.url}" target="_blank" rel="noopener noreferrer">Open resource</a>
        </article>
      `
    )
    .join("");
}

function renderProfile() {
  elements.profileNameInput.value = state.user.name || "";
  elements.profileEmailInput.value = state.user.email || "";
  elements.profileTargetInput.value = state.user.targetScore || 1450;
  elements.profileDateInput.value = state.user.testDate || "";
}

function renderQuestion(question, mode, selectedOverride) {
  const selected =
    selectedOverride !== undefined ? selectedOverride : state.selectedChoices[question.id];
  const checked = mode === "practice" ? state.checkedQuestions[question.id] : false;
  const choices = question.choices
    .map((choice, index) => {
      const statusClass = checked
        ? index === question.answer
          ? "correct"
          : selected === index
            ? "incorrect"
            : ""
        : selected === index
          ? "selected"
          : "";
      return `
        <button class="choice ${statusClass}" data-choice="${index}" data-question-id="${question.id}" data-mode="${mode}" type="button">
          <span>${String.fromCharCode(65 + index)}</span>
          <span>${choice}</span>
        </button>
      `;
    })
    .join("");

  return `
    <p class="eyebrow">${question.domain} &bull; ${question.difficulty}</p>
    <h3>${question.skill}</h3>
    <div class="tag-row">
      ${question.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
      <span class="tag">${question.source}</span>
    </div>
    <p class="question-stem">${question.prompt}</p>
    <div class="choices">${choices}</div>
    ${
      mode === "practice"
        ? `<div class="question-actions">
            <button class="primary-button" id="checkPracticeButton" type="button" ${selected === undefined ? "disabled" : ""}>Check answer</button>
            <button class="secondary-button" id="askTutorPracticeButton" type="button">Ask tutor</button>
          </div>
          <div class="explanation ${checked ? "visible" : ""}">
            <strong>${selected === question.answer ? "Correct." : "Not quite."}</strong>
            <p>${question.explanation}</p>
            <p><strong>Move:</strong> ${question.strategy}</p>
          </div>`
        : ""
    }
  `;
}

function selectChoice(questionId, choiceIndex) {
  const mode = document.querySelector(`[data-question-id="${questionId}"][data-choice="${choiceIndex}"]`)?.dataset.mode;
  if (mode === "quiz" && state.quiz) {
    state.quiz.answers[questionId] = choiceIndex;
    renderQuiz();
    return;
  }

  state.selectedChoices[questionId] = choiceIndex;
  state.checkedQuestions[questionId] = false;
  renderPractice();
}

function bindPracticeQuestionActions() {
  const checkButton = document.getElementById("checkPracticeButton");
  const tutorButton = document.getElementById("askTutorPracticeButton");

  if (checkButton) {
    checkButton.addEventListener("click", checkPracticeAnswer);
  }

  if (tutorButton) {
    tutorButton.addEventListener("click", () => {
      const question = questionBank.find((item) => item.id === state.selectedQuestionId);
      navigate("tutor");
      elements.chatInput.value = `Explain this ${question.domain} question: ${question.prompt}`;
      elements.chatInput.focus();
    });
  }
}

function checkPracticeAnswer() {
  const question = questionBank.find((item) => item.id === state.selectedQuestionId);
  const selected = state.selectedChoices[question.id];
  if (selected === undefined) {
    toast("Pick an answer first.");
    return;
  }

  state.checkedQuestions[question.id] = true;
  recordAttempt(question, selected, "practice");
  render();
  navigate("practice");
  toast(selected === question.answer ? "Correct. Nice save." : "Logged as a miss. The explanation is open.");
}

function startQuiz() {
  const domain = elements.quizDomain.value;
  const difficulty = elements.quizDifficulty.value;
  const length = Number(elements.quizLength.value);
  let pool = questionBank.filter((question) => {
    const domainMatch = domain === "all" || question.domain === domain;
    const difficultyMatch = difficulty === "all" || question.difficulty === difficulty;
    return domainMatch && difficultyMatch;
  });

  if (pool.length < length) {
    pool = questionBank.filter((question) => domain === "all" || question.domain === domain);
  }

  const questions = shuffle(pool).slice(0, Math.min(length, pool.length));
  state.quiz = {
    questions,
    index: 0,
    answers: {},
    startedAt: new Date().toISOString(),
    remainingSeconds: questions.length * 75,
    completed: false
  };

  startQuizTimer();
  renderQuiz();
}

function advanceQuiz() {
  const quiz = state.quiz;
  const current = quiz.questions[quiz.index];
  if (quiz.answers[current.id] === undefined) {
    toast("Choose an answer before moving on.");
    return;
  }

  if (quiz.index < quiz.questions.length - 1) {
    quiz.index += 1;
    renderQuiz();
    return;
  }

  completeQuiz();
}

function completeQuiz() {
  state.quiz.completed = true;
  state.quiz.questions.forEach((question) => {
    recordAttempt(question, state.quiz.answers[question.id], "quiz", false);
  });
  persistAttempts();
  render();
  navigate("quiz");
}

function startQuizTimer() {
  clearQuizTimer();
  state.timerId = window.setInterval(() => {
    if (!state.quiz || state.quiz.completed) {
      clearQuizTimer();
      return;
    }

    state.quiz.remainingSeconds -= 1;
    if (state.quiz.remainingSeconds <= 0) {
      state.quiz.questions.forEach((question) => {
        if (state.quiz.answers[question.id] === undefined) {
          state.quiz.answers[question.id] = -1;
        }
      });
      completeQuiz();
      toast("Time is up. Quiz submitted.");
      return;
    }

    const timer = document.querySelector(".timer");
    if (timer) timer.textContent = formatSeconds(state.quiz.remainingSeconds);
  }, 1000);
}

function clearQuizTimer() {
  if (state.timerId) {
    window.clearInterval(state.timerId);
    state.timerId = null;
  }
}

async function handleTutorSubmit(event) {
  event.preventDefault();
  const prompt = elements.chatInput.value.trim();
  if (!prompt) return;

  state.chat.push({ role: "user", content: prompt, time: new Date().toISOString() });
  elements.chatInput.value = "";
  renderTutor();

  const reply = await getTutorReply(prompt);
  state.chat.push({ role: "assistant", content: reply, time: new Date().toISOString() });
  persistChat();
  renderTutor();
}

async function getTutorReply(prompt) {
  const profile = {
    stats: calculateStats(),
    weakestSkills: getWeakestSkills().slice(0, 3),
    targetScore: state.user.targetScore
  };

  try {
    const response = await fetch("/api/tutor", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt, profile })
    });

    if (response.ok) {
      const data = await response.json();
      if (data.reply) return data.reply;
    }
  } catch (error) {
    // The static MVP works without a backend; Vercel can wire this endpoint later.
  }

  return buildLocalTutorReply(prompt);
}

function buildLocalTutorReply(prompt) {
  const lower = prompt.toLowerCase();
  const weak = getWeakestSkills()[0];
  const latestMiss = [...state.attempts].reverse().find((attempt) => !attempt.correct);
  const question = latestMiss ? questionBank.find((item) => item.id === latestMiss.questionId) : null;

  if (lower.includes("study plan") || lower.includes("schedule")) {
    return `Here is a focused 3-day plan:\nDay 1: drill ${weak.skill} for 25 minutes, then review every miss.\nDay 2: take a 6-question mixed quiz and write down why each wrong answer was tempting.\nDay 3: redo the missed skill, then open Bluebook or Khan Academy for official practice.\n\nKeep the goal simple: accuracy first, speed second.`;
  }

  if (question && (lower.includes("miss") || lower.includes("wrong") || lower.includes("explain"))) {
    return `Latest miss: ${question.skill}.\n\nWhat happened: ${question.explanation}\n\nNext move: ${question.strategy}\n\nTry one similar question immediately so your brain stores the pattern, not just the answer.`;
  }

  if (lower.includes("math")) {
    return "For SAT Math, translate words into equations before calculating. Circle the quantity the question actually asks for, then do one clean setup. Your current best move is to practice rates, quadratics, and data questions in short timed bursts.";
  }

  if (lower.includes("reading") || lower.includes("writing") || lower.includes("grammar")) {
    return "For Reading and Writing, force every answer to prove itself from the text. If two options sound good, reject the one that is too broad, too extreme, or not directly supported. For grammar, identify the sentence structure before looking at answer choices.";
  }

  return `I would start with ${weak.skill} because it is currently your weakest tracked skill. Do 5 questions slowly, read every explanation, and write a one-line rule for each miss. Then take a short mixed quiz to make sure the skill survives under pressure.`;
}

function useLatestMistake() {
  const latestMiss = [...state.attempts].reverse().find((attempt) => !attempt.correct);
  if (!latestMiss) {
    elements.chatInput.value = "Make me a study plan based on my current analytics.";
    elements.chatInput.focus();
    return;
  }

  const question = questionBank.find((item) => item.id === latestMiss.questionId);
  elements.chatInput.value = `Explain my latest miss in ${question.skill}: ${question.prompt}`;
  elements.chatInput.focus();
}

function saveProfile(event) {
  event.preventDefault();
  state.user = {
    ...state.user,
    name: elements.profileNameInput.value.trim() || "Guest",
    email: elements.profileEmailInput.value.trim(),
    targetScore: Number(elements.profileTargetInput.value || 1450),
    testDate: elements.profileDateInput.value,
    hasSeenAuth: true
  };
  persistUser();
  render();
  toast("Profile saved.");
}

function saveAuthProfile(event) {
  event.preventDefault();
  state.user = {
    name: elements.authName.value.trim(),
    email: elements.authEmail.value.trim(),
    targetScore: Number(elements.authTarget.value || 1450),
    testDate: "",
    plan: "Preview",
    hasSeenAuth: true
  };
  persistUser();
  closeAuthModal();
  render();
  toast("Welcome to Superscore.");
}

function continueAsGuest() {
  state.user = {
    ...state.user,
    name: "Guest",
    email: "",
    hasSeenAuth: true
  };
  persistUser();
  closeAuthModal();
  render();
}

async function startCheckout() {
  elements.checkoutStatus.textContent = "Checking payment setup...";
  try {
    const response = await fetch("/api/create-checkout-session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ plan: "plus", email: state.user.email })
    });
    const data = await response.json();
    if (data.url) {
      window.location.href = data.url;
      return;
    }
    elements.checkoutStatus.textContent = data.message || "Checkout is ready to connect when Stripe keys are added.";
  } catch (error) {
    elements.checkoutStatus.textContent =
      "Checkout flow is designed; connect Stripe keys after you create a free Stripe account.";
  }
}

function navigate(route) {
  if (!routes.some((item) => item.id === route)) return;
  state.route = route;
  document.querySelector(".sidebar").classList.remove("open");
  renderShell();

  if (route === "analytics") drawAccuracyChart();
}

function getFilteredQuestions() {
  return questionBank.filter((question) => {
    const domainMatch = state.filters.domain === "all" || question.domain === state.filters.domain;
    const difficultyMatch =
      state.filters.difficulty === "all" || question.difficulty === state.filters.difficulty;
    return domainMatch && difficultyMatch;
  });
}

function recordAttempt(question, selected, mode, persist = true) {
  state.attempts.push({
    id:
      globalThis.crypto && globalThis.crypto.randomUUID
        ? globalThis.crypto.randomUUID()
        : `${Date.now()}-${Math.random()}`,
    questionId: question.id,
    domain: question.domain,
    skill: question.skill,
    difficulty: question.difficulty,
    selected,
    correctAnswer: question.answer,
    correct: selected === question.answer,
    mode,
    timestamp: new Date().toISOString()
  });
  if (persist) persistAttempts();
}

function calculateStats(attempts = state.attempts) {
  const total = attempts.length;
  const correct = attempts.filter((attempt) => attempt.correct).length;
  return {
    total,
    correct,
    accuracy: total ? correct / total : 0
  };
}

function getDomainStats(domain) {
  const attempts = state.attempts.filter((attempt) => attempt.domain === domain);
  return { domain, ...calculateStats(attempts) };
}

function getSkillStats() {
  const map = new Map();
  questionBank.forEach((question) => {
    map.set(question.skill, {
      skill: question.skill,
      domain: question.domain,
      total: 0,
      correct: 0,
      accuracy: 0
    });
  });

  state.attempts.forEach((attempt) => {
    const item = map.get(attempt.skill);
    if (!item) return;
    item.total += 1;
    if (attempt.correct) item.correct += 1;
    item.accuracy = item.total ? item.correct / item.total : 0;
  });

  return [...map.values()];
}

function getWeakestSkills() {
  return getSkillStats()
    .map((item) => ({
      ...item,
      accuracy: item.total ? item.accuracy : 0.35
    }))
    .sort((a, b) => a.accuracy - b.accuracy || b.total - a.total)
    .slice(0, 4);
}

function estimateScore() {
  const stats = calculateStats();
  const baseAccuracy = stats.total ? stats.accuracy : 0.56;
  const consistencyBonus = Math.min(70, state.attempts.length * 3);
  return Math.round((400 + baseAccuracy * 1000 + consistencyBonus) / 10) * 10;
}

function calculateStreak() {
  if (!state.attempts.length) return 1;
  const days = new Set(state.attempts.map((attempt) => attempt.timestamp.slice(0, 10)));
  return Math.max(1, days.size);
}

function buildRecommendations() {
  const weak = getWeakestSkills();
  return [
    {
      title: `Fix ${weak[0].skill}`,
      detail: `Start with 5 untimed ${weak[0].domain} questions and read each explanation.`,
      route: "practice",
      action: "Drill"
    },
    {
      title: "Run a pressure check",
      detail: "Take a 6-question mixed set to see which skills survive the timer.",
      route: "quiz",
      action: "Quiz"
    },
    {
      title: "Ask for a mistake breakdown",
      detail: "Use the tutor to turn a wrong answer into a reusable rule.",
      route: "tutor",
      action: "Ask"
    }
  ];
}

function buildSuggestions() {
  const weak = getWeakestSkills();
  const stats = calculateStats();
  const suggestions = weak.slice(0, 3).map((item) => ({
    title: `${item.skill}: ${Math.round(item.accuracy * 100)}% tracked`,
    detail: `Do 3 slow examples, then one timed mini-set. Your rule: ${getQuestionBySkill(item.skill)?.strategy || "review the core pattern before timing yourself."}`
  }));

  if (stats.total < 12) {
    suggestions.unshift({
      title: "Collect more signal",
      detail: "Complete at least 12 tracked questions so the analytics can stop guessing and start prioritizing."
    });
  }

  return suggestions;
}

function buildResultMessage(accuracy) {
  if (accuracy >= 85) return "Strong set. Move up in difficulty or reduce time per question.";
  if (accuracy >= 65) return "Good signal. Review misses, then retake a similar set later today.";
  return "This is useful data. Slow down, rebuild the core skill, and retry with fewer questions.";
}

function renderProgressItem(title, value, progress, detail) {
  const percent = Math.max(5, Math.round(progress * 100));
  return `
    <article class="weak-spot">
      <strong><span>${title}</span><span>${value}</span></strong>
      <div class="progress-track"><span style="width: ${percent}%"></span></div>
      <small>${detail}</small>
    </article>
  `;
}

function drawScoreOrbit() {
  const canvas = elements.scoreCanvas;
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const size = canvas.width;
  const center = size / 2;
  const score = estimateScore();
  const progress = (score - 400) / 1200;

  ctx.clearRect(0, 0, size, size);
  ctx.lineCap = "round";

  for (let ring = 0; ring < 4; ring += 1) {
    const radius = 58 + ring * 28;
    ctx.beginPath();
    ctx.arc(center, center, radius, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(255,255,255,${0.07 + ring * 0.025})`;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  const gradient = ctx.createLinearGradient(30, 30, size - 30, size - 30);
  gradient.addColorStop(0, "#50d5ff");
  gradient.addColorStop(0.58, "#48e0a4");
  gradient.addColorStop(1, "#ffc857");

  ctx.beginPath();
  ctx.arc(center, center, 118, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * progress);
  ctx.strokeStyle = gradient;
  ctx.lineWidth = 12;
  ctx.stroke();

  const points = [
    { label: "M", angle: 0.2, color: "#50d5ff" },
    { label: "R", angle: 2.3, color: "#48e0a4" },
    { label: "W", angle: 4.2, color: "#ffc857" }
  ];

  points.forEach((point) => {
    const x = center + Math.cos(point.angle) * 118;
    const y = center + Math.sin(point.angle) * 118;
    ctx.beginPath();
    ctx.arc(x, y, 14, 0, Math.PI * 2);
    ctx.fillStyle = point.color;
    ctx.fill();
    ctx.fillStyle = "#061014";
    ctx.font = "800 13px system-ui";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(point.label, x, y);
  });
}

function drawAccuracyChart() {
  const canvas = elements.accuracyChart;
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const width = canvas.width;
  const height = canvas.height;
  const padding = 34;
  const attempts = state.attempts.slice(-18);
  const cumulative = attempts.map((_, index) => calculateStats(attempts.slice(0, index + 1)).accuracy);

  ctx.clearRect(0, 0, width, height);
  ctx.strokeStyle = "rgba(255,255,255,0.09)";
  ctx.lineWidth = 1;

  for (let i = 0; i <= 4; i += 1) {
    const y = padding + ((height - padding * 2) / 4) * i;
    ctx.beginPath();
    ctx.moveTo(padding, y);
    ctx.lineTo(width - padding, y);
    ctx.stroke();
  }

  if (!cumulative.length) {
    ctx.fillStyle = "rgba(255,255,255,0.62)";
    ctx.font = "600 18px system-ui";
    ctx.fillText("Complete practice to draw your trend.", padding, height / 2);
    return;
  }

  const gradient = ctx.createLinearGradient(padding, 0, width - padding, 0);
  gradient.addColorStop(0, "#50d5ff");
  gradient.addColorStop(1, "#48e0a4");

  ctx.beginPath();
  cumulative.forEach((accuracy, index) => {
    const x = padding + ((width - padding * 2) / Math.max(1, cumulative.length - 1)) * index;
    const y = height - padding - accuracy * (height - padding * 2);
    if (index === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.strokeStyle = gradient;
  ctx.lineWidth = 4;
  ctx.stroke();

  cumulative.forEach((accuracy, index) => {
    const x = padding + ((width - padding * 2) / Math.max(1, cumulative.length - 1)) * index;
    const y = height - padding - accuracy * (height - padding * 2);
    ctx.beginPath();
    ctx.arc(x, y, 5, 0, Math.PI * 2);
    ctx.fillStyle = attempts[index].correct ? "#48e0a4" : "#ff6f91";
    ctx.fill();
  });
}

function seedStarterData(force = false) {
  if (state.attempts.length && !force) return;
  const seed = [
    ["m-alg-01", 2],
    ["r-info-01", 1],
    ["w-trans-01", 1],
    ["m-adv-01", 1],
    ["r-craft-01", 1],
    ["w-grammar-01", 3],
    ["m-psda-01", 0],
    ["r-evidence-01", 0]
  ];

  state.attempts = seed.map(([id, selected], index) => {
    const question = questionBank.find((item) => item.id === id);
    return {
      id: `seed-${index}`,
      questionId: question.id,
      domain: question.domain,
      skill: question.skill,
      difficulty: question.difficulty,
      selected,
      correctAnswer: question.answer,
      correct: selected === question.answer,
      mode: "starter",
      timestamp: new Date(Date.now() - (seed.length - index) * 86400000).toISOString()
    };
  });
  persistAttempts();
}

function getQuestionBySkill(skill) {
  return questionBank.find((question) => question.skill === skill);
}

function loadUser() {
  return (
    readJson(STORAGE_KEYS.user) || {
      name: "Guest",
      email: "",
      targetScore: 1450,
      testDate: "",
      plan: "Preview",
      hasSeenAuth: false
    }
  );
}

function loadAttempts() {
  return readJson(STORAGE_KEYS.attempts) || [];
}

function loadChat() {
  return readJson(STORAGE_KEYS.chat) || [];
}

function persistUser() {
  localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(state.user));
}

function persistAttempts() {
  localStorage.setItem(STORAGE_KEYS.attempts, JSON.stringify(state.attempts));
}

function persistChat() {
  localStorage.setItem(STORAGE_KEYS.chat, JSON.stringify(state.chat.slice(-30)));
}

function readJson(key) {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch (error) {
    return null;
  }
}

function openAuthModal() {
  elements.authModal.classList.add("visible");
}

function closeAuthModal() {
  elements.authModal.classList.remove("visible");
}

function toast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add("visible");
  window.clearTimeout(toast.timeout);
  toast.timeout = window.setTimeout(() => {
    elements.toast.classList.remove("visible");
  }, 2600);
}

function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function formatSeconds(seconds) {
  const mins = Math.floor(seconds / 60)
    .toString()
    .padStart(2, "0");
  const secs = Math.max(0, seconds % 60)
    .toString()
    .padStart(2, "0");
  return `${mins}:${secs}`;
}

function formatDate(value) {
  const date = new Date(`${value}T00:00:00`);
  return date.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (char) => {
    const map = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    };
    return map[char];
  });
}
