
// index.js

// Import functions from other files

import { validateRegistration } from "./auth.js";

import { createProfile, updateProfile } from "./profile.js";

import { getQuestionnaireAnswers } from "./questionnaire.js";

import {
    saveProfile,
    getProfile,
    getStudents,
    addStudent
} from "./storage.js";

import { findMatches } from "./matching.js";


// Select HTML elements

const profileForm = document.getElementById("profileForm");

const profileResult = document.getElementById("profileResult");

const profileSummary = document.getElementById("profileSummary");

const editButton = document.getElementById("editProfile");

const matchesContainer = document.getElementById("matches-container");


// Display roommate matches

function displayMatches(matches) {

    if (!matchesContainer) return;

    matchesContainer.replaceChildren();

    if (matches.length === 0) {

        const message = document.createElement("p");

        message.textContent =
            "No roommate matches yet. Check back when more students join!";

        matchesContainer.appendChild(message);

        return;
    }


    matches.forEach(student => {

        const card = document.createElement("div");

        card.className = "match-card";

        const name = document.createElement("h3");
        name.textContent = student.name;

        const college = document.createElement("p");
        college.textContent = student.college;

        const location = document.createElement("p");
        location.textContent = student.location;

        const score = document.createElement("h2");
        score.textContent = student.compatibility + "% Match";

        const reasons = document.createElement("p");

        reasons.textContent = student.reasons.length
            ? student.reasons.join(", ")
            : "Some lifestyle differences to discuss.";

        card.append(name, college, location, score, reasons);

        matchesContainer.appendChild(card);

    });

}


// Find matches for current student

function loadMatches(currentStudent) {

    const existingProfile = getProfile();

const student = existingProfile
    ? updateProfile(existingProfile, details)
    : createProfile(details);

    const matches = findMatches(currentStudent, students);

    displayMatches(matches);

}


// Display saved profile

function showProfile(student) {

    profileSummary.textContent =
        `Welcome, ${student.name}! Your Roomie profile is ready.`;

    profileForm.hidden = true;

    profileResult.hidden = false;

    loadMatches(student);

}


// Handle form submission

profileForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Collect questionnaire answers

    const details = getQuestionnaireAnswers();


    // Validate registration

    const validation = validateRegistration(details);

    if (!validation.valid) {

        alert(validation.message);

        return;

    }


    // Create student profile

    const student = createProfile(details);


    // Save student information

    saveProfile(student);

    addStudent(student);


    // Display profile and matches

    showProfile(student);

});


// Edit profile

editButton.addEventListener("click", function() {

    const student = getProfile();

    if (!student) return;

    // Restore previous answers

    for (const key in student) {

        const field = document.getElementById(key);

        if (field) {
            field.value = student[key];
        }

    }

    profileResult.hidden = true;

    profileForm.hidden = false;

});


// Load profile when website opens

const savedProfile = getProfile();

if (savedProfile) {

    showProfile(savedProfile);

}
