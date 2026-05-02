let campaigns = [];

function addCampaign() {
    let name = document.getElementById("name").value;
    let budget = document.getElementById("budget").value;
    let date = document.getElementById("date").value;

    if (name === "" || budget === "" || date === "") {
        alert("Please fill all fields");
        return;
    }

    let campaign = {
        name: name,
        budget: budget,
        date: date,
        clicks: Math.floor(Math.random() * 100)
    };

    campaigns.push(campaign);
    displayCampaigns();
}

function displayCampaigns() {
    let table = document.getElementById("campaignTable");
    table.innerHTML = "";

    campaigns.forEach((c, index) => {
        let row = `
            <tr>
                <td>${c.name}</td>
                <td>${c.budget}</td>
                <td>${c.date}</td>
                <td>${c.clicks}</td>
                <td>
                    <button onclick="deleteCampaign(${index})">Delete</button>
                </td>
            </tr>
        `;
        table.innerHTML += row;
    });
}

function deleteCampaign(index) {
    campaigns.splice(index, 1);
    displayCampaigns();
}