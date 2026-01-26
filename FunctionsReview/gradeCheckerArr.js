function gradeScore(score){
    if(!Number.isFinite(score) || score < 0) return "Invalid";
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

// function gradeScores(scores){
//     return scores.map(gradeScore)
// }

// function filterValidScores(scores){
//     return scores.filter(score => Number.isFinite(score) && score >= 0);
// }
// // DRY method reusing the function
// function gradeValidScores(scores){
//     return filterValidScores(scores).map(gradeScore)
// }

function gradeValidScores(scores){
    return scores.filter(score => Number.isFinite(score) && score >= 0)
    .map(gradeScore)
}
const scores = [92,91, 65, 35, -5 , "Hello"];
console.log(gradeValidScores(scores));


// map returns a new array because arrays should be treated as immutable.
// By returning a new array, map avoids side effects, keeps the original data unchanged, and makes code predictable and easier to debug.