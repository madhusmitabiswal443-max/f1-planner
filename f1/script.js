/*=====================================
        ELEMENT SELECTORS
=====================================*/

const $ = id => document.getElementById(id);

const plannerTable = $("plannerTable");
const taskBody = $("taskBody");
const daysRow = $("daysRow");

const progressFill = $("progressFill");
const progressText = $("progressText");

const teamSelect = $("teamSelect");

const taskInput = $("taskInput");
const addTaskBtn = $("addTaskBtn");

const prevWeek = $("prevWeek");
const nextWeek = $("nextWeek");
const currentWeek = $("currentWeek");

const radioMessage = $("radioMessage");
const newRadio = $("newRadio");

const motivationText = $("motivationText");

/*=====================================
        LOCAL STORAGE
=====================================*/

function save(key,value){

    localStorage.setItem(
        key,
        JSON.stringify(value)
    );

}

function load(key,defaultValue){

    const data =
    localStorage.getItem(key);

    return data ?

    JSON.parse(data)

    :

    defaultValue;

}

/*=====================================
        DATA
=====================================*/

let tasks =
load("tasks",[]);

let weekOffset =
load("weekOffset",0);

const teams={

    ferrari:{
        image:"ferrari.jpg",
        color:"#e10600"
    },

    mclaren:{
        image:"mclaren.jpg",
        color:"#ff8000"
    },

    redbull:{
        image:"redbull.jpg",
        color:"#1e5bff"
    },

    mercedes:{
        image:"mercedes.avif",
        color:"#00d2be"
    },

    rb:{
        image:"rb.avif",
        color:"#3157ff"
    },

    astonmartin:{
        image:"astonmartin.avif",
        color:"#006f62"
    },

    cadillac:{
        image:"cadillac.avif",
        color:"#1954ff"
    },

    williams:{
        image:"williams.avif",
        color:"#0090ff"
    },

    haas:{
        image:"haas.avif",
        color:"#bbbbbb"
    },

    audi:{
        image:"audi.avif",
        color:"#ff0000"
    },

    alpine:{
        image:"alpine.avif",
        color:"#ff4fd8"
    }

};

/*=====================================
      TEAM BACKGROUND
=====================================*/

function applyTeam(team){

    const info =
    teams[team];

    if(!info) return;

    document.body.style.backgroundImage=

    `url('${info.image}')`;

    document.documentElement
    .style.setProperty(

        "--accent",

        info.color

    );

    localStorage.setItem(

        "selectedTeam",

        team

    );

}

const savedTeam=

localStorage.getItem(

"selectedTeam"

)

||

"ferrari";

teamSelect.value=
savedTeam;

applyTeam(savedTeam);

teamSelect.addEventListener(

"change",

()=>{

    applyTeam(

        teamSelect.value

    );

}

);

/*=====================================
        RADIO
=====================================*/

const radios=[

"Engineer: Push now.",

"Engineer: Great pace.",

"Engineer: DRS enabled.",

"Engineer: Box this lap.",

"Engineer: Tyres look good.",

"Engineer: Stay focused.",

"Engineer: Fastest sector!",

"Engineer: Keep building the gap.",

"Engineer: Nice work."

];

newRadio.addEventListener(

"click",

()=>{

radioMessage.textContent=

radios[

Math.floor(

Math.random()

*

radios.length

)

];

}

);

/*=====================================
        MOTIVATION
=====================================*/

const motivation=[

"Consistency wins championships.",

"One lap at a time.",

"Trust the process.",

"Small gains become podiums.",

"Maximum attack.",

"Focus beats motivation.",

"Keep pushing.",

"Race yourself.",

"Leave excuses in the pit lane."

];

motivationText.textContent=

motivation[

Math.floor(

Math.random()

*

motivation.length

)

];
/*=====================================
        WEEK FUNCTIONS
=====================================*/

function getMonday(date){

    const d = new Date(date);

    const day = d.getDay();

    const diff = day === 0 ? -6 : 1 - day;

    d.setDate(d.getDate() + diff);

    d.setHours(0,0,0,0);

    return d;

}

function formatDate(date){

    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");

    return `${y}-${m}-${d}`;

}

function getWeekDates(){

    const monday =

    getMonday(
    new Date()
    );

    monday.setDate(

        monday.getDate()

        +

        weekOffset*7

    );

    const dates=[];

    for(

    let i=0;

    i<7;

    i++

    ){

        const d=

        new Date(monday);

        d.setDate(

        monday.getDate()

        +

        i

        );

        dates.push(d);

    }

    return dates;

}

/*=====================================
        HEADER DAYS
=====================================*/

function renderDays(){

    daysRow.innerHTML=

    "<th>Objectives</th>";

    const names=[

    "Mon",

    "Tue",

    "Wed",

    "Thu",

    "Fri",

    "Sat",

    "Sun"

    ];

    getWeekDates()

    .forEach(

    (date,index)=>{

        daysRow.innerHTML+=`

        <th>

        ${names[index]}

        <br>

        <small>

        ${date.getDate()}

        /

        ${date.getMonth()+1}

        </small>

        </th>

        `;

    });

}

/*=====================================
        ADD TASK
=====================================*/

function addTask(){

    const text=

    taskInput.value.trim();

    if(text==="")

    return;

    tasks.push({

        text,

        checks:{}

    });

    save(

    "tasks",

    tasks

    );

    taskInput.value="";

    renderTasks();

}

addTaskBtn.addEventListener(

"click",

addTask

);

taskInput.addEventListener(

"keypress",

e=>{

if(

e.key==="Enter"

){

addTask();

}

}

);

/*=====================================
        CHECKBOX
=====================================*/

function toggleCheck(

taskIndex,

date

){

tasks[taskIndex]

.checks[date]

=

!

tasks[taskIndex]

.checks[date];

save(

"tasks",

tasks

);

updateProgress();

}

/*=====================================
        DELETE TASK
=====================================*/

function deleteTask(index){

tasks.splice(

index,

1

);

save(

"tasks",

tasks

);

renderTasks();

}

/*=====================================
        RENDER TASKS
=====================================*/

function renderTasks(){

taskBody.innerHTML="";

const dates=

getWeekDates();

tasks.forEach(

(task,index)=>{

const row=

document.createElement(

"tr"

);

row.innerHTML=

`

<td class="objective-name">

${task.text}

</td>

`;

dates.forEach(

date=>{

const key=

formatDate(

date

);

const checked=

task.checks[key]

?

"checked"

:

"";

row.innerHTML+=`

<td>

<input

type="checkbox"

${checked}

data-task="${index}"

data-date="${key}"

>

</td>

`;

}

);

taskBody.appendChild(

row

);

row

.querySelector(

".objective-name"

)

.addEventListener(

"click",

()=>{

deleteTask(

index

);

}

);

}

);

document

.querySelectorAll(

'#plannerTable input[type="checkbox"]'

)

.forEach(

box=>{

box.addEventListener(

"change",

()=>{

toggleCheck(

box.dataset.task,

box.dataset.date

);

}

);

}

);

updateProgress();

}

/*=====================================
        PROGRESS
=====================================*/

function updateProgress(){

const today=

formatDate(

new Date()

);

let done=0;

tasks.forEach(

task=>{

if(

task.checks[today]

){

done++;

}

}

);

const percent=

tasks.length

?

Math.round(

done

/

tasks.length

*

100

)

:

0;

progressFill.style.width=

percent+"%";

progressText.textContent=

percent+"%";

}

/*=====================================
        WEEK BUTTONS
=====================================*/

prevWeek.addEventListener(

"click",

()=>{

weekOffset--;

save(

"weekOffset",

weekOffset

);

renderDays();

renderTasks();

}

);

nextWeek.addEventListener(

"click",

()=>{

weekOffset++;

save(

"weekOffset",

weekOffset

);

renderDays();

renderTasks();

}

);

currentWeek.addEventListener(

"click",

()=>{

weekOffset=0;

save(

"weekOffset",

0

);

renderDays();

renderTasks();

}

);

/*=====================================
        STARTUP
=====================================*/

renderDays();

renderTasks();
/*=====================================
        PIT WALL ORDERS
=====================================*/

let todos =
load("todos",[]);

const todoInput =
$("todoInput");

const addTodoBtn =
$("addTodoBtn");

const todoList =
$("todoList");

function renderTodos(){

    todoList.innerHTML="";

    todos.forEach(

    (todo,index)=>{

        const li=

        document.createElement("li");

        li.innerHTML=

        `

        <input
        type="checkbox"
        ${todo.done?"checked":""}>

        <span>${todo.text}</span>

        `;

        const check=
        li.querySelector("input");

        const text=
        li.querySelector("span");

        check.addEventListener(

        "change",

        ()=>{

            todos[index].done=
            check.checked;

            save(
            "todos",
            todos
            );

        }

        );

        text.addEventListener(

        "click",

        ()=>{

            todos.splice(index,1);

            save(
            "todos",
            todos
            );

            renderTodos();

        }

        );

        todoList.appendChild(li);

    });

}

addTodoBtn.addEventListener(

"click",

()=>{

const text=

todoInput.value.trim();

if(!text)return;

todos.push({

text,

done:false

});

save(

"todos",

todos

);

todoInput.value="";

renderTodos();

}

);

/*=====================================
        ENGINEER NOTES
=====================================*/

const notes=

$("notes");

notes.value=

localStorage.getItem(

"notes"

)

||

"";

notes.addEventListener(

"input",

()=>{

localStorage.setItem(

"notes",

notes.value

);

}

);

/*=====================================
      GARAGE IDEAS
=====================================*/

const ideas=[

"Watch an onboard lap",

"Organise your desk",

"Read F1 news",

"Go for a walk",

"Learn telemetry",

"Sketch an F1 car",

"Watch Drive to Survive",

"Practice coding",

"Make race predictions",

"Learn tyre strategies",

"Read about aerodynamics",

"Design a helmet",

"Read 10 pages of a book",
"Journal your thoughts",
"Go for a walk",
"Stretch for 10 minutes",
"Do a quick workout",
"Drink a glass of water",
"Meditate for 5 minutes",
"Listen to a podcast",
"Learn a new word",
"Practice handwriting",
"Draw something random",
"Color a sketch",
"Solve a Sudoku",
"Do a crossword puzzle",
"Learn an origami design",
"Organize your desk",
"Clean your room",
"Declutter one drawer",
"Water your plants",
"Cook a new recipe",
"Bake cookies",
"Practice calligraphy",
"Write a poem",
"Write a short story",
"Make a gratitude list",
"Watch the sunset",
"Watch the sunrise",
"Stargaze",
"Take aesthetic photos",
"Edit old photos",
"Create a vision board",
"Make a mood board",
"Practice coding",
"Build a mini website",
"Learn keyboard shortcuts",
"Practice typing speed",
"Solve coding challenges",
"Watch an educational video",
"Learn a new language",
"Practice vocabulary",
"Revise your notes",
"Study for 30 minutes",
"Create flashcards",
"Watch an F1 onboard lap",
"Read F1 news",
"Learn F1 history",
"Learn race strategies",
"Read about aerodynamics",
"Design your dream F1 helmet",
"Sketch an F1 car",
"Make race predictions",
"Watch race highlights",
"Listen to your favorite playlist",
"Discover a new artist",
"Practice singing",
"Learn a dance",
"Play an instrument",
"Write song lyrics",
"Make a playlist",
"Do skincare",
"Try a new hairstyle",
"Paint your nails",
"Organize your wardrobe",
"Try crochet",
"Try knitting",
"Learn embroidery",
"Paint with watercolors",
"Paint with acrylics",
"Make a DIY craft",
"Create paper flowers",
"Build a LEGO set",
"Play chess",
"Play a board game",
"Play solitaire",
"Solve a Rubik's Cube",
"Learn magic tricks",
"Watch a documentary",
"Watch a TED Talk",
"Read Wikipedia articles",
"Learn about space",
"Learn about dinosaurs",
"Memorize world capitals",
"Practice mental math",
"Write a letter to your future self",
"Write a bucket list",
"Plan your dream vacation",
"Make tomorrow's schedule",
"Budget your expenses",
"Learn basic first aid",
"Practice photography",
"Record a daily vlog",
"Try bird watching",
"Go cloud watching",
"Listen to rain sounds",
"Take a power nap",
"Practice breathing exercises",
"Volunteer for a cause",
"Call a friend",
"Spend time with family",
"Play with your pet",
"Make a healthy smoothie",
"Try a new tea or coffee recipe",
"Reflect on your goals",
"Learn something completely random"

];

let savedIdeas=

load(

"savedIdeas",

[]

);

const ideaBox=

$("ideaSuggestions");

const savedIdeasBox=

$("savedIdeas");

function renderIdeas(){

ideaBox.innerHTML="";

[...ideas]

.sort(

()=>Math.random()-0.5

)

.slice(0,5)

.forEach(

idea=>{

const div=

document.createElement(

"div"

);

div.className=

"suggestion-item";

div.textContent=

idea;

div.addEventListener(

"click",

()=>{

if(

savedIdeas.includes(

idea

)

)

return;

savedIdeas.push(

idea

);

save(

"savedIdeas",

savedIdeas

);

renderSavedIdeas();

}

);

ideaBox.appendChild(

div

);

}

);

}

function renderSavedIdeas(){

savedIdeasBox.innerHTML="";

savedIdeas.forEach(

(item,index)=>{

const div=

document.createElement(

"div"

);

div.className=

"saved-item";

div.innerHTML=

`

<input type="checkbox">

<span>${item}</span>

`;

div.querySelector(

"span"

)

.addEventListener(

"click",

()=>{

savedIdeas.splice(

index,

1

);

save(

"savedIdeas",

savedIdeas

);

renderSavedIdeas();

}

);

savedIdeasBox.appendChild(

div

);

}

);

}

$("refreshIdeas")

.addEventListener(

"click",

renderIdeas

);

/*=====================================
      DRIVER LIBRARY
=====================================*/

const books=[


"The Art of Racing in the Rain",

"How to Build a Car",

"Drive to Survive",

"The Mechanic",

"Deep Work",

"Can't Hurt Me",

"The Psychology of Money",

"Thinking Fast and Slow",

"The Formula",

"The Chimp Paradox",
"Atomic Habits",
"The Psychology of Money",
"Deep Work",
"Can't Hurt Me",
"The Mountain Is You",
"The 7 Habits of Highly Effective People",
"Ikigai",
"The Alchemist",
"The Midnight Library",
"The Book Thief",
"Little Women",
"Pride and Prejudice",
"Jane Eyre",
"Wuthering Heights",
"Anne of Green Gables",
"The Secret Garden",
"The Picture of Dorian Gray",
"To Kill a Mockingbird",
"The Great Gatsby",
"1984",
"Animal Farm",
"Fahrenheit 451",
"The Catcher in the Rye",
"The Hobbit",
"The Lord of the Rings",
"Harry Potter and the Philosopher's Stone",
"Percy Jackson & The Lightning Thief",
"The Heroes of Olympus: The Lost Hero",
"The Song of Achilles",
"Circe",
"Ariadne",
"Lore",
"Medusa",
"The Silence of the Girls",
"Divine Rivals",
"Ruthless Vows",
"Fourth Wing",
"Iron Flame",
"Powerless",
"Reckless",
"Fearless",
"Shatter Me",
"Destroy Me",
"Unravel Me",
"Ignite Me",
"Restore Me",
"Imagine Me",
"Better Than the Movies",
"Nothing Like the Movies",
"The Love Hypothesis",
"Love on the Brain",
"Beach Read",
"Book Lovers",
"People We Meet on Vacation",
"Happy Place",
"The Spanish Love Deception",
"The American Roommate Experiment",
"The Hating Game",
"Twisted Love",
"Twisted Games",
"Twisted Hate",
"Twisted Lies",
"King of Wrath",
"King of Pride",
"King of Greed",
"King of Sloth",
"The Fine Print",
"Terms and Conditions",
"Final Offer",
"Icebreaker",
"Wildfire",
"Daydream",
"The Seven Husbands of Evelyn Hugo",
"Daisy Jones & The Six",
"Malibu Rising",
"Carrie Soto Is Back",
"Verity",
"It Ends With Us",
"It Starts With Us",
"Reminders of Him",
"November 9",
"Ugly Love",
"Hopeless",
"Heart Bones",
"The Silent Patient",
"The Housemaid",
"The Housemaid's Secret",
"The Housemaid Is Watching",
"Rock Paper Scissors",
"A Good Girl's Guide to Murder",
"Good Girl, Bad Blood",
"As Good As Dead",
"One of Us Is Lying",
"One of Us Is Next",
"One of Us Is Back",
"The Inheritance Games",
"The Hawthorne Legacy",
"The Final Gambit",
"The Brothers Hawthorne",
"The Naturals",
"Six of Crows",
"Crooked Kingdom",
"The Cruel Prince",
"The Wicked King",
"The Queen of Nothing",
"Caraval",
"Legendary",
"Finale"

];

let savedBooks=

load(

"savedBooks",

[]

);

const bookBox=

$("bookSuggestions");

const savedBooksBox=

$("savedBooks");

function renderBooks(){

bookBox.innerHTML="";

[...books]

.sort(

()=>Math.random()-0.5

)

.slice(0,5)

.forEach(

book=>{

const div=

document.createElement(

"div"

);

div.className=

"suggestion-item";

div.textContent=

book;

div.addEventListener(

"click",

()=>{

if(

savedBooks.includes(

book

)

)

return;

savedBooks.push(

book

);

save(

"savedBooks",

savedBooks

);

renderSavedBooks();

}

);

bookBox.appendChild(

div

);

}

);

}

function renderSavedBooks(){

savedBooksBox.innerHTML="";

savedBooks.forEach(

(book,index)=>{

const div=

document.createElement(

"div"

);

div.className=

"saved-item";

div.innerHTML=

`

<input type="checkbox">

<span>${book}</span>

`;

div.querySelector(

"span"

)

.addEventListener(

"click",

()=>{

savedBooks.splice(

index,

1

);

save(

"savedBooks",

savedBooks

);

renderSavedBooks();

}

);

savedBooksBox.appendChild(

div

);

}

);

}

$("refreshBooks")

.addEventListener(

"click",

renderBooks

);

/*=====================================
        STARTUP
=====================================*/

renderTodos();

renderIdeas();

renderSavedIdeas();

renderBooks();

renderSavedBooks();
/*=====================================
        SPOTIFY GARAGE
=====================================*/

const spotifyInput =
$("spotifyInput");

const spotifyFrame =
$("spotifyFrame");

const loadSpotify =
$("loadSpotify");

function loadSpotifyPlaylist(){

    const url =
    spotifyInput.value.trim();

    const match =
    url.match(/playlist\/([a-zA-Z0-9]+)/);

    if(!match){

        alert("Paste a valid Spotify playlist link.");

        return;

    }

    const embed =

    `https://open.spotify.com/embed/playlist/${match[1]}`;

    spotifyFrame.src =
    embed;

    localStorage.setItem(
        "spotifyEmbed",
        embed
    );

    localStorage.setItem(
        "spotifyLink",
        url
    );

}

loadSpotify.addEventListener(

"click",

loadSpotifyPlaylist

);

const savedEmbed =

localStorage.getItem(

"spotifyEmbed"

);

const savedLink =

localStorage.getItem(

"spotifyLink"

);

if(savedEmbed){

    spotifyFrame.src =
    savedEmbed;

}

if(savedLink){

    spotifyInput.value =
    savedLink;

}

/*=====================================
        FOOTER DATE
=====================================*/

const currentDate =
$("currentDate");

if(currentDate){

    currentDate.textContent =
    new Date().toLocaleDateString(

        "en-GB",

        {

            weekday:"long",

            day:"numeric",

            month:"long",

            year:"numeric"

        }

    );

}

/*=====================================
        STARTUP
=====================================*/

document.addEventListener(

"DOMContentLoaded",

()=>{

    renderDays();

    renderTasks();

    renderTodos();

    renderIdeas();

    renderSavedIdeas();

    renderBooks();

    renderSavedBooks();

    updateProgress();

});