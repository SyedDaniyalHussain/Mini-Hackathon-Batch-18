/* ==========================================
   MaintainIQ - Assets Module
========================================== */

// ---------- Load Assets ----------

let assets = JSON.parse(localStorage.getItem("assets")) || [];

const assetGrid = document.getElementById("assetGrid");
const searchInput = document.getElementById("searchInput");
const statusFilter = document.getElementById("statusFilter");

// ---------- Render Assets ----------

function renderAssets(data = assets) {

    if (!assetGrid) return;

    assetGrid.innerHTML = "";

    if (data.length === 0) {

        assetGrid.innerHTML = `
        <div class="no-assets">
            <i class="fa-solid fa-box-open"></i>
            <h2>No Assets Found</h2>
            <p>Add a new asset to continue.</p>
        </div>
        `;

        return;
    }

    data.forEach(asset => {

        assetGrid.innerHTML += `

        <div class="asset-card">

            <div class="asset-top">

                <i class="fa-solid fa-microchip"></i>

            </div>

            <div class="asset-body">

                <h3>${asset.name}</h3>

                <p class="asset-code">${asset.code}</p>

                <div class="asset-info">

                    <strong>Category</strong>

                    <span>${asset.category}</span>

                </div>

                <div class="asset-info">

                    <strong>Location</strong>

                    <span>${asset.location}</span>

                </div>

                <div class="asset-info">

                    <strong>Technician</strong>

                    <span>${asset.technician}</span>

                </div>

                <div class="asset-status">

                    <span class="status ${statusClass(asset.status)}">

                        ${asset.status}

                    </span>

                </div>

                <div class="asset-actions">

                    <button class="view-btn"
                    onclick="viewAsset(${asset.id})">

                    <i class="fa fa-eye"></i>

                    </button>

                    <button class="edit-btn"
                    onclick="editAsset(${asset.id})">

                    <i class="fa fa-pen"></i>

                    </button>

                    <button class="qr-btn"
                    onclick="generateQR(${asset.id})">

                    <i class="fa fa-qrcode"></i>

                    </button>

                    <button class="delete-btn"
                    onclick="deleteAsset(${asset.id})">

                    <i class="fa fa-trash"></i>

                    </button>

                </div>

            </div>

        </div>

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

// ---------- Search ----------

searchInput?.addEventListener("keyup", function(){

    const keyword = this.value.toLowerCase();

    const filtered = assets.filter(asset =>

        asset.name.toLowerCase().includes(keyword) ||

        asset.code.toLowerCase().includes(keyword) ||

        asset.location.toLowerCase().includes(keyword)

    );

    renderAssets(filtered);

});

// ---------- Filter ----------

statusFilter?.addEventListener("change", function(){

    const value = this.value;

    if(value===""){

        renderAssets();

        return;

    }

    const filtered = assets.filter(asset=>asset.status===value);

    renderAssets(filtered);

});

// ---------- Delete ----------

function deleteAsset(id){

    if(!confirm("Delete this asset?")) return;

    assets = assets.filter(asset=>asset.id!==id);

    localStorage.setItem("assets",JSON.stringify(assets));

    renderAssets();

}

// ---------- View ----------

function viewAsset(id){

    localStorage.setItem("selectedAsset",id);

    window.location.href="asset-details.html";

}

// ---------- Edit ----------

function editAsset(id){

    localStorage.setItem("editAsset",id);

    window.location.href="add-asset.html";

}

// ---------- QR ----------

function generateQR(id){

    localStorage.setItem("selectedAsset",id);

    window.location.href="asset-details.html";

}

// ---------- Load ----------

renderAssets();



/* ==========================================
        ADD / EDIT ASSET MODULE
========================================== */

const assetForm = document.getElementById("assetForm");

if(assetForm){

    const editId = localStorage.getItem("editAsset");

    // ---------- EDIT MODE ----------

    if(editId){

        const asset = assets.find(a => a.id == editId);

        if(asset){

            document.getElementById("name").value = asset.name;
            document.getElementById("code").value = asset.code;
            document.getElementById("category").value = asset.category;
            document.getElementById("location").value = asset.location;
            document.getElementById("technician").value = asset.technician;
            document.getElementById("status").value = asset.status;
            document.getElementById("lastService").value = asset.lastService;
            document.getElementById("nextService").value = asset.nextService;

        }

    }

    // ---------- SAVE ----------

    assetForm.addEventListener("submit",function(e){

        e.preventDefault();

        const name = document.getElementById("name").value.trim();

        const code = document.getElementById("code").value.trim();

        const category = document.getElementById("category").value;

        const location = document.getElementById("location").value.trim();

        const technician = document.getElementById("technician").value.trim();

        const status = document.getElementById("status").value;

        const lastService = document.getElementById("lastService").value;

        const nextService = document.getElementById("nextService").value;

        // Duplicate Code Check

        const duplicate = assets.find(a =>
            a.code.toLowerCase() == code.toLowerCase()
            &&
            a.id != editId
        );

        if(duplicate){

            alert("Asset Code already exists.");

            return;

        }

        // ---------- EDIT ----------

        if(editId){

            const index = assets.findIndex(a => a.id == editId);

            assets[index] = {

                ...assets[index],

                name,
                code,
                category,
                location,
                technician,
                status,
                lastService,
                nextService

            };

            localStorage.removeItem("editAsset");

            alert("Asset Updated Successfully");

        }

        // ---------- NEW ----------

        else{

            assets.push({

                id:Date.now(),

                name,

                code,

                category,

                location,

                technician,

                status,

                lastService,

                nextService,

                history:[

                    {

                        date:new Date().toLocaleString(),

                        action:"Asset Created"

                    }

                ]

            });

            alert("Asset Added Successfully");

        }

        localStorage.setItem("assets",JSON.stringify(assets));

        window.location.href="assets.html";

    });

}