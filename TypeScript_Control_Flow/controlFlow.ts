//* If ...else
let age: number = 30;
if(age >= 18){
    console.log('You are Adult');
}
else{
    console.log('You are under age');
}

//* if ...else if ...else
let marks: number = 70;
if(marks >= 80 && marks <= 100){
    console.log('A');
}
else if(marks >= 60 && marks <= 79){
    console.log('B');
}
else{
    console.log('C')
}

//* For loop
for (let i = 0; i <= 5; i++){
    console.log(i);
}

//* while loop
let num: number = 1;
while(num < 5){
    console.log(num);
    num++;
}

//* Switch statement
let role: string = 'admin';
switch(role){
    case 'admin':
        console.log('Full Access');
        break;
    case 'user':
        console.log('Limited Access');
        break;
    default:
        console.log('No Access');
}