const display = document.querySelector(".output");
const buttons = document.querySelectorAll(".calculator button");
const errorMsg = document.querySelector("#error");
const operators = ["+","-","x","÷"];
let displayTextArr;

buttons.forEach(button => {
    button.addEventListener('click', handeBtnClick);
});
function isCharDigit(str) {
    const code = str.codePointAt(0);
    return code >= 48 && code <= 57; 
}
function clearDisplay(){
    display.textContent = "";
}
function handeBtnClick(event){
    errorMsg.textContent = ""
    displayTextArr = display.textContent.split(" ");
    displayTextArr = displayTextArr.filter(element => element !== "");
    let buttonText = event.target.textContent;
    if (buttonText == "C"){
        clearDisplay();   
    }
    
    else if (buttonText == "←"){
        displayTextArr.pop();
        display.textContent = displayTextArr.join("");
    }
    else if (buttonText == "="){
        display.textContent = solveEquation(displayTextArr);
    }
    else{
        if (isCharDigit(buttonText) || buttonText == "."){
            display.textContent += buttonText;
        }
        else{
            display.textContent += " " + buttonText + " ";
        }
        
    }
    displayTextArr = display.textContent.split(" ");
    displayTextArr = displayTextArr.filter(element => element !== "");
    if (displayTextArr.length == 3 ){
        display.textContent = solveEquation(displayTextArr);
    }
}

function solveEquation(displayTextArr){
    let op = displayTextArr[1];
    let a = Number(displayTextArr[0]);
    let b = Number(displayTextArr[2]);
    console.log(displayTextArr)
    if (operators.includes(op)){
        switch (op){
            case "+": return a + b;
            case "-": return a - b;
            case "x": return a * b;
            case "÷": return a / b;
        }
    }
    else{
        clearDisplay();
        errorMsg.textContent = "ERROR";
    }
}   

