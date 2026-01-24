// Normal Logic
function gradeScore(score){
    if(score < 0){
        return "Invalid"
    }else if(score <= 59){
        return "Fail"
    }else if(score <= 79 ){
        return "Pass"
    }else{
        return "Excellent"
    }
}

console.log(gradeScore(59));


// guarded logic

function gradeScore(score){
    if(score < 0) return "Invalid"
    if(score < 60) return "Fail"
    if(score < 80 ) return "Pass"
    return "Excellent"
}

console.log(gradeScore(70));

// guarded logic with full safety

function gradeScore(score){
    if( typeof score !== "number" || Number.isNaN(score) || score < 0 ) return "Invalid"
    if(score < 60) return "Fail"
    if(score < 80 ) return "Pass"
    if(score >= 80 ) return "Excellent"
}

console.log(gradeScore(null));
