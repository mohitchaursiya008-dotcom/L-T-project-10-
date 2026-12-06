
// ======================================
// ROOMIE - STUDENT PROFILE SYSTEM
// ======================================


// 1. Select HTML elements

const profileForm = document.getElementById("profileForm");
const profileResult = document.getElementById("profileResult");
const profileSummary = document.getElementById("profileSummary");
const editButton = document.getElementById("editProfile");


// 2. Listen for form submission

profileForm.addEventListener("submit", function(event) {

    // Prevent the page from refreshing
    event.preventDefault();


    // 3. Collect student information

    const student = {

        id: Date.now(),

        name: document.getElementById("name").value.trim(),

        college: document.getElementById("college").value.trim(),

        location: document.getElementById("location").value.trim(),

        budget: Number(document.getElementById("budget").value),

        sleep: document.getElementById("sleep").value,

        cleanliness: document.getElementById("cleanliness").value,

        noise: document.getElementById("noise").value,

        food: document.getElementById("food").value,

        guests: document.getElementById("guests").value

    };


    // 4. Save profile in browser storage

    localStorage.setItem(
        "roomieProfile",
        JSON.stringify(student)
    );


    // 5. Display confirmation

    showProfile(student);

});


// 6. Show the saved profile

function showProfile(student) {

    profileSummary.textContent =
        `Welcome, ${student.name}! Your profile has been saved. ` +
        `You are studying at ${student.college}, ` +
        `and your monthly budget is ₹${student.budget}.`;

    profileForm.hidden = true;

    profileResult.hidden = false;

}


// 7. Load an existing profile when the page opens

const savedProfile = localStorage.getItem("roomieProfile");

if (savedProfile) {

    const student = JSON.parse(savedProfile);

    showProfile(student);

}


// 8. Allow users to edit their profile

editButton.addEventListener("click", function() {

    const student = JSON.parse(
        localStorage.getItem("roomieProfile")
    );

    // Restore previous answers into the form

    for (const key in student) {

        const field = document.getElementById(key);

        if (field) {
            field.value = student[key];
        }

    }

    profileResult.hidden = true;

    profileForm.hidden = false;

});
