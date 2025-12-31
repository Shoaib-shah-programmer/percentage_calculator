
let totalMarks = prompt("what is your total marks?")
let obtainedmarks = prompt("what is your obtained marks?")

let percentage = obtainedmarks /totalMarks *100;

let Grade =

alert(percentage +"%")

if(percentage >= 80){
    alert("your grade is A+")
}else if(percentage >= 70 ){
    alert("your grade is A")
}else if(percentage >= 60 ){
    alert("your grade is B")
}else if(percentage >= 50 ){
    alert("your grade is C")
}else if(percentage >= 40 ){
    alert("your grade is D")
}else if(percentage >= 30 ){
    alert("your grade is E")
}else if(percentage >= 20 ){
    alert("Fail")
}