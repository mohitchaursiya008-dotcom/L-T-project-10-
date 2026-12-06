// Roomie - frontend logic

// Storage keys
const PROFILE_KEY = "roomieProfile";
const STUDENTS_KEY = "roomieStudents";

// Category weights used for compatibility scoring
const weights = {
    sleep: 20,
    cleanliness: 20,
    noise: 15,
    budget: 20,
    food: 10,
    guests: 15
};

// Default roommates shown on Discover before anyone takes a quiz
const defaultStudents = [
    {
        id: "seed-aarav",
        name: "Aarav",
        college: "St. Xavier's College, Mumbai",
        location: "Mumbai",
        budget: 8000,
        sleep: "early",
        cleanliness: "high",
        noise: "quiet",
        food: "nonveg",
        guests: "sometimes"
    },
    {
        id: "seed-rohan",
        name: "Rohan",
        college: "Symbiosis College, Pune",
        location: "Pune",
        budget: 8500,
        sleep: "early",
        cleanliness: "high",
        noise: "quiet",
        food: "veg",
        guests: "rare"
    },
    {
        id: "seed-aditya",
        name: "Aditya",
        college: "Delhi University, Delhi",
        location: "Delhi",
        budget: 10000,
        sleep: "late",
        cleanliness: "medium",
        noise: "normal",
        food: "both",
        guests: "sometimes"
    }
];

// ======================================
// STORAGE HELPERS
// ======================================

function getProfile() {
    const data = localStorage.getItem(PROFILE_KEY);
    return data ? JSON.parse(data) : null;
}

function saveProfile(student) {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(student));
}

function getStudents() {
    const data = localStorage.getItem(STUDENTS_KEY);
    const students = data ? JSON.parse(data) : [];

    // Seed default roommates on first visit
    if (students.length === 0) {
        localStorage.setItem(STUDENTS_KEY, JSON.stringify(defaultStudents));
        return defaultStudents.slice();
    }

    return students;
}

function saveStudents(students) {
    localStorage.setItem(STUDENTS_KEY, JSON.stringify(students));
}

function addStudent(student) {
    const students = getStudents();
    const existingIndex = students.findIndex(
        (existing) => existing.id === student.id
    );

    if (existingIndex !== -1) {
        students[existingIndex] = student;
    } else {
        students.push(student);
    }

    saveStudents(students);
}

// ======================================
// COMPATIBILITY AND MATCHING
// ======================================

function compareSleep(timeA, timeB) {
    if (timeA === timeB) return 100;
    return 25;
}

function comparePreference(valueA, valueB) {
    if (valueA === valueB) return 100;
    return 40;
}

function compareFood(foodA, foodB) {
    if (foodA === foodB) return 100;
    if (foodA === "both" || foodB === "both") return 100;
    return 35;
}

function compareBudget(budgetA, budgetB) {
    const difference = Math.abs(budgetA - budgetB);
    const percentageDifference = difference / Math.max(budgetA, budgetB);
    return Math.max(0, Math.round(100 - percentageDifference * 200));
}

function calculateCompatibility(studentA, studentB) {
    const scores = {
        sleep: compareSleep(studentA.sleep, studentB.sleep),
        cleanliness: comparePreference(studentA.cleanliness, studentB.cleanliness),
        noise: comparePreference(studentA.noise, studentB.noise),
        budget: compareBudget(studentA.budget, studentB.budget),
        food: compareFood(studentA.food, studentB.food),
        guests: comparePreference(studentA.guests, studentB.guests)
    };

    let totalScore = 0;
    for (const category in scores) {
        totalScore += (scores[category] * weights[category]) / 100;
    }

    return {
        percentage: Math.round(totalScore),
        scores: scores
    };
}

function getMatchReasons(result) {
    const reasons = [];

    if (result.scores.sleep >= 80) {
        reasons.push("Similar sleeping schedules");
    }

    if (result.scores.cleanliness >= 80) {
        reasons.push("Similar cleanliness preferences");
    }

    if (result.scores.noise >= 80) {
        reasons.push("Similar noise preferences");
    }

    if (result.scores.budget >= 80) {
        reasons.push("Compatible budgets");
    }

    if (result.scores.food >= 80) {
        reasons.push("Compatible food preferences");
    }

    if (result.scores.guests >= 80) {
        reasons.push("Similar guest preferences");
    }

    return reasons;
}

function findMatches(currentStudent, students) {
    return students
        .filter((student) => student.id !== currentStudent.id)
        .map((student) => {
            const result = calculateCompatibility(currentStudent, student);
            return {
                ...student,
                compatibility: result.percentage,
                scores: result.scores,
                reasons: getMatchReasons(result)
            };
        })
        .sort((a, b) => b.compatibility - a.compatibility);
}

// ======================================
// LIFESTYLE QUESTIONNAIRE
// ======================================

const quizForm = document.getElementById("quizForm");
const quizResult = document.getElementById("result");

function validateStudent(student) {
    if (!student.name) {
        return "Please enter your name.";
    }

    if (!student.college) {
        return "Please enter your college.";
    }

    if (!student.location) {
        return "Please enter your location.";
    }

    if (!Number.isFinite(student.budget) || student.budget <= 0) {
        return "Please enter a valid monthly budget.";
    }

    if (!student.sleep) {
        return "Please choose your sleeping schedule.";
    }

    if (!student.clean) {
        return "Please choose your cleanliness preference.";
    }

    if (!student.noise) {
        return "Please choose your noise preference.";
    }

    if (!student.food) {
        return "Please choose your food preference.";
    }

    if (!student.guests) {
        return "Please choose your guest preference.";
    }

    return null;
}

function getQuizAnswers() {
    return {
        name: document.getElementById("name").value.trim(),
        college: document.getElementById("college").value.trim(),
        location: document.getElementById("location").value.trim(),
        budget: Number(document.getElementById("budget").value),
        sleep: document.getElementById("sleep").value,
        cleanliness: document.getElementById("clean").value,
        noise: document.getElementById("noise").value,
        food: document.getElementById("food").value,
        guests: document.getElementById("guest").value
    };
}

function fillQuestionnaire(student) {
    if (!student) return;

    Object.keys(student).forEach((key) => {
        const field = document.getElementById(key);
        if (field) {
            field.value = student[key] ?? "";
        }
    });
}

function showQuizResult(bestMatch) {
    if (!bestMatch) {
        quizResult.classList.remove("show");
        quizResult.hidden = true;
        return;
    }

    quizResult.classList.add("show");
    quizResult.hidden = false;

    quizResult.replaceChildren();

    const title = document.createElement("h3");
    title.textContent = "Your Best Match";

    const name = document.createElement("strong");
    name.textContent = bestMatch.name;

    const score = document.createElement("p");
    score.innerHTML = "<strong>" + bestMatch.compatibility + "% Match</strong>";

    const reasons = document.createElement("p");
    reasons.textContent = bestMatch.reasons.length
        ? "Why you match: " + bestMatch.reasons.join(", ")
        : "Good compatibility. Check the details below.";

    quizResult.appendChild(title);
    quizResult.appendChild(name);
    quizResult.appendChild(score);
    quizResult.appendChild(reasons);

    const resultConnect = document.createElement("button");
    resultConnect.type = "button";
    resultConnect.className = "main-btn";
    resultConnect.id = "resultConnect";
    resultConnect.textContent = "Connect";
    resultConnect.addEventListener("click", function () {
        const students = getStudents();
        const student = students.find((s) => s.id === bestMatch.id);
        if (student) {
            student.connected = true;
            saveStudents(students);
        }
        renderDiscover();
    });

    quizResult.appendChild(resultConnect);

    quizResult.hidden = false;
}

quizForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const answers = getQuizAnswers();

    const student = {
        id: crypto.randomUUID(),
        name: answers.name,
        college: answers.college,
        location: answers.location,
        budget: answers.budget,
        sleep: answers.sleep,
        clean: answers.clean,
        noise: answers.noise,
        food: answers.food,
        guests: answers.guests,
        createdAt: new Date().toISOString()
    };

    const errorMessage = validateStudent(student);
    if (errorMessage) {
        alert(errorMessage);
        return;
    }

    saveProfile(student);
    addStudent(student);

    const matches = findMatches(student, getStudents());
    const bestMatch = matches[0];

    showQuizResult(bestMatch);

    renderDiscover();
});

// ======================================
// DISCOVER ROOMMATES
// ======================================

const matchesContainer = document.getElementById("matches-container");

function renderDiscover() {
    matchesContainer.replaceChildren();

    const currentStudent = getProfile();

    let students = getStudents();

    // If the visitor already completed the quiz, show their real matches
    if (currentStudent) {
        students = findMatches(currentStudent, students);
    }

    if (students.length === 0) {
        const message = document.createElement("p");
        message.className = "section-description";
        message.textContent = "No roommate matches yet. Check back when more students join!";
        matchesContainer.appendChild(message);
        return;
    }

    students.forEach((student, index) => {
        const card = document.createElement("div");
        card.className = "profile-card";

        const avatar = document.createElement("div");
        avatar.className = "profile-avatar" + (index % 2 === 1 ? " avatar-pink" : " avatar-orange");
        avatar.textContent = student.name.charAt(0).toUpperCase();

        const name = document.createElement("h3");
        name.textContent = student.name;

        const studentLabel = document.createElement("p");
        studentLabel.className = "student-label";
        studentLabel.textContent = student.college;

        const details = document.createElement("div");
        details.className = "profile-details";

        const rows = [
            "Sleeping: " + sleepLabel(student.sleep),
            "Cleanliness: " + cleanLabel(student.cleanliness),
            "Noise: " + noiseLabel(student.noise),
            "Budget: ₹" + student.budget,
            "Food: " + foodLabel(student.food),
            "Guests: " + guestLabel(student.guests)
        ];

        rows.forEach((row) => {
            const p = document.createElement("p");
            p.textContent = row;
            details.appendChild(p);
        });

        if (student.compatibility) {
            const score = document.createElement("p");
            score.className = "match-score";
            score.textContent = student.compatibility + "% Match";
            card.appendChild(score);
        }

        card.appendChild(avatar);
        card.appendChild(name);
        card.appendChild(studentLabel);
        card.appendChild(details);

        const connectBtn = document.createElement("button");
        connectBtn.type = "button";
        connectBtn.className = "connect-btn";
        connectBtn.textContent = student.connected ? "Connected ✓" : "Connect";
        connectBtn.dataset.id = student.id;
        card.appendChild(connectBtn);

        matchesContainer.appendChild(card);
    });
}

function sleepLabel(value) {
    const labels = { early: "Early Sleeper", late: "Late Sleeper" };
    return labels[value] || value;
}

function cleanLabel(value) {
    const labels = { high: "Very Clean", medium: "Moderately Clean", low: "Relaxed" };
    return labels[value] || value;
}

function noiseLabel(value) {
    const labels = { quiet: "Quiet Environment", normal: "Normal Noise" };
    return labels[value] || value;
}

function foodLabel(value) {
    const labels = { veg: "Vegetarian", nonveg: "Non-Vegetarian", both: "Both" };
    return labels[value] || value;
}

function guestLabel(value) {
    const labels = { rare: "Rarely", sometimes: "Sometimes", often: "Frequently" };
    return labels[value] || value;
}

// Connect / disconnect a roommate from the Discover section
document.addEventListener("click", function (event) {
    const button = event.target.closest(".connect-btn");
    if (!button) return;

    const id = button.dataset.id;
    const students = getStudents();
    const student = students.find((s) => s.id === id);

    if (!student) return;

    student.connected = true;
    saveStudents(students);

    renderDiscover();
});

// Load a previously saved quiz profile, if any
const savedProfile = getProfile();

if (savedProfile) {
    fillQuestionnaire(savedProfile);
}

// Initial render of the Discover section
renderDiscover();


// ======================================
// LOGIN
// ======================================

const loginForm = document.getElementById("loginForm");
const loginMessage = document.getElementById("loginMessage");

loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    if (!email || !password) {
        loginMessage.textContent = "Please enter your email and password.";
        return;
    }

    localStorage.setItem("roomieUser", JSON.stringify({ email: email }));

    loginMessage.textContent = "Welcome back! Login successful (demo).";
});


// ======================================
// THEME TOGGLE (DARK / LIGHT)
// ======================================

const themeToggle = document.getElementById("themeToggle");

function applyTheme(theme) {
    document.body.classList.toggle("dark", theme === "dark");
}

const savedTheme = localStorage.getItem("roomieTheme");

if (savedTheme) {
    applyTheme(savedTheme);
}

if (themeToggle) {
    themeToggle.addEventListener("click", function () {
        const isDark = document.body.classList.toggle("dark");
        const theme = isDark ? "dark" : "light";
        localStorage.setItem("roomieTheme", theme);
        themeToggle.textContent = isDark ? "☀️" : "🌙";
    });
}
