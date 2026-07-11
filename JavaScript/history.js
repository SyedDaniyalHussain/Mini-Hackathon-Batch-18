const assets = JSON.parse(localStorage.getItem("assets")) || [];

const timeline = document.getElementById("timeline");

assets.forEach(asset=>{

let historyHTML="";

if(asset.history){

asset.history.forEach(item=>{

historyHTML += `

<div class="timeline-item">

<h4>${item.action}</h4>

<small>${item.date}</small>

</div>

`;

});

}

else{

historyHTML=`

<p>No history available.</p>

`;

}

timeline.innerHTML += `

<div class="timeline-card">

<h2>${asset.name}</h2>

<p>${asset.code}</p>

<div class="timeline">

${historyHTML}

</div>

</div>

`;

});