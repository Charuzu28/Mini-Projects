const scores = [91, 61, 35, -5, "hello"];

scores.forEach(gradeScore);

function gradeScore(score){
    if(typeof score !== "number" || Number.isNaN(score) || score < 0) return "Invalid";
    if(score < 60) return "Fail";
    if(score < 80) return "Pass";
    if(score >= 80) return "Excellent";
}