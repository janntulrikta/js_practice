// ex 20
const person = {nameFirst:"Jamal", nameLast:"Ahmed", age:30, profession:"Teacher"};
	

	document.getElementById('object').innerHTML = person.nameFirst + ' '+ person.nameLast + ' is ' + person.age + ' years ' + 'old.';

// ex 19

let n_1 = 10;
let n_2 = 20;
let result = n_1 > n_2;

	document.getElementById('compair').innerHTML = "is 10 greater than 20 ?" + result;

// ex 18
let students= ['jamal', 'kamal', 'rofik', 'shofik'];

function studentName(students){
	document.getElementById('s_name').innerHTML = "The third name on my array list is " + students[2]+".";
}
// ex 17
let word1, word2;

 	word1 = 'Hello ';
 	word2 = 'World!';
	word1 += word2;

function plusString(){
	document.getElementById('string').innerHTML = word1;
}
// ex 16
let number1, number2;

 	number1 = 10;
 	number2 = 5;
	number1 *= number2;

function showResult(){
	document.getElementById('s_result').innerHTML = number1;
}

// ex 15
let address = "Dhaka, Bangladesh"
function showAddress(){
	document.getElementById('s_address').innerHTML = "The address is" + " " + address + ".";
}

// ex 14
function showHideSearch(s_form) {

	const content = document.getElementById('s_form');
	if(content.style.display == "none"){
		content.style.display = "block";
	} else {
	content.style.display = "none";
	}

}
// ex 13
let a, b, c, d, e, f, g;
a = 4; 
b = 10;  
c = 2; 
d = 8; 
e = b-a;
f = e / c;
g = f + d;
document.getElementById('stmnt').innerHTML = "Here, the value of [{(10-4)/2}+8] is " + g + "."
// ex 11
function alertMessage(){
window.alert("Hello World!")
}

// ex 10
function changeColor(){
	document.getElementById('ch_color').style.color = "red"
}
// ex 9
function changeColor(){
	document.getElementById('ch_color').style.color = "red"
}
// ex 8
function changeFont(){
	document.getElementById('ch_font').style.fontSize = "50px"
}
// ex 7
function changeSize(){
	document.getElementById('ch_size').style.width = "100px"
}
// ex 6
function changeImg(){
	document.getElementById('ch_img').src = "images/img_2.jpg"
}
// ex 5
function bulbOn(){
	document.getElementById('on_off').src = "images/on.gif"
}

function bulbOff(){
	document.getElementById('on_off').src = "images/off.gif"
}
// ex 4
function showDate(){
	document.getElementById('s_date').innerHTML= Date()
}
// ex 3
function changeText(){
	document.getElementById('c_text').innerHTML="Hello World!"
}

// ex 2
function hideText(){
	document.getElementById('h_text').style.display = "none"
}

// ex 1
function showText(){
	document.getElementById('s_text').innerHTML="Hello World!"
}