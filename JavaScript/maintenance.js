let issues = JSON.parse(localStorage.getItem("issues")) || [];

const table = document.getElementById("maintenanceTable");

function renderMaintenance(){

table.innerHTML="";

issues.forEach(issue=>{

table.innerHTML += `

<tr>

<td>${issue.id}</td>

<td>${issue.assetName}</td>

<td>${issue.status}</td>

<td>

<input

class="assign-input"

id="tech-${issue.id}"

value="${issue.technician || ""}"

placeholder="Technician">

</td>

<td>

<input

class="note-input"

id="note-${issue.id}"

value="${issue.note || ""}"

placeholder="Maintenance Notes">

</td>

<td>

<button

class="save-btn"

onclick="saveMaintenance('${issue.id}')">

Save

</button>

</td>

</tr>

`;

});

}

function saveMaintenance(id){

const issue = issues.find(i=>i.id===id);

if(!issue) return;

issue.technician =

document.getElementById(`tech-${id}`).value;

issue.note =

document.getElementById(`note-${id}`).value;

if(issue.status==="Reported")

issue.status="Assigned";

localStorage.setItem("issues",

JSON.stringify(issues));

alert("Maintenance Updated");

renderMaintenance();

}

renderMaintenance();