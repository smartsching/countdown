"use strict";

const getElement = selector => document.querySelector(selector);

// holds the ID of the current interval timer so it can be cancelled
let timer = null;

// builds the countdown message for a future event and displays it
const displayCountdown = (eventName, eventDate, messageLbl) => {
    const displayDate = eventDate.toDateString();
    const today = new Date();

    // get the number of seconds between now and the event date
    let seconds = Math.floor((eventDate.getTime() - today.getTime()) / 1000);

    // event time has arrived - stop the timer
    if (seconds <= 0) {
        clearInterval(timer);
        timer = null;
        messageLbl.textContent = `Hooray! Today is ${eventName}! (${displayDate})`;
        return;
    }

    // days = seconds / 86400
    const days = Math.floor(seconds / 86400);
    seconds = seconds % 86400;

    // hours = seconds / 3600
    const hours = Math.floor(seconds / 3600);
    seconds = seconds % 3600;

    // minutes = seconds / 60
    const minutes = Math.floor(seconds / 60);
    seconds = seconds % 60;

    messageLbl.textContent = `${days} day(s), ${hours} hour(s), ` +
        `${minutes} minute(s), and ${seconds} second(s) until ` +
        `${eventName}! (${displayDate})`;
};

document.addEventListener("DOMContentLoaded", () => {

    getElement("#countdown").addEventListener("click", () => {
        const eventName = getElement("#event").value;
        const eventDateString = getElement("#date").value;
        const messageLbl = getElement("#message");

        // cancel any previous interval timer
        clearInterval(timer);
        timer = null;

        // make sure user entered event and date
        if (eventName == "" || eventDateString == "") {
            messageLbl.textContent = "Please enter both a name and a date.";
            return;
        }

        // convert event date string to Date object and check for validity
        const eventDate = new Date(eventDateString);
        if (eventDate.toString() == "Invalid Date") {
            messageLbl.textContent = "Please enter a valid date.";
            return;
        }

        // calculate days
        const today = new Date();
        const msFromToday = eventDate.getTime() - today.getTime();
        const msForOneDay = 24 * 60 * 60 * 1000; // hrs * mins * secs * milliseconds
        const daysToDate = Math.ceil(msFromToday / msForOneDay);

        // create and display message
        const displayDate = eventDate.toDateString();
        if (msFromToday > 0) {
            // future event - show countdown now, then update every second
            displayCountdown(eventName, eventDate, messageLbl);
            timer = setInterval(
                () => displayCountdown(eventName, eventDate, messageLbl), 1000);
        } else if (daysToDate == 0) {
            messageLbl.textContent = `Hooray! Today is ${eventName}! (${displayDate})`;
        } else {
            messageLbl.textContent = `${eventName} happened ` +
                `${Math.abs(daysToDate)} day(s) ago. (${displayDate})`;
        }
    });

    // set focus on first text box
    getElement("#event").focus();
});