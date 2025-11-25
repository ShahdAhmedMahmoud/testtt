
// positional arguments
// function getavg(num1,num2){
//     console.log({num1,num2});
//     let sum= num1+num2;
//     let avg= sum/2;
//     console.log(avg);
// }
// getavg(10,20);

//named arguments
function getavg({num1=5,num2=15}={}){
    console.log({num1,num2});
    let sum= num1+num2;
    let avg= sum/2;
    console.log(avg);
}
getavg();

let x= "123";
let y= Number(x);
console.log(typeof y);
let z = y+7;
console.log(z);