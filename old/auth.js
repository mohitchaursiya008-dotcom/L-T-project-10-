
// auth.js

export function validateRegistration(student) {

    if (!student.name || !student.name.trim()) {
        return {
            valid: false,
            message: "Please enter your name."
        };
    }

    if (!student.college || !student.college.trim()) {
        return {
            valid: false,
            message: "Please enter your college."
        };
    }

    if (!student.location || !student.location.trim()) {
        return {
            valid: false,
            message: "Please enter your preferred location."
        };
    }

    if (!Number.isFinite(student.budget) || student.budget <= 0) {
        return {
            valid: false,
            message: "Please enter a valid budget."
        };
    }

    return {
        valid: true,
        message: "Registration details are valid!"
    };
}
