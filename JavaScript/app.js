/* ===================================
        MaintainIQ Dashboard
=================================== */

// ---------- Demo Assets ----------

const defaultAssets = [

{
id:1,
name:"Classroom Projector 01",
code:"AST001",
category:"Electronics",
location:"Lab 1",
status:"Operational",
technician:"Ali",
lastService:"2026-06-10",
nextService:"2026-09-10"
},

{
id:2,
name:"Office Printer",
code:"AST002",
category:"Printer",
location:"Admin Office",
status:"Issue Reported",
technician:"Ahmed",
lastService:"2026-05-12",
nextService:"2026-08-12"
},

{
id:3,
name:"AC Unit",
code:"AST003",
category:"HVAC",
location:"Room 204",
status:"Maintenance",
technician:"Usman",
lastService:"2026-04-18",
nextService:"2026-07-18"
},

{
id:4,
name:"Water Cooler",
code:"AST004",
category:"Utility",
location:"Ground Floor",
status:"Operational",
technician:"Hamza",
lastService:"2026-06-02",
nextService:"2026-10-02"
},

{
id:5,
name:"Computer Lab Switch",
code:"AST005",
category:"Networking",
location:"Server Room",
status:"Operational",
technician:"Bilal",
lastService:"2026-06-20",
nextService:"2026-09-20"
}

];

// ---------- Demo Issues ----------

const defaultIssues=[

{
id:"ISS001",
asset:"Office Printer",
status:"Reported",
priority:"High"
},

{
id:"ISS002",
asset:"AC Unit",
status:"Maintenance In Progress",
priority:"Medium"
}

];

// ---------- First Time LocalStorage ----------

if(localStorage.getItem("assets")==null){

localStorage.setItem("assets",JSON.stringify(defaultAssets));

}

if(localStorage.getItem("issues")==null){

localStorage.setItem("issues",JSON.stringify(defaultIssues));

}

// ---------- Load Data ----------

const assets=JSON.parse(localStorage.getItem("assets"));

const issues=JSON.parse(localStorage.getItem("issues"));

// ---------- Dashboard Counts ----------

document.getElementById("assetCount").innerText=assets.length;

document.getElementById("issueCount").innerText=issues.length;

// ---------- Asset Table ----------

const table=document.getElementById("assetTable");

if(table){

table.innerHTML="";

assets.forEach(asset=>{

table.innerHTML+=`

<tr>

<td>${asset.name}</td>

<td>${asset.location}</td>

<td>

<span class="status ${statusClass(asset.status)}">

${asset.status}

</span>

</td>

</tr>

`;

});

}

// ---------- Status Color ----------

function statusClass(status){

switch(status){

case "Operational":
return "operational";

case "Issue Reported":
return "issue";

case "Maintenance":
return "maintenance";

case "Out of Service":
return "out";

case "Retired":
return "retired";

default:
return "operational";

}

}

// ---------- Reset Demo ----------

function resetDemo(){

if(confirm("Reset all demo data?")){

localStorage.removeItem("assets");

localStorage.removeItem("issues");

location.reload();

}

}

// ---------- Console ----------

console.log("MaintainIQ Loaded Successfully");

// ---------- Future Modules ----------

// Assets.js

// Issue.js

// Maintenance.js

// QR.js

// History.js