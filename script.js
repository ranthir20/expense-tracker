const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");
const list = document.getElementById("list");
const form = document.getElementById("transaction-form");
const text = document.getElementById("text");
const amount = document.getElementById("amount");
const type = document.getElementById("type");
const clearBtn = document.getElementById("clear");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function updateUI() {
    list.innerHTML = "";

    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach((transaction, index) => {
        const li = document.createElement("li");

        li.className = transaction.type;

        li.innerHTML = `
            <span>${transaction.text}</span>
            <span>₹${Number(transaction.amount).toFixed(2)}</span>
            <button class="delete-btn" onclick="deleteTransaction(${index})">X</button>
        `;

        list.appendChild(li);

        if (transaction.type === "income") {
            totalIncome += Number(transaction.amount);
        } else {
            totalExpense += Number(transaction.amount);
        }
    });

    balance.innerText = `₹${(totalIncome - totalExpense).toFixed(2)}`;
    income.innerText = `₹${totalIncome.toFixed(2)}`;
    expense.innerText = `₹${totalExpense.toFixed(2)}`;

    localStorage.setItem("transactions", JSON.stringify(transactions));
}

form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (text.value.trim() === "" || Number(amount.value) <= 0) {
        alert("Please enter a valid description and amount.");
        return;
    }

    const transaction = {
        text: text.value.trim(),
        amount: Number(amount.value),
        type: type.value
    };

    transactions.push(transaction);

    text.value = "";
    amount.value = "";

    updateUI();
});

function deleteTransaction(index) {
    if (confirm("Delete this transaction?")) {
        transactions.splice(index, 1);
        updateUI();
    }
}

clearBtn.addEventListener("click", function () {
    if (confirm("Clear all transactions?")) {
        transactions = [];
        updateUI();
    }
});

updateUI();