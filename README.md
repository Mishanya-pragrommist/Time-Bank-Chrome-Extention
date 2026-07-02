# Welcome to Time Bank!
This is a Chrome extension intended to make controlling time on social media easier.
In which exact way? Let me explain in details.

## 1. What is Time Bank?
The main working principle of Time Bank is that it converts your time into a currency. 
Every day you receive some time for social media, and you can spend it the way you want.
For example, if you have 2 hours, you can spend 30 minutes in morning,
then another 30m before dinner, and the rest while you're relaxing after work/studying/anything else.
However, when time is over, the websites you set constraints to will be blocked without any mercy; 
so you'll be forced either to wait until tomorrow or delete the extension (which is the way for losers).
Therefor user is forced to reconsider their attitude towards time, 
since it is a resource that tends to be easily spent and
is not so easy to restore.

## 2. How to work with it?

### 2.1 Beginner's guide
Before using Time Bank, lets setup it by following next steps.
1. Open Settings (Настройки) page.
2. Set the daily limit. It shows how much time you will receive every day.
3. Go to page Black list (Черный список). Enter all websites you want to set
time-constraints to.

Now we're ready to work! Process flow is mainly like following:
- you enter time you want to spend on social medias in the timer;
- then you press "Start" button and enjoy your time;
- after the time is gone, you'll hear a sound, a popup will appear and the content on all websites from blacklist will be blocked. 

Overall you can: a) repeat this cycle until you run out of time; b) switch to work mode;
c) do other stuff that doesn't involve social medias (e.g. touch some grass).

### 2.2 Functions of timer
There are 4 preset buttons near the timer. They make it more comfortable to enter time quickly.

While you're watching your content, you can pause and/or stop timer at any moment.

Pausing timer means that your time is not wasting but websites are blocked. It's useful when you went for dinner in the middle of scrolling
and don't want to lose time whilst eating.

If timer is stopped, the rest of the time will be returned to account,
and websites from blacklist will be blocked as well.
Useful when you consciously decided to stop doomscrolling and maybe even be productive. 

### 2.3 Work mode
In [[#2) How to work with it?|paragraph #2]] some work mode was mentioned, so it's good to talk about it. 
Basically, this is a mode which allows you to use social medias 
for work/studying purposes. While it's active, the time from your
current account won't be subtracted.

To activate work mode, go to Work mode page (Режим работы), 
enter the amount of time (same principles as for main page), and
the description of what you're going to do. After that press "Start". 
The description must contain more than 20 symbols excluding punctation and special marks. 

*DEVELOP NOTE: it would be nice if this also could block news feed + recommendations and allowed searching manually. 
However, this looks more like an separate project (smth like YoutubeController).
And also different social medias would require different blocking scripts.
Currently, it's only user's responsibility not to use work mode for doom-scrolling;
therefore, it's the most vulnerable place in the project. Sadly =(*

## 3. Spendings journal
On Spendings Journal page (Журнал трат) you can see all 
your transactions: when you subtracted it, when you started/stopped timer,
when you turned off the extension and so on.
More details about what data is collected is in the paragraph #6.

## 4. Data usage
The Time Bank stores all your daily time usages in local storage, 
along with events like "work mode launched for a certain number of minutes", 
"extension disabled", "time spent on the website" and so on.
**Your personal data (such as entered passwords, email addresses, even) 
is NOT stored here**, and no information is send to third-party servers, 
as no Time Bank servers exists. Your privacy is safe )

After deleting the extension, all this information will be
deleted from local storage.

Also, currently, no registration and authorization is needed for normal work.
In future, it might be implemented to synchronize the data between
different devices.


