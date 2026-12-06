
// filters.js

export function filterMatches(matches, filters = {}) {

    return matches.filter(student => {

        // Filter by college
        const collegeMatch =
            !filters.college ||
            student.college.toLowerCase().includes(
                filters.college.toLowerCase()
            );


        // Filter by location
        const locationMatch =
            !filters.location ||
            student.location.toLowerCase().includes(
                filters.location.toLowerCase()
            );


        // Filter by maximum budget
        const budgetMatch =
            !filters.maxBudget ||
            student.budget <= Number(filters.maxBudget);


        // Filter by minimum compatibility
        const compatibilityMatch =
            filters.minCompatibility == null ||
            student.compatibility >= filters.minCompatibility;


        return (
            collegeMatch &&
            locationMatch &&
            budgetMatch &&
            compatibilityMatch
        );

    });

}
