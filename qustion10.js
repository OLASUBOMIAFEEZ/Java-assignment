function getGrade(score) {
    if (score >= 70 && score <= 100) return "A";
    if (score >= 60) return "B";
    if (score >= 50) return "C";
    if (score >= 40) return "D";
    return "E";
}

function summarizeStudents(studentArray) {
    return studentArray.map(student => {
        return {
            name: student.name,
            score: student.score,
            grade: getGrade(student.score)
        };
    });
}

// Updated students with your scores
const students = [
    { name: "Subomi", score: 88 },
    { name: "Tunde", score: 65 },
    { name: "tolu", score: 92 },
    { name: "dave", score: 55 },
    { name: "deji", score: 45 }
];

console.log(summarizeStudents(students));