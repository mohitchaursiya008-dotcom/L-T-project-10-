
// profile.js

export function createProfile(details) {

    const student = {
        id: crypto.randomUUID(),

        name: details.name.trim(),

        college: details.college.trim(),

        location: details.location.trim(),

        budget: Number(details.budget),

        sleep: details.sleep,

        cleanliness: details.cleanliness,

        noise: details.noise,

        food: details.food,

        guests: details.guests,

        createdAt: new Date().toISOString()
    };

    return student;
}


// Update an existing profile
export function updateProfile(oldProfile, newDetails) {

    return {
        ...oldProfile,
        ...newDetails,
        id: oldProfile.id
    };
}
