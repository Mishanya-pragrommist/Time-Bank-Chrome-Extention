//Represents time in "hh:mm:ss" format
export class Time {
    constructor(hours, minutes, seconds) { 
        this.seconds = seconds || 0;
        this.minutes = minutes || 0;
        this.hours = hours || 0;
    }
    
    // Set seconds, minutes and hours separately
    set(seconds, minutes, hours) {
        this.seconds = seconds || 0;
        this.minutes = minutes || 0;
        this.hours = hours || 0;
    }
    
    // Set time using another Time object
    setTime(time) {
        this.seconds = time.seconds;
        this.minutes = time.minutes;
        this.hours = time.hours;
    }
    
    // Set all values to 0
    reset() {
        this.seconds = 0;
        this.minutes = 0;
        this.hours = 0;
    }
    
    // Add seconds, minutes and hours separately
    add(seconds, minutes, hours) {
        if (seconds !== undefined) {
            this.seconds += seconds;
            if (this.seconds >= 60) {
                const extraMinutes = Math.floor(this.seconds / 60);
                this.seconds -= 60 * extraMinutes;
                this.minutes += extraMinutes;
            }
        }
        
        if (minutes !== undefined) {
            this.minutes += minutes;
            if (this.minutes >= 60) {
                const extraHours =  Math.floor(this.minutes / 60);
                this.minutes -= 60 * extraHours;
                this.hours += extraHours;
            }
        } 
        
        if (hours !== undefined) this.hours += hours;
    }
    
    // Add time using Time object
    addTime(time) {
        this.add(time.seconds, time.minutes, time.hours);
    }
    
    // Subtract time. If not enough time, a RangeError is thrown
    subtract(seconds, minutes, hours) {
        // If not enough time, throw an error
        if (this.toSeconds() < 
            (seconds + minutes * 60 + hours * 3600)) {
            throw new RangeError("Недостаточно времени для снятия");
        }
        
        this.seconds -= seconds;
        if (this.seconds < 0) {
            this.seconds *= -1;
            const extraMinutes = Math.ceil(this.seconds / 60);
            this.minutes -= extraMinutes;
            this.seconds = 60 * extraMinutes - this.seconds;
        }
        
        if (minutes !== undefined && minutes > 0) this.minutes -= minutes;
        if (this.minutes < 0) {
            this.minutes *= -1;
            const extraHours = Math.ceil(this.minutes / 60);
            this.hours -= extraHours;
            this.minutes = 60 * extraHours - this.minutes;
        }
        
        if (hours !== undefined && hours > 0)  this.hours -= hours;
    }
    
    // Subtract time using Time object
    subtractTime(time) {
        this.subtract(time.seconds, time.minutes, time.hours);
    }
     
    // Round time to minutes in smaller side
    floor() { this.seconds = 0; }
    
    // Increase time by 1 second
    up() {
        this.seconds++;
        if (this.seconds >= 60) {
            this.seconds = 0;
            this.minutes++;
        }
        if (this.minutes >= 60) {
            this.minutes = 0;
            this.hours++;
        }
    }
    
    // Decrease time by 1 second. If not enough time, a RangeError is thrown
    down() {
        if (this.hours <= 0 &&
            this.minutes <= 0 &&
            this.seconds <= 0) {
            throw new RangeError("Time.down(): Недостаточно времени");
        }
        this.seconds--;
        if (this.seconds < 0) {
            this.seconds = 59;
            this.minutes--;
        }
        if (this.minutes < 0) {
            this.minutes = 59;
            this.hours--;
        }
    }
    
    // Return time in seconds
    toSeconds() {
        return this.seconds + this.minutes * 60 + this.hours * 3600;
    }

    // Convert seconds to Time object
    static secondsToTime(seconds) {
        const hours = Math.floor(seconds / 3600);
        seconds %= 3600;
        const minutes = Math.floor(seconds / 60);
        seconds %= 60;
        return new Time(hours, minutes, seconds);
    }

    // Format time in "hh:mm:ss" format
    toString() {
        // Eg,  5 -> "05", 12 -> "12"
        const pad = (num) => String(num).padStart(2, '0');
        return `${pad(this.hours)}:${pad(this.minutes)}:${pad(this.seconds)}`;
    }
}

export class Timer {
    
    // Set current timer state as IDLE (equals to 1)
    static IDLE() { return 1; }
    
    // Set current timer state as RUNNING (equals to 2)
    static RUNNING() { return 2; }
    
    // Set current timer state as PAUSED (equals to 3)
    static PAUSED() { return 3; }
    
    constructor(hours, minutes, seconds) {
        this.time = new Time(hours, minutes, seconds);
        this.state = Timer.IDLE();
    }

    hasTime() { return this.time.toSeconds() > 0; }
    
    // Set seconds, minutes and hours separately
    set(seconds, minutes, hours) {
        this.time = new Time(hours, minutes, seconds);
    }
    
    // Set time using Time object
    setTime(time) {
        this.time.seconds = time.seconds;
        this.time.minutes = time.minutes;
        this.time.hours = time.hours;
    }
    
    // Set time to 0 and state to IDLE
    reset() {
        this.time.reset();
        this.state = Timer.IDLE();
    }


    // Start timer in separate thread.
    // TODO: implement this method
    start() {
        this.state = Timer.RUNNING();
        console.log("Timer started working. state: ", this.state);
    }
    
    // Pause timer
    // TODO: implement it
    pause() {
        this.state = Timer.PAUSED();
        console.log("Timer paused. isRunning: ", this.state);
    }
    
    // Continue timer after pause().
    // TODO: implement it
    resume() {
        this.state = Timer.RUNNING();
        console.log("Timer is resumed");
    }
    
    // Stop timer if it was running.
    // TODO: implement it
    stop() {
        this.state = Timer.IDLE();
        console.log("Timer stopped. Rest: ", this.time.toString(), "; state: ", this.state);
    }
}



// TODO: 1) implement 3 following classes

// Current timer's and account state.
// Is saved in localStorage every time it gets changed
export class AccountState {
    // TODO: reading from localStorage
    constructor(account, timer, workModeTimer, isPeriodAvailable) {
        this.account = account || new Time(0, 0, 0);
        this.timer = timer || new Timer();
        this.workModeTimer = workModeTimer || new Timer();
        this.isPeriodAvailable = isPeriodAvailable || true;
    }
}

// Static data which won't be changed as often as AccountState data.
// Contains limit, black list and setting period. <br>
// Note: user is not allowed to change settings period data like its terms
export class Settings {
    // TODO: reading from localStorage
    constructor(limit, blackList, isPeriodAvailable) {
        //this.limit = chrome.localStorage.getItem("settings").limit;
        this.limit = limit;
        this.blackList = blackList;
        this.isPeriodAvailable = isPeriodAvailable;
    }

}

// Contains time that user spent on each website from black list
export class Statistics {
    // TODO: reading from localStorage for initializing
    // <br>
    // Dictionary is used to save data in that format:<br>
    // <Website link>: <time spent there>.<br>
    // Only sites from black list must be saved here
    dict = new Map();
    constructor(dict) {
        this.dict = dict;
    }

    // Add new website and time spent there.
    // If site with such link is already there, add time
    add(link, time) {
        if (this.dict.has(link)) {
            this.dict.get(link).time.addTime(time);
            return;
        }
        this.dict.add(link, time);
    }

    remove(link) {
        this.dict.delete(link);
    }


}

