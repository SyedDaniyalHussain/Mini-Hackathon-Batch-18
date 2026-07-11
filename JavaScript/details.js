/* ==========================================
        Asset Details Module
========================================== */

const assets = JSON.parse(localStorage.getItem("assets")) || [];

const selectedId = localStorage.getItem("selectedAsset");

const asset = assets.find(a => a.id == selectedId);

if (!asset) {

    alert("Asset not found.");

    window.location.href = "assets.html";

}

// ---------- Asset Information ----------

document.getElementById("assetName").innerText = asset.name;

document.getElementById("assetCode").innerText = asset.code;

document.getElementById("assetCategory").innerText = asset.category;

document.getElementById("assetLocation").innerText = asset.location;

document.getElementById("assetTech").innerText = asset.technician;

document.getElementById("lastService").innerText = asset.lastService || "-";

document.getElementById("nextService").innerText = asset.nextService || "-";

document.getElementById("assetStatus").innerHTML =

`<span class="status ${statusClass(asset.status)}">

${asset.status}

</span>`;

// ---------- QR Code ----------

new QRCode(document.getElementById("qrcode"),{

    text:window.location.origin +

    "/public-asset.html?id=" +

    asset.id,

    width:180,

    height:180

});

// ---------- History ----------

const historyTable = document.getElementById("historyTable");

if(asset.history && asset.history.length){

    asset.history.forEach(item=>{

        historyTable.innerHTML += `

        <tr>

        <td>${item.date}</td>

        <td>${item.action}</td>

        </tr>

        `;

    });

}

else{

    historyTable.innerHTML = `

    <tr>

    <td colspan="2">

    No History Available

    </td>

    </tr>

    `;

}

// ---------- Status ----------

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

// ---------- Edit Button ----------

document.querySelector(".btn-primary").addEventListener("click",function(){

localStorage.setItem("editAsset",asset.id);

});