import { useState } from "react";

function App(){

const [hours,setHours]=useState("");
const [examDate,setExamDate]=useState("");
const [level,setLevel]=useState("");
const [weakSubject,setWeakSubject]=useState("");

const [schedule,setSchedule]=useState([]);
const [daysLeft,setDaysLeft]=useState("");
const [priority,setPriority]=useState("");

const subjects = [
{name:"Tamil", credits:1},
{name:"English", credits:2},
{name:"Maths", credits:4},
{name:"BEEE", credits:3},
{name:"DPCO", credits:4},
{name:"Physics", credits:3},
{name:"OOPS", credits:5}
];

function generatePlan(){

if(!hours || !examDate || !level){
 alert("Fill fields");
 return;
}

const totalHours = Number(hours);

const today = new Date();
const exam = new Date(examDate);

const remainingDays = Math.ceil(
(exam-today)/(1000*60*60*24)
);

setDaysLeft(remainingDays);

if(remainingDays<=7){
 setPriority("High");
}
else if(remainingDays<=14){
 setPriority("Moderate");
}
else{
 setPriority("Normal");
}

const totalCredits = 22;

let plans=[];

subjects.forEach(sub=>{

let hrs =
(totalHours * sub.credits)/totalCredits;

/* difficulty */
if(level==="Medium"){
 hrs +=0.5;
}

if(level==="Hard"){
 hrs +=1;
}

/* urgent exam */
if(remainingDays<=7){
 hrs +=1;
}

/* heavy subjects */
if(sub.name==="Maths"){
 hrs +=0.5;
}

if(sub.name==="OOPS"){
 hrs +=1;
}

/* weak subject boost */
if(sub.name===weakSubject){
 hrs +=2;
}

let label = "";

if(sub.name===weakSubject){
 label=" (Focus Subject)";
}

plans.push(
`${sub.name}${label}: ${hrs.toFixed(1)} hrs/day`
);

});

setSchedule(plans);

}

return(
<div style={{
minHeight:"100vh",
display:"flex",
justifyContent:"center",
alignItems:"center",
background:"linear-gradient(to right,#eef2ff,#dbeafe)"
}}>

<div style={{
background:"white",
padding:"40px",
width:"520px",
borderRadius:"24px",
boxShadow:"0 10px 30px rgba(0,0,0,0.12)"
}}>

<h1>🦉 Smart Study Planner</h1>

<input
placeholder="Total study hours/day"
value={hours}
onChange={(e)=>setHours(e.target.value)}
style={{
width:"100%",
padding:"12px",
marginBottom:"15px"
}}
/>

<select
value={level}
onChange={(e)=>setLevel(e.target.value)}
style={{
width:"100%",
padding:"12px",
marginBottom:"15px"
}}
>
<option value="">Difficulty</option>
<option value="Easy">Easy</option>
<option value="Medium">Medium</option>
<option value="Hard">Hard</option>
</select>

<select
value={weakSubject}
onChange={(e)=>setWeakSubject(e.target.value)}
style={{
width:"100%",
padding:"12px",
marginBottom:"15px"
}}
>
<option value="">Weak Subject (Optional)</option>
<option value="Tamil">Tamil</option>
<option value="English">English</option>
<option value="Maths">Maths</option>
<option value="BEEE">BEEE</option>
<option value="DPCO">DPCO</option>
<option value="Physics">Physics</option>
<option value="OOPS">OOPS</option>
</select>

<input
type="date"
value={examDate}
onChange={(e)=>setExamDate(e.target.value)}
style={{
width:"100%",
padding:"12px",
marginBottom:"20px"
}}
/>

<button
onClick={generatePlan}
style={{
width:"100%",
padding:"14px",
borderRadius:"14px"
}}
>
Generate Plan
</button>

{schedule.length>0 &&(
<div style={{marginTop:"25px"}}>

<h3>📌 Personalized Study Plan</h3>

<p>Days Left: {daysLeft}</p>

<p>Priority: {priority}</p>

<ul>
{schedule.map((item,index)=>(
<li key={index}>
{item}
</li>
))}
</ul>

</div>
)}

</div>
</div>
);

}

export default App;