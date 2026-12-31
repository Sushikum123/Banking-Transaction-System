console.log("smartBank Javascript is working!");
let balance = 50000;
let transactions = [];

const balanceElement = document.getElementById("balance");
const depositBtn = document.getElementById("depositBtn");
const withdrawBtn = document.getElementById("withdrawBtn");
const transactionList = 
document.getElementById("transactionList");
const transferBtn =
 document.getElementById("transferBtn");
const transferForm = 
document.getElementById("transferForm");
const receiverAccount =
 document.getElementById("receiverAccount");
const transferAmount = 
document.getElementById("transferAmount");

depositBtn.addEventListener("click", function () {
    let amount = Number(prompt("Enter deposit amount:"));

    if (amount > 0) {
        balance = balance + amount;

        transactions.push({
            type: "Deposit",
            amount: amount,
            date: new Date().toLocaleString()
        });

        balanceElement.innerText = "₹ " + balance.toFixed(2);
        displayTransactions();

        alert("Money deposited successfully!");
    } else {
        alert("Please enter a valid amount.");
    }
});

withdrawBtn.addEventListener("click", function () {
    let amount = Number(prompt("Enter withdrawal amount:"));

    if (amount > 0 && amount <= balance) {
        balance = balance - amount;

        transactions.push({
            type: "withdraw",
            amount: amount,
            date: new Date().toLocaleString()
        });

        balanceElement.innerText = "₹ " + balance.toFixed(2);
          displayTransactions();
        alert("Money withdrawn successfully!");
    } else {
        alert("Invalid amount or insufficient balance!");
    }
});

function displayTransactions() {

    transactionList.innerHTML = "";

    if (transactions.length === 0) {
        transactionList.innerHTML = "<p>No transactions yet.</p>";
        return;
    }

    transactions.forEach(function (transaction) {

        let item = document.createElement("tr");

        let sign = transaction.type === "Deposit" ? "+" : "-";

        let colorClass = transaction.type === "Deposit"
            ? "deposit-color"
            : "withdraw-color";


            item.innerHTML = `
            <td>${transaction.type}</td>

        <td>${transaction.account || "-"}</td>

        <td class="${colorClass}">
    ${sign} ₹${transaction.amount}
   </td>
    
    <td>${transaction.date}</td>

    <td class="success-status">Completed</td>
`;
        
        transactionList.appendChild(item);
    });
}
transferForm.addEventListener("submit", function (event) {

    event.preventDefault();

    let account = receiverAccount.value.trim();
    let amount = Number(transferAmount.value);

    if (account === "") {
        alert("Please enter receiver account number.");
        return;
    }

    if (amount <= 0 || amount > balance) {
        alert("Invalid amount or insufficient balance!");
        return;
    }

    balance = balance - amount;

    transactions.push({
    type: "Transfer",
    account: account,
    amount: amount,
    date: new Date().toLocaleString()
});
    

    balanceElement.innerText = "₹ " + balance.toFixed(2);

    displayTransactions();

    alert("Money transferred successfully!");

    transferForm.reset();

}); 
