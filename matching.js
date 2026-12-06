
// matching.js

// Category weights
const weights = {
    sleep: 20,
    cleanliness: 20,
    noise: 15,
    budget: 20,
    food: 10,
    guests: 15
};


// Compare sleeping schedules
function compareSleep(time1, time2) {

    const convertToMinutes = (time) => {

        const [hourText, minuteText = "0"] =
            time.replace(/AM|PM/gi, "").trim().split(":");

        let hour = Number(hourText) % 12;

        if (/PM/i.test(time)) {
            hour += 12;
        }

        return hour * 60 + Number(minuteText);
    };

    const difference = Math.abs(
        convertToMinutes(time1) -
        convertToMinutes(time2)
    );

    const hoursApart = Math.min(
        difference,
        1440 - difference
    ) / 60;

    return Math.max(0, 100 - hoursApart * 12);
}


// Compare budgets
function compareBudget(budget1, budget2) {

    const difference = Math.abs(budget1 - budget2);

    const percentageDifference =
        difference / Math.max(budget1, budget2);

    return Math.max(
        0,
        100 - percentageDifference * 200
    );
}


// Compare lifestyle preferences
function comparePreference(value1, value2) {

    if (value1 === value2) return 100;

    return 40;
}


// Compare food preferences
function compareFood(food1, food2) {

    if (food1 === food2) return 100;

    if (food1 === "Both" || food2 === "Both") {
        return 100;
    }

    return 35;
}


// Calculate complete compatibility
export function calculateCompatibility(studentA, studentB) {

    const scores = {

        sleep: compareSleep(
            studentA.sleep,
            studentB.sleep
        ),

        cleanliness: comparePreference(
            studentA.cleanliness,
            studentB.cleanliness
        ),

        noise: comparePreference(
            studentA.noise,
            studentB.noise
        ),

        budget: compareBudget(
            studentA.budget,
            studentB.budget
        ),

        food: compareFood(
            studentA.food,
            studentB.food
        ),

        guests: comparePreference(
            studentA.guests,
            studentB.guests
        )

    };


    // Calculate weighted score
    let totalScore = 0;

    for (const category in scores) {

        totalScore +=
            scores[category] * weights[category] / 100;

    }


    return {
        percentage: Math.round(totalScore),
        scores: scores
    };

}


// Generate explanations for compatibility
export function getMatchReasons(result) {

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


// Find and rank compatible roommates
export function findMatches(currentStudent, students) {

    return students

        .filter(student => student.id !== currentStudent.id)

        .map(student => {

            const result = calculateCompatibility(
                currentStudent,
                student
            );

            return {
                ...student,
                compatibility: result.percentage,
                scores: result.scores,
                reasons: getMatchReasons(result)
            };

        })

        .sort((a, b) =>
            b.compatibility - a.compatibility
        );

}
