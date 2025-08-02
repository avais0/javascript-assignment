var a = 3;
var b = 5;
var c =a + b;
document.write("The sum of " + a + " and " + b + " is " + c + ".");

//subtraction
var a = 5;
var b = 3;
var c = a - b;
document.write(`<br> the sub of ${a} and ${b} is ${c}`)

//multiplication
var a = 3;
var b = 5;
var c = a * b;
document.write(`<br> the multiplication of ${a} and ${b} is ${c}`)

//division
var a = 3;
var b = 5;
var c = a / b;
document.write(`<br> the division of ${a} and ${b} is ${c}`)

//modulus
var a = 3;
var b = 5;
var c = a % b;
document.write(`<br> the modulus of ${a} and ${b} is ${c}`)

var number = 5;
document.write( `<br> ${number}`)
// increment
number++;
document.write(`<br> after incrementing, the value is ${number}`)
//add 7 to the varible
number += 7;
document.write(`<br> after adding 7, the value is ${number}`)
//decrement
number--;
document.write(`<br> after decrementing, the value is ${number}`)
//the we modulus of the number of variable by 3
number %= 3;
document.write(`<br> after modulsing the remender of ${number } by 3 is ${number}`);

var ticketPrice = 600;
var totleTicket = 5;
var totalCost = ticketPrice * totleTicket;
document.write(`<br> total cost to buy  ${totleTicket} to a movies is ${totalCost} pkr`);

//table of 4
var table = 4;
for(var i= 1; i <=10; i++){
    document.write(`<br> ${table} * ${i} = ${table * i} `)
}


//temperature conversion

let celsius = 25;
let fahrenheitFromCelsius = (celsius * 9 / 5) + 32;
document.write(`<br> ${celsius}°C is ${fahrenheitFromCelsius}°F`);
let fahrenheit = 77;
let celsiusFromFahrenheit = (fahrenheit - 32) * 5 / 9;
document.write(`<br> ${fahrenheit}°F is ${celsiusFromFahrenheit}°C`);

var item1Price 
var item2Price ;   
var orderedQuantity1 ;
var orderedQuantity2 ;
var shippingChargees;

item1Price = 650;
item2Price = 100;
orderedQuantity1 = 3;
orderedQuantity2 = 7;
shippingChargees = 100;
var totalCost = (item1Price * orderedQuantity1) + (item2Price * orderedQuantity2) + shippingChargees;
document.write(`<br> total cost of your order is ${totalCost} pkr`);


var totalMarks = 980;
var marksObtained = 804;
var persentage = (marksObtained / totalMarks) * 100;
document.write(`<br> <br> total marks: ${totalMarks} <br> marks obtained: ${marksObtained} <br> percentage: ${persentage}%`);

var usDollar = 10;
var saudiRiyal = 25;
var totalCurrencyInPKR = (usDollar * 104.80) + (saudiRiyal * 28);
document.write(`<br> <br> total currency in PKR: ${totalCurrencyInPKR}`);

var currentYear = 2025;
var birthYear = 2004;
var age = currentYear - birthYear;
document.write("<br> <br> current year: " + currentYear + "<br> birth year: " + birthYear + "<br> age: " + age);

var radius = 20;
var circumference = 2 * Math.PI * radius;
document.write("<br> <br> radius: " + radius + "<br> circumference: "
    + circumference);
var area = Math.PI * radius * radius;
document.write("<br> area: " + area);


// The lifetime supply calculator
var favoriteSnack = "chocolate";
var currentAge = 21;
var maximumAge = 65;
var estimatedAmountPerDay = 2;
var totalSupply = (maximumAge - currentAge) * 365 * estimatedAmountPerDay;
document.write(`<br> <br> favorite snack:${favoriteSnack} <br> current age: ${currentAge} <br> maximum age: ${maximumAge} <br> estimated amount per day: ${estimatedAmountPerDay} <br> you will need ${totalSupply} ${favoriteSnack} to last you until the ripe old age of ${maximumAge}.`);












