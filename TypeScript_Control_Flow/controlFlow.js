//* If ...else
var age = 30;
if (age >= 18) {
    console.log('You are Adult');
}
else {
    console.log('You are under age');
}
//* if ...else if ...else
var marks = 70;
if (marks >= 80 && marks <= 100) {
    console.log('A');
}
else if (marks >= 60 && marks <= 79) {
    console.log('B');
}
else {
    console.log('C');
}
//* For loop
for (var i = 0; i <= 5; i++) {
    console.log(i);
}
//* while loop
var num = 1;
while (num < 5) {
    console.log(num);
    num++;
}
//* Switch statement
var role = 'admin';
switch (role) {
    case 'admin':
        console.log('Full Access');
        break;
    case 'user':
        console.log('Limited Access');
        break;
    default:
        console.log('No Access');
}
