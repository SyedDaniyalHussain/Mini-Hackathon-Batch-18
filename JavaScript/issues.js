/* ==========================================
        MaintainIQ - Issues Module
========================================== */

let issues = JSON.parse(localStorage.getItem("issues")) || [];
let assets = JSON.parse(localStorage.getItem("assets")) || [];

const issueTable = document.getElementById("issueTable");
const searchInput = document.getElementById("searchIssue");
const statusFilter = document.getElementById("issueFilter");

// ===============================
// Render Issues
// ===============================

function renderIssues(data = issues){

    if(!issueTable) return;

    issueTable.innerHTML = "";

    if(data.length === 0){

        issueTable.innerHTML = `
        <tr>
            <td colspan="5" style="text-align:center;padding:40px;">
                No Issues Found
            </td>
        </tr>
        `;

        return;

    }

    data.forEach(issue=>{

        issueTable.innerHTML += `

        <tr>

            <td>${issue.id}</td>

            <td>${issue.assetName}</td>

            <td>
                <span class="priority ${priorityClass(issue.priority)}">
                    ${issue.priority}
                </span>
            </td>

            <td>
                <span class="status ${statusClass(issue.status)}">
                    ${issue.status}
                </span>
            </td>

            <td>

                <div class="action-buttons">

                    <button
                    class="assign"
                    onclick="assignIssue('${issue.id}')">

                    <i class="fa fa-user"></i>

                    </button>

                    <button
                    class="progress"
                    onclick="progressIssue('${issue.id}')">

                    <i class="fa fa-spinner"></i>

                    </button>

                    <button
                    class="resolve"
                    onclick="resolveIssue('${issue.id}')">

                    <i class="fa fa-check"></i>

                    </button>

                    <button
                    class="delete"
                    onclick="deleteIssue('${issue.id}')">

                    <i class="fa fa-trash"></i>

                    </button>

                </div>

            </td>

        </tr>

        `;

    });

}

// ===============================
// Status Classes
// ===============================

function statusClass(status){

    switch(status){

        case "Reported":
            return "issue";

        case "Assigned":
            return "maintenance";

        case "In Progress":
            return "out";

        case "Resolved":
            return "operational";

        default:
            return "issue";

    }

}

function priorityClass(priority){

    switch(priority){

        case "Low":
            return "low";

        case "Medium":
            return "medium";

        case "High":
            return "high";

        case "Critical":
            return "critical";

        default:
            return "medium";

    }

}

// ===============================
// Search
// ===============================

searchInput?.addEventListener("keyup",function(){

    const keyword = this.value.toLowerCase();

    const filtered = issues.filter(issue =>

        issue.assetName.toLowerCase().includes(keyword) ||

        issue.title.toLowerCase().includes(keyword) ||

        issue.id.toLowerCase().includes(keyword)

    );

    renderIssues(filtered);

});

// ===============================
// Filter
// ===============================

statusFilter?.addEventListener("change",function(){

    if(this.value===""){

        renderIssues();

        return;

    }

    renderIssues(

        issues.filter(i=>i.status===this.value)

    );

});

// ===============================
// Assign
// ===============================

function assignIssue(id){

    const issue = issues.find(i=>i.id===id);

    if(!issue) return;

    issue.status = "Assigned";

    saveAll();

}

// ===============================
// Progress
// ===============================

function progressIssue(id){

    const issue = issues.find(i=>i.id===id);

    if(!issue) return;

    issue.status = "In Progress";

    saveAll();

}

// ===============================
// Resolve
// ===============================

function resolveIssue(id){

    const issue = issues.find(i=>i.id===id);

    if(!issue) return;

    issue.status = "Resolved";

    const asset = assets.find(a=>a.id==issue.assetId);

    if(asset){

        asset.status = "Operational";

        if(!asset.history){

            asset.history=[];

        }

        asset.history.push({

            date:new Date().toLocaleString(),

            action:"Issue Resolved"

        });

    }

    localStorage.setItem("assets",JSON.stringify(assets));

    saveAll();

}

// ===============================
// Delete
// ===============================

function deleteIssue(id){

    if(!confirm("Delete this issue?")) return;

    issues = issues.filter(i=>i.id!==id);

    saveAll();

}

// ===============================
// Save
// ===============================

function saveAll(){

    localStorage.setItem("issues",JSON.stringify(issues));

    renderIssues();

}

// ===============================
// Initial Load
// ===============================

renderIssues();