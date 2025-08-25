let input = document.getElementById('inputBox');
let buttons = document.querySelectorAll('button');

let string = "";
const validChars = "0123456789+-*/.%";

buttons.forEach(button => {
  button.addEventListener('click', (e) => {
    let value = e.target.innerHTML;

    if (value === '=') {
      try {
         
        string = Function('"use strict";return (' + string + ')')();
        input.value = string;
      } catch {
        input.value = "Error";
        string = "";
      }
    } 
    else if (value === 'AC') {
      string = "";
      input.value = string;
    } 
    else if (value === 'DEL') {
      string = string.slice(0, -1);
      input.value = string;
    } 
    else {
      
      if ([...value].every(ch => validChars.includes(ch))) {
        string += value;
        input.value = string;
      }
    }
  });
});
// comment