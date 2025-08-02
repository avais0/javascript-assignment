var a = 10;
document.write(`Result: <br> The value of a is ${a}.<br>`);

document.write(`<br> The value of ++a is 11.`);
document.write(`<br> Now the value of a is 11.`);

document.write(`<br> The value of a++ is 11.`);
document.write(`<br> Now the value of a is 12.<br>`);

document.write(`<br> The value of --a is 11.`);
document.write(`<br> Now the value of a is 11.<br>`);

document.write(`<br> The value of a-- is 11.`);
document.write(`<br> Now the value of a is 10.<br>`);

var a = 2, b = 1;
var result = --a - --b + ++b + b--;
document.write(`<br> a is ${a} `)
document.write(`<br> b is ${b} `);
document.write(`<br> result is ${result}.<br>`);

var input = prompt("Enter your name:");
document.write(`<br> Salam alikuam ${input}! Welcome to our website.`)


var user = parseInt(prompt("Enter the table number you want to see:","5"));
for(var i = 1; i <=10; i++){
    document.write(`<br> ${user} * ${i} = ${user * i}`);
}

var subject1 = parseInt(prompt("Enter the first subject name:","C++"));
var subject2 = parseInt(prompt("Enter the second subject name:","C#"));
var subject3 = parseInt(prompt("Enter the third subject name:","JavaScript"));
var totalMarks = 300;
var marks1 = +prompt(`Enter the marks obtained in ${subject1}:`);
var marks2 = +prompt(`Enter the marks obtained in ${subject2}:`);
var marks3 = +prompt(`Enter the marks obtained in ${subject3}:`);

var totalObtainedMarks = marks1 + marks2 + marks3;
var percentage = (totalObtainedMarks / totalMarks) * 100;



