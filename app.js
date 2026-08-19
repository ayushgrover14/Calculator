let display=document.querySelector("#display");
let buttons=document.querySelectorAll("button");
let justCalculated=false;
buttons.forEach(function(button){
    button.addEventListener("click",function(){
        if(button.innerText==="="){
            let expression=display.innerText;
   expression= expression.replace("×","*");
  expression= expression.replace("÷","/");
    display.innerText=eval(expression);
    justCalculated=true;
  }
  else if(justCalculated && Number(button.innerText)||button.innerText==="0"|| button.innerText==="."){

    display.innerText=button.innerText;
    justCalculated=false;
  }
    else if(button.innerText==="C") {
display.innerText="0";
        }
        else if(display.innerText==="0") {
            display.innerText=button.innerText;
        }
      
        else {
  display.innerText= display.innerText + button.innerText;
        }
    
    });
});


document.addEventListener("keydown", function(event) {

    let key = event.key;

    if (key === "/") {
        key = "÷";
    }

    if (key === "*") {
        key = "×";
    }

    if (key === "Enter") {
        key = "=";
    }

    buttons.forEach(function(button) {

        if (button.innerText === key) {
            button.click();
        }

    });

});