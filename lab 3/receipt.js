let name = localStorage.getItem("name") || "";
let books = JSON.parse(localStorage.getItem("books")) || [];

let totalDeposit = books.length * 200;

let result = "Name: " + name + "<br><br>";
result += "Books:<br>";

for (let i = 0; i < books.length; i++) {
    result += books[i] + "<br>";
}

result += "<br>Total Deposit: " + totalDeposit + " Taka";

document.getElementById("receipt").innerHTML = result;

function goBack() {
    window.location.href = "index.html";
}