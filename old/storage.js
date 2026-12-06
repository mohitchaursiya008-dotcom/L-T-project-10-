
// storage.js

const PROFILE_KEY = "roomieProfile";
const STUDENTS_KEY = "roomieStudents";

// Save current student's profile
export function saveProfile(student) {
    localStorage.setItem(
        PROFILE_KEY,
        JSON.stringify(student)
    );
}

// Get current student's profile
export function getProfile() {
    const data = localStorage.getItem(PROFILE_KEY);
    return data ? JSON.parse(data) : null;
}

// Save all student profiles
export function saveStudents(students) {
    localStorage.setItem(
        STUDENTS_KEY,
        JSON.stringify(students)
    );
}

// Retrieve all student profiles
export function getStudents() {
    const data = localStorage.getItem(STUDENTS_KEY);
    return data ? JSON.parse(data) : [];
}

// Add a new student to the database
export function addStudent(student) {
    const students = getStudents();
    const index = students.findIndex(
        existing => existing.id === student.id
    );

    if (index !== -1) {
        students[index] = student;
    } else {
        students.push(student);
    }

    saveStudents(students);
}