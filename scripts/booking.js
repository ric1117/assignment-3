
/********* create variables *********/

let dailyRate = 35;
let dayCounter = 0;

const days = document.querySelectorAll(".day-selector li");
const fullButton = document.getElementById("full");
const halfButton = document.getElementById("half");
const clearButton = document.getElementById("clear-button");
const calculatedCost = document.getElementById("calculated-cost");


/********* colour change days of week *********/

days.forEach(function(day) {

    day.addEventListener("click", function() {

        if (day.classList.contains("clicked")) {
            day.classList.remove("clicked");
            dayCounter--;
        } else {
            day.classList.add("clicked");
            dayCounter++;
        }

        calculate();

    });

});


/********* clear days *********/

clearButton.addEventListener("click", function() {

    days.forEach(function(day) {
        day.classList.remove("clicked");
    });

    dayCounter = 0;
    calculate();

});


/********* change rate *********/

halfButton.addEventListener("click", function() {

    dailyRate = 20;

    halfButton.classList.add("clicked");
    fullButton.classList.remove("clicked");

    calculate();

});


fullButton.addEventListener("click", function() {

    dailyRate = 35;

    fullButton.classList.add("clicked");
    halfButton.classList.remove("clicked");

    calculate();

});


/********* calculate *********/

function calculate() {

    calculatedCost.textContent = dayCounter * dailyRate;

}

