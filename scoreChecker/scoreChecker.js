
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
