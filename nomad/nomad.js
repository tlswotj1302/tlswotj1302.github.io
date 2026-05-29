// CLOCK

const clock =
document.getElementById(
"clock"
);

function updateClock(){

const now =
new Date();

clock.textContent =

`${String(
now.getHours()
).padStart(2,"0")}:${
String(
now.getMinutes()
).padStart(2,"0")}:${
String(
now.getSeconds()
).padStart(2,"0")}`;

}

updateClock();

setInterval(
updateClock,
1000
);


// LOGIN

const loginForm =
document.getElementById(
"login-form"
);

const loginInput =
document.getElementById(
"login-input"
);

const greeting =
document.getElementById(
"greeting"
);

const logoutBtn =
document.getElementById(
"logout-btn"
);

function paintGreeting(name){

greeting.textContent =
`${name}님 환영합니다`;

greeting.style.display =
"block";

loginForm.style.display =
"none";

logoutBtn.style.display =
"block";

}

function logout(){

localStorage.removeItem(
"username"
);

greeting.textContent =
"";

greeting.style.display =
"none";

loginInput.value =
"";

loginForm.style.display =
"flex";

logoutBtn.style.display =
"none";

}

logoutBtn.addEventListener(
"click",
logout
);

const savedUser =
localStorage.getItem(
"username"
);

if(savedUser){

paintGreeting(
savedUser
);

}

loginForm.addEventListener(
"submit",

function(e){

e.preventDefault();

const username =
loginInput.value;

localStorage.setItem(
"username",
username
);

paintGreeting(
username
);

}
);


// TODO

const todoForm =
document.getElementById(
"todo-form"
);

const todoInput =
document.getElementById(
"todo-input"
);

const todoList =
document.getElementById(
"todo-list"
);

let todos =

JSON.parse(
localStorage.getItem(
"todos"
)
) || [];

function saveTodos(){

localStorage.setItem(
"todos",
JSON.stringify(
todos
)
);

}

function deleteTodo(id){

todos =

todos.filter(
todo =>
todo.id !== id
);

saveTodos();

renderTodos();

}

function renderTodos(){

todoList.innerHTML =
"";

todos.forEach(todo=>{

const li =
document.createElement(
"li"
);

li.className =
"todo-item";

const span =
document.createElement(
"span"
);

span.textContent =
todo.text;

const btn =
document.createElement(
"button"
);

btn.textContent =
"X";

btn.className =
"delete-btn";

btn.onclick =
()=>deleteTodo(
todo.id
);

li.appendChild(
span
);

li.appendChild(
btn
);

todoList.appendChild(
li
);

});

}

renderTodos();

todoForm.addEventListener(
"submit",

function(e){

e.preventDefault();

const text =
todoInput.value.trim();

if(!text)
return;

todos.push({

text:text,

id:Date.now()

});

saveTodos();

renderTodos();

todoInput.value =
"";

}
);


// WEATHER

const weather =
document.getElementById(
"weather"
);

const API_KEY =
"c47aecfe30cd4973dde8118a153bcefa";

function onGeoSuccess(position){

    const lat =
    position.coords.latitude;

    const lon =
    position.coords.longitude;

    const url =

`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;

    fetch(url)

    .then(response =>
        response.json()
    )

    .then(data=>{

        if(data.cod != 200){

            weather.textContent =
            "날씨 로드 실패";

            return;
        }

        weather.textContent =

        `${data.name}
        ${data.main.temp}°C
        ${data.weather[0].main}`;

    })

    .catch(()=>{

        weather.textContent =
        "API 오류";

    });

}

function onGeoFail(){

    weather.textContent =
    "위치 권한 필요";

}

navigator.geolocation
.getCurrentPosition(
    onGeoSuccess,
    onGeoFail
);

// RANDOM BACKGROUND

const backgrounds = [

"bg1.jpg",

"bg2.jpg",

"bg3.jpg"

];

const chosenBackground =

backgrounds[
Math.floor(
Math.random()
*
backgrounds.length
)
];

document.body.style.backgroundImage =

`url("./images/${chosenBackground}")`;