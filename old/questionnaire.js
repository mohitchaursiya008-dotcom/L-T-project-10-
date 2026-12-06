
// questionnaire.js

export function getQuestionnaireAnswers() {

    const answers = {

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

    return answers;
}


// Restore previously saved answers
export function fillQuestionnaire(student) {

    if (!student) return;

    Object.keys(student).forEach(key => {

        const field = document.getElementById(key);

        if (field) {
            field.value = student[key];
        }

    });
}
