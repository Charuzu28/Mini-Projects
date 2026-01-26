function gradeScore(score){
    if(typeof score !== "number" || Number.isNaN(score) || score < 0) return "Invalid";
    if(score < 60) return "Fail";
    if(score < 80) return "Pass";
    return "Excellent";
}
// For loop
// function gradeScores(scores){
//     const results = [];
//         for(let i = 0;i < scores.length; i++){
//             results.push(gradeScore(scores[i]));    
//         }
//     return results;
// }

// forEach
// function gradeScores(scores){
//     const results = [];
//     scores.forEach(score => {
//         results.push(gradeScore(score));
//     } )
//     return results;
// }

function gradeScores(scores){
    return scores.map(gradeScore)
}

const scores = [92,91, 65, 35, -5 , "Hello"];
console.log(gradeScores(scores));


