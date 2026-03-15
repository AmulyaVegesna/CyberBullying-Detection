// Dataset of social media comments
const dataset = [
{text:"you are stupid", label:"bullying"},
{text:"i hate you", label:"bullying"},
{text:"you are ugly", label:"bullying"},
{text:"loser", label:"bullying"},
{text:"moron", label:"bullying"},
{text:"shut up", label:"bullying"},
{text:"nobody likes you", label:"bullying"},
{text:"kill yourself", label:"bullying"},
{text:"trash person", label:"bullying"},

{text:"have a nice day", label:"normal"},
{text:"great work", label:"normal"},
{text:"you are amazing", label:"normal"},
{text:"good job", label:"normal"},
{text:"happy birthday", label:"normal"},
{text:"well done", label:"normal"},
{text:"keep going", label:"normal"},
{text:"let's study together", label:"normal"}
];

function detectBullying(){

let inputText = document.getElementById("postInput").value.toLowerCase();

let bullyingScore = 0;
let normalScore = 0;

dataset.forEach(item => {

if(inputText.includes(item.text)){

if(item.label === "bullying"){
bullyingScore++;
}
else{
normalScore++;
}

}

});

let result = document.getElementById("result");

if(inputText.trim() === ""){
result.innerHTML = "⚠ Please enter a post.";
result.style.color = "orange";
return;
}

if(bullyingScore > normalScore){
result.innerHTML = "⚠ Cyberbullying Detected";
result.style.color = "red";
}
else{
result.innerHTML = "✅ Safe Post";
result.style.color = "green";
}

}