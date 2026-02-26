var totalCredit = 0;
var totalDebit = 0;
var transactions = JSON.parse(localStorage.getItem("transactions")) || [];

loadTransactions();

function addTransaction() {

    var name = document.getElementById("expenseName").value;
    var amount = Number(document.getElementById("expenseAmount").value);
    var type = document.getElementById("type").value;
    var category = document.getElementById("category").value;

    if (name === "" || amount <= 0) {
        alert("Please enter valid data");
        return;
    }

    var today = new Date();
    var date = today.toLocaleDateString("en-IN");

    var transaction = { name, amount, type, category, date };
    transactions.push(transaction);

    saveToLocal();
    loadTransactions();

    document.getElementById("expenseName").value = "";
    document.getElementById("expenseAmount").value = "";
}

function loadTransactions() {

    document.getElementById("creditList").innerHTML = "";
    document.getElementById("debitList").innerHTML = "";

    totalCredit = 0;
    totalDebit = 0;

    transactions.forEach((t, index) => {

        var li = document.createElement("li");
        li.innerHTML = `
            <span>
                ${t.name} (${t.category}) - ₹ ${t.amount} <br>
                <small>📅 ${t.date}</small> 
            </span>
            <span class="delete-btn" onclick="deleteItem(${index})">×</span>
        `;

        if (t.type === "credit") {
            document.getElementById("creditList").appendChild(li);
            totalCredit += t.amount;
        } else {
            document.getElementById("debitList").appendChild(li);
            totalDebit += t.amount;
        }
    });

    document.getElementById("totalCredit").innerText = totalCredit;
    document.getElementById("totalDebit").innerText = totalDebit;
    updateBalance();
}

function deleteItem(index) {
    transactions.splice(index, 1);
    saveToLocal();
    loadTransactions();
}

function updateBalance() {
    var balance = totalCredit - totalDebit;
    document.getElementById("balance").innerText = balance;

    if (balance >= 0)
        document.getElementById("balance").style.color = "#00ffb3";
    else
        document.getElementById("balance").style.color = "#ff4d88";
}

function saveToLocal() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

/* ===== LIVE DATE & TIME ===== */
function updateDateTime(){
    var now = new Date();

    document.getElementById("liveDate").innerText =
        now.toLocaleDateString("en-IN", {
            weekday:"long",
            year:"numeric",
            month:"long",
            day:"numeric"
        });

    document.getElementById("liveTime").innerText =
        now.toLocaleTimeString("en-IN");
}

setInterval(updateDateTime,1000);
updateDateTime();