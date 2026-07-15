// =======================================================
// CALENDARIO ADMINISTRATIVO V1.0
// Autor: Katherine
// =======================================================

// ----------------------
// VARIABLES
// ----------------------

const calendar = document.getElementById("calendar");
const monthTitle = document.getElementById("monthTitle");

const selectedDate = document.getElementById("selectedDate");
const dayEvents = document.getElementById("dayEvents");

const prevMonth = document.getElementById("prevMonth");
const nextMonth = document.getElementById("nextMonth");

const modal = document.getElementById("dayModal");
const modalTitle = document.getElementById("modalTitle");
const modalEvents = document.getElementById("modalEvents");
const closeModal = document.getElementById("closeModal");

const editor=document.getElementById("eventEditor");

const newEvent=document.getElementById("newEvent");

const saveEvent=document.getElementById("saveEvent");

const cancelEvent=document.getElementById("cancelEvent");

const evDate=document.getElementById("evDate");

const evTime=document.getElementById("evTime");

const evTitle=document.getElementById("evTitle");

const evCategory=document.getElementById("evCategory");

const evReminder=document.getElementById("evReminder");
const editorTitle = document.getElementById("editorTitle");

let editingEventId = null;

let editingMode = false;
let editingEventId = null;

let editingMode = false;
// ----------------------
// FECHA ACTUAL
// ----------------------

let today = new Date();

let currentMonth = Number(localStorage.getItem("calendarMonth"));

let currentYear = Number(localStorage.getItem("calendarYear"));

if(isNaN(currentMonth)) currentMonth = today.getMonth();

if(isNaN(currentYear)) currentYear = today.getFullYear();

// ----------------------
// MESES
// ----------------------

const months = [

"Enero",
"Febrero",
"Marzo",
"Abril",
"Mayo",
"Junio",
"Julio",
"Agosto",
"Septiembre",
"Octubre",
"Noviembre",
"Diciembre"

];

// ----------------------
// EVENTOS
// (Luego vendrán desde Firebase)
// ----------------------

let events = [

{
id:1,
date:"2026-07-15",
time:"08:00",
title:"Pago Gratificación",
category:"RRHH",
reminder:true
},

{
id:2,
date:"2026-07-15",
time:"10:00",
title:"Enviar Planilla",
category:"Administración",
reminder:false
},

{
id:3,
date:"2026-07-15",
time:"15:00",
title:"SUNAT PDT",
category:"Contabilidad",
reminder:true
},

{
id:4,
date:"2026-07-18",
time:"09:00",
title:"Reunión PetroPerú",
category:"Operaciones",
reminder:false
}

];

const savedEvents = localStorage.getItem("calendarEvents");

try{

    if(savedEvents){

        events=JSON.parse(savedEvents);

    }

}catch(error){

    events=[];

}


// ----------------------
// GENERAR CALENDARIO
// ----------------------

function renderCalendar(){

calendar.innerHTML="";

monthTitle.textContent =
months[currentMonth] + " " + currentYear;

// Primer día del mes

const firstDay =
new Date(currentYear,currentMonth,1).getDay();

// Cantidad de días

const daysInMonth =
new Date(currentYear,currentMonth+1,0).getDate();

// Ajuste para comenzar en lunes

let start = firstDay===0 ? 6 : firstDay-1;

// Espacios vacíos

for(let i=0;i<start;i++){

const empty=document.createElement("div");

empty.className="day";

calendar.appendChild(empty);

}

// Días

for(let day=1;day<=daysInMonth;day++){

const cell=document.createElement("div");

cell.className="day";

// Resaltar el día de hoy
if(
    day===today.getDate() &&
    currentMonth===today.getMonth() &&
    currentYear===today.getFullYear()
){
    cell.classList.add("today");
}

const number=document.createElement("div");

number.className="day-number";

number.textContent=day;

cell.appendChild(number);

// Fecha YYYY-MM-DD

const dateString =
`${currentYear}-${String(currentMonth+1).padStart(2,"0")}-${String(day).padStart(2,"0")}`;

// Eventos del día

const dayList =
events.filter(e=>e.date===dateString);
// Si existe al menos un recordatorio
if(dayList.some(e=>e.reminder)){
    cell.classList.add("hasReminder");
}

// Mostrar solo 2

dayList.slice(0,2).forEach(ev=>{

const item=document.createElement("div");

item.className="day-event";

item.textContent=ev.time+" "+ev.title;

// Color según categoría

switch(ev.category){

    case "RRHH":
        item.style.background="#2e7d32";
        break;

    case "Administración":
        item.style.background="#1565c0";
        break;

    case "Contabilidad":
        item.style.background="#ef6c00";
        break;

    case "Operaciones":
        item.style.background="#6a1b9a";
        break;

    case "Legal":
        item.style.background="#c62828";
        break;

    default:
        item.style.background="#546e7a";

}

cell.appendChild(item);

});

// +X más

if(dayList.length>2){

const more=document.createElement("div");

more.className="more-events";

more.textContent=
`+${dayList.length-2} más`;

cell.appendChild(more);

}

// Click

cell.addEventListener("click",()=>{

showDay(dateString);

});

calendar.appendChild(cell);

}

}

// ----------------------
// CAMBIO DE MES
// ----------------------

prevMonth.onclick=()=>{

currentMonth--;

if(currentMonth<0){

currentMonth=11;

currentYear--;

}

localStorage.setItem("calendarMonth",currentMonth);

localStorage.setItem("calendarYear",currentYear);

modal.classList.add("hidden");

editor.classList.add("hidden");

renderCalendar();

}

nextMonth.onclick=()=>{

currentMonth++;

if(currentMonth>11){

currentMonth=0;

currentYear++;

}

localStorage.setItem("calendarMonth",currentMonth);

localStorage.setItem("calendarYear",currentYear);

modal.classList.add("hidden");

editor.classList.add("hidden");

renderCalendar();
}

// ----------------------
// INICIAR
// ----------------------

renderCalendar();

if(
currentMonth===today.getMonth() &&
currentYear===today.getFullYear()
){

showToday();

}
// =======================================================
// MOSTRAR DETALLE DEL DÍA
// =======================================================

function showDay(dateString){

    // Mostrar fecha seleccionada
    selectedDate.textContent = formatDate(dateString);

    // Eventos del día
    const list = events.filter(e => e.date === dateString);

    // ---------- PANEL LATERAL ----------

    dayEvents.innerHTML = "";

    if(list.length===0){

        dayEvents.innerHTML="<p>No existen eventos.</p>";

    }else{

        list.sort((a,b)=>a.time.localeCompare(b.time));

        list.forEach(ev=>{

            const card=document.createElement("div");

            card.className="event-card";
            switch(ev.category){

    case "RRHH":
        card.style.borderLeftColor="#2e7d32";
        break;

    case "Administración":
        card.style.borderLeftColor="#1565c0";
        break;

    case "Contabilidad":
        card.style.borderLeftColor="#ef6c00";
        break;

    case "Operaciones":
        card.style.borderLeftColor="#6a1b9a";
        break;

    case "Legal":
        card.style.borderLeftColor="#c62828";
        break;

}

            card.innerHTML=`
                <strong>${ev.time}</strong><br>
                ${ev.title}<br>
                <small>${ev.category}</small>
            `;
            card.style.cursor = "pointer";

card.onclick = function(){

    editingMode = true;

    editingEventId = ev.id;

    editorTitle.textContent = "Editar Evento";

    evDate.value = ev.date;

    evTime.value = ev.time;

    evTitle.value = ev.title;

    evCategory.value = ev.category;

    evReminder.checked = ev.reminder;

    editor.classList.remove("hidden");

}

            dayEvents.appendChild(card);

        });

    }

    // ---------- MODAL ----------

    modalTitle.textContent=formatDate(dateString);

    modalEvents.innerHTML="";

    if(list.length===0){

        modalEvents.innerHTML="<p>No existen eventos para este día.</p>";

    }else{

        list.forEach(ev=>{

            const div=document.createElement("div");

            div.className="event-card";
            switch(ev.category){

    case "RRHH":
        div.style.borderLeftColor="#2e7d32";
        break;

    case "Administración":
        div.style.borderLeftColor="#1565c0";
        break;

    case "Contabilidad":
        div.style.borderLeftColor="#ef6c00";
        break;

    case "Operaciones":
        div.style.borderLeftColor="#6a1b9a";
        break;

    case "Legal":
        div.style.borderLeftColor="#c62828";
        break;

}

            div.style.marginBottom="12px";

            div.innerHTML=`

            <h3>${ev.title}</h3>

            <p>

            <strong>Hora:</strong> ${ev.time}

            </p>

            <p>

            <strong>Categoría:</strong> ${ev.category}

            </p>

            ${ev.reminder ? "<p>🔔 Recordatorio activado</p>" : ""}

            `;

            modalEvents.appendChild(div);

        });

    }
// Si existe algún recordatorio mostrar alerta
const reminders = list.filter(e => e.reminder);

if(reminders.length > 0){

    let texto = "";

    reminders.forEach(r=>{

        texto += "• " + r.time + " - " + r.title + "\n";

    });

    setTimeout(()=>{

        alert("🔔 RECORDATORIOS DEL DÍA\n\n" + texto);

    },200);

}
    modal.classList.remove("hidden");

}

// =======================================================
// CERRAR MODAL
// =======================================================

closeModal.onclick=function(){

    modal.classList.add("hidden");

}

modal.onclick=function(e){

    if(e.target===modal){

        modal.classList.add("hidden");

    }

}
editor.onclick=function(e){

    if(e.target===editor){

        editor.classList.add("hidden");

    }

}
// =======================================================
// FORMATEAR FECHA
// =======================================================

function formatDate(date){

    const d=new Date(date+"T00:00:00");

    return d.toLocaleDateString("es-PE",{

        weekday:"long",

        day:"numeric",

        month:"long",

        year:"numeric"

    });

}
function showToday(){

    const hoy =
    `${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,"0")}-${String(today.getDate()).padStart(2,"0")}`;

    showDay(hoy);

}
newEvent.onclick=function(){

    editingMode = false;

    editingEventId = null;

    editorTitle.textContent = "Nuevo Evento";

    evDate.value="";

    evTime.value="";

    evTitle.value="";

    evCategory.selectedIndex=0;

    evReminder.checked=false;

    editor.classList.remove("hidden");

}
cancelEvent.onclick=function(){

    editor.classList.add("hidden");

}

saveEvent.onclick = function () {

    if (
        evDate.value.trim() === "" ||
        evTime.value.trim() === "" ||
        evTitle.value.trim() === ""
    ) {
        alert("Complete todos los campos.");
        return;
    }

    // Verificar si el evento ya existe
const existe = events.some(e =>
    e.date === evDate.value &&
    e.time === evTime.value &&
    e.title.trim().toUpperCase() === evTitle.value.trim().toUpperCase()
);

if(existe){

    alert("Ya existe un evento con la misma fecha, hora y título.");

    return;

}

events.push({

    id: Date.now(),

    date: evDate.value,

    time: evTime.value,

    title: evTitle.value.trim(),

    category: evCategory.value,

    reminder: evReminder.checked

});
const selectedDay = evDate.value;
    // Ordenar por fecha y hora
    events.sort((a, b) => {

        if (a.date === b.date) {
            return a.time.localeCompare(b.time);
        }

        return a.date.localeCompare(b.date);

    });

    // Limpiar formulario
    evDate.value = "";
    evTime.value = "";
    evTitle.value = "";
    evCategory.selectedIndex = 0;
    evReminder.checked = false;

    editor.classList.add("hidden");
    modal.classList.add("hidden");

localStorage.setItem(
    "calendarEvents",
    JSON.stringify(events)
);

renderCalendar();

// Si el evento creado pertenece al día seleccionado,
// actualiza automáticamente el panel y el modal.

if(
    currentMonth === new Date(selectedDay).getMonth() &&
    currentYear === new Date(selectedDay).getFullYear()
){
    showDay(selectedDay);
}

}
document.addEventListener("keydown",function(e){

    if(e.key==="Escape"){

        modal.classList.add("hidden");

        editor.classList.add("hidden");

    }

});