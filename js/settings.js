import * as Classes from "./classes.js";

/* ============================================================================
   DOM elements 
   ============================================================================ */

// -- Buttons --
const updateLimitBtn = document.querySelector("[update-limit-btn]");

// -- Fields -- 
const limitField = document.querySelector("[js-limit]");

/* ============================================================================
   INITIALIZATION
   ============================================================================ */

limitField.disabled = "true";

/* ============================================================================
   EVENTLISTENERS for buttons
   ============================================================================ */

updateLimitBtn.addEventListener("click", () => {
    
});

limitField.addEventListener("input", () => {
    let hours = 0, minutes = 0, seconds = 0;
    
    if (limitField.value !== "") {
        const timerInput = limitField.value.split(":");
        hours = Number.parseInt(timerInput[0]) || 0;
        minutes = Number.parseInt(timerInput[1]) || 0;
        seconds = Number.parseInt(timerInput[2]) || 0;
    }
    
    
});
