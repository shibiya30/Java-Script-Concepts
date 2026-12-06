//  create run function button 

const functionRunBtn = document.getElementById("functionRunBtn");
const outputDiv = document.getElementById("output");

// add click event
functionRunBtn.addEventListener("click", function() {  
    console.log("Welcome!");
    outputDiv.innerText = "Welcome!";
});

//  create without function button 

const withoutFun = document.getElementById("withoutFun");
const withFun = document.getElementById("withFun");


withoutFunBtn.addEventListener("click", function() {
     // add click event
   
    console.log("Welcome!"); 
    console.log("Welcome!"); 
    console.log("Welcome!"); 
    wutOutput.innerText = "welcome"!;
});


// create with function 

function welcome() {
    console.log("Welcome!");
}

// add click event
withFun.addEventListener("click", function() {
    console.log("--- With Function ---");
    welcome(); // 1
    welcome(); // 2
    welcome(); // 3
});

