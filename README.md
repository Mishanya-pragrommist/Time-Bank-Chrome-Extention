<div align="center">
    <img src="images/icon%20128px.png" width="128" alt="Time Bank icon">
</div>

<h1 align="center">Time Bank Chrome Extension</h1>

![main page](for_readme/main_page.png)

**Time Bank** is a Chrome extension intended to make controlling time on 
social media easier.

Every day you receive some amount of time 
for social media, and you can spend it the way you want.
For example, if you have 2 hours, you can spend 30 minutes in morning,
then another 30m before dinner, and the rest while you're relaxing after work/studying/anything else.

When time is over, the websites you set constraints to will
be blocked; then you'll be forced to wait until tomorrow 
(or delete the extension, which is not helpful in long terms).

The main philosophy of the program:
> Your time is your currency,
and you should spend it wisely as it's not a recoverable resource.

___

## 2. Installation

1) Download the extension from GitHub:
    ```bash
    git clone https://github.com/Mishanya-pragrommist/Time-Bank-Chrome-Extention.git
    ```

2) Go to Extensions management in your account: `chrome://extensions/`
3) Press "Load unpacked extension" (Загрузить распакованное расширение).
4) Choose the folder Time-Bank-Chrome-Extension which was downloaded in point 1).
5) Activate it.

Now we're ready to use it.

## 3. How to use it?

First of all, lets set it up by following these steps.

1. Open Settings page (Настройки) (fig. 1).

    <details align="center">
        <summary>Figure 1 - Settings page</summary>
        <img src="for_readme/settings.png" alt="Settings page">
    </details>

2. Press "Update" ("Обновить") button and set the daily limit.
It shows how much time you will receive every day.
3. Go to page Black list (Черный список). Enter all websites 
you want to set time-constraints to (fig. 2).
    
    
<details align="center">
    <summary>Figure 2 - Black list page</summary>
    <img src="for_readme/settings.png" alt="Settings page">
</details>

Process flow mainly looks like that:
- you enter time you want to spend on social medias in the timer;
- you press "Start" button and enjoy content;
- after the time is gone, you'll hear a sound,
a popup will appear and the content on all websites from blacklist
will be blocked.

(screen of how working extension works)

While you're watching your content, you can pause and/or
stop timer at any moment.

**Pausing timer** means that your time is not wasting but 
websites are blocked. It's useful when you, for example,
went for dinner in the middle of scrolling and don't want to
lose time whilst eating.

**Stopping timer** means that the rest of the time will be
returned to account, and websites from blacklist will be
blocked as well. Useful when you consciously decided 
to stop doomscrolling and maybe be productive.

## 4. Features

- Time account
- Timer with presets
- Blocking banned sites' content without ways to unblock it manually
- Work mode, which allows to use banned sites without wasting your time
- Statistics on user's spendings
- 


## 4. Data usage and privacy
The Time Bank stores all your daily time usages in local storage, 
along with events like "work mode launched for a certain number of minutes", 
"extension disabled", "timer was stopped" and so on.
**Your personal data (such as entered passwords, email addresses, even) 
is NOT stored**, and no information is sent to third-party servers, 
as no Time Bank servers exist.

After deleting the extension, all this information will be
deleted from local storage.

Also, currently, no registration and authorization is needed for normal work.
In future, it might be implemented to synchronize the data between
different devices.
---

## 5. Technologies used
This extension is written with the standard web-development languages:
- HTML to build popups;
- CSS to stylize popups;
- JavaScript to make all this stuff working.
---

## Architecture

On figure (#) you can see what Time Bank consists of

![Figure # Project structure](for_readme/project_structure.png)

The Time Bank consists of following elements:
1. HTML-pages (in 'html' folder).
2. JS scripts for specific pages (main.js, settings.js, work mode.js).
3. Content scripts which are inserted into pages to block 
their content for amount of time ~~(insert them when they'll be present)~~.
4. Background script which synchronizes all other scripts and 
manages localStorage. This is the core of the program.
5. File classes.js which contains main classes + some
useful functions.  

The file **classes.js** contains following stuff:
* class Time created to handle time using seconds, minutes and hours;
* class Timer which uses Time class;
* custom Type which represents a type of event like "TIME_SPEND", "BLACK_LIST_EDIT" and so on;
* class Event to represent one event in format like "03.02.2023 Time spending: user activated timer for 30 min";
* function secondsToTime() to convert seconds into Time object.



---
## Roadmap

1. 


---
# Some stuff to use later

## 2.3 Work mode
If you need to use
Basically, this mode allows you to use social media
for work/studying purposes. While it's active, the time from your
current account won't be subtracted.

To activate work mode, go to Work mode page (Режим работы),
enter the amount of time (same as for main page), and
the description of what you're going to do, then press "Start".
The description must contain more than 40 symbols excluding punctation and special marks.

*DEVELOP NOTE: it would be nice if this also could block news feed + recommendations and allowed searching manually.
However, this looks more like an separate project (smth like YoutubeController).
And also different social medias would require different blocking scripts.
Currently, it's only user's responsibility not to use work mode for doom-scrolling;
therefore, it's the most vulnerable place in the project. Sadly =(*
---
