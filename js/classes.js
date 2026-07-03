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
    
    // Set time using Time object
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
    
    // Substract time using Time object
    substractTime(time) {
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
    
    // Format time in "hh:mm:ss" format
    toString() {
        // Eg,  5 -> "05", 12 -> "12"
        const pad = (num) => String(num).padStart(2, '0');
        return `${pad(this.hours)}:${pad(this.minutes)}:${pad(this.seconds)}`;
    }
}

//Type of events like "spent 30 minutes", 
//"turned off the extention" etc
export const Type = Object.freeze({
    TIME_USE: "Траты времени",
    WORK_USE: "Режим работы",
    BLACK_LIST_EDIT: "Черный список",
    LIMIT_EDIT: "Ежедневный лимит",


});

// TODO: implement this class including work mode descriptions saving
//Represents one event like "03.07.2024 Режим работы: пользователь включил режим работы на 30 минут"
export class Event {
    constructor(timestamp, type, description) {
        if (timestamp instanceof Date) this.timestamp = timestamp;
        if (type === Type) this.type = type;
        this.description = description;
    }
    
    // Format transaction for saving in time log
    toString() {
        return `${this.timestamp} ${this.type}: ${this.description}`;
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

// Convert seconds to Time object
export function secondsToTime(seconds) {
    const hours = Math.floor(seconds / 3600);
    seconds %= 3600;
    const minutes = Math.floor(seconds / 60);
    seconds %= 60;
    return new Time(hours, minutes, seconds);
}
