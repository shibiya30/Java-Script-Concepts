//  create run function button 


/* //  Select Run Example button
const runButton = document.querySelector("button");

// Create Output area
const output = document.createElement("p");

//  Add click event
runButton.addEventListener("click", function () {

    // Function example code
    function greet() {
        return "Welcome!";
    }

    // Call the function
    const result = greet();

    // Display output
    output.textContent = "Output: " + result;

});

// 4. Add Output to HTML
runButton.after(output); */





 
// function 

const functionRunBtn = document.getElementById("functionRunBtn");
const outputDiv = document.getElementById("output");

// add click event
functionRunBtn.addEventListener("click", function() {  
    console.log("Welcome!");
    outputDiv.innerText = "Welcome!";
});




 /* //  create without function button 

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

 */