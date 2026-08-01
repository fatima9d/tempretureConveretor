let num1 = Number(prompt("Enter first number:"));
let num2 = Number(prompt("Enter second number:"));
let operation = prompt("Enter operation (+, -, *, /):");

if(operation == "+"){
     console.log(`result:${num1}+${num2}=`,num1+num2);
}else if(operation == "-") {
      console.log(`result:${num1}-${num2}=`,num1-num2);
}else if(operation == "*") {
      console.log(`result:${num1}*${num2}=`,num1*num2);
}else if(operation == "/") {
      if(num2 != 0){
      console.log(`result:${num1}/${num2}=`,num1/num2);}
      else{console.log("can't devide to zero");}
}else{
    console.log("Invalid operation");
    
}