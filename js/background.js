// background.js
import * as Classes from "./classes.js";

// Creating global objects
// There also will be black list and stuff for workmode 

/* ===================================================================
   Main.js
   =================================================================== */

// TODO 1: wrap such data in AccountState class.
// TODO 2: add Settings class to save and read black list and limit
// TODO 3: add Statistics class

const mainTime = new Classes.Time(2, 20, 0);
const timer = new Classes.Timer(0, 0, 0);
// Buttons
let startPauseTimerBtnColor = "grey";
let startPauseTimerBtnText = "Запустить";
let stopTimerBtnColor = "grey";
let presetsColor = "orange";

console.log("Background script started!");

// Listen requests from main.js
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    // TODO: add handling localStorage (LS):
    //  reading current account state and timer, settings; saving such data

    // Send data to main.js
    if (request.action === "MAIN_GET_TIME_DATA") {
        // TODO: add reading from LS
        sendResponse({
            mainSeconds: mainTime.toSeconds(),
            timerSeconds: timer.time.toSeconds(),
            timerState: timer.state,
            
            startPauseTimerBtnColor: startPauseTimerBtnColor,
            startPauseTimerBtnText: startPauseTimerBtnText,
            stopTimerBtnColor: stopTimerBtnColor,
            presetsColor: presetsColor
        });
    }
    
    if (request.action === "MAIN_START_TIMER") {
        // TODO: add saving timer state
        timer.start();
        sendResponse({ status: "success" });
    }
    
    // Get data from main.js and save it in background
    if (request.action === "MAIN_UPDATE_TIME_DATA") {
        const payload = request.payload;
        
        // Convert received seconds to Time objects
        mainTime.setTime(Classes.Time.secondsToTime(payload.mainSeconds));
        timer.setTime(Classes.Time.secondsToTime(payload.timerSeconds));
        timer.state = payload.timerState;
        
        startPauseTimerBtnColor = payload.startPauseTimerBtnColor;
        startPauseTimerBtnText = payload.startPauseTimerBtnText;
        stopTimerBtnColor = payload.stopTimerBtnColor;
        presetsColor = payload.presetButtonsColor;
        
        console.log("#1 Data is synchronized");
        console.log("Account: ", mainTime.toString(), ", timer: ", timer.time.toString());
        
        sendResponse({ status: "success" });
    }
    
    return true; 
});
