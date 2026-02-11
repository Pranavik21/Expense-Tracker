let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const dateInput = document.getElementById("date");
const categoryInput = document.getElementById("category");
const addBtn = document.getElementById("addBtn");
const expenseList = document.getElementById("expenseList");
const totalDisplay = document.getElementById("total");

addBtn.addEventListener("click", addExpense);

descriptionInput.addEventListener("keydown", function(e) {
  if (e.key === "Enter") addExpense();
});

function addExpense() {
  const description = descriptionInput.value.trim();
  const amount = parseFloat(amountInput.value);
  const date = dateInput.value;
  const category = categoryInput.value;

  if (!description || !amount || !date) return;

  const expense = {
    id: Date.now(),
    description,
    amount,
    date,
    category
  };

  expenses.push(expense);
  saveAndRender();

  descriptionInput.value = "";
  amountInput.value = "";
  dateInput.value = "";
}

function saveAndRender() {
  localStorage.setItem("expenses", JSON.stringify(expenses));
  renderExpenses();
}

function renderExpenses() {
  expenseList.innerHTML = "";
  let total = 0;

  expenses.forEach(expense => {
    total += expense.amount;

    const li = document.createElement("li");
    li.innerHTML = `
      ${expense.description} (€${expense.amount}) 
      <button class="delete-btn" onclick="deleteExpense(${expense.id})">X</button>
    `;

    expenseList.appendChild(li);
  });

  totalDisplay.textContent = total.toFixed(2);
}

function deleteExpense(id) {
  expenses = expenses.filter(expense => expense.id !== id);
  saveAndRender();
}

renderExpenses();
// to add the data part

const downloadBtn = document.getElementById("downloadBtn");

downloadBtn.addEventListener("click", downloadCSV);

function downloadCSV() {
  if (expenses.length === 0) return;

  let csv = "Description,Amount,Date,Category\n";

  expenses.forEach(expense => {
    csv += `${expense.description},${expense.amount},${expense.date},${expense.category}\n`;
  });

  const blob = new Blob([csv], { type: "text/csv" });
  const url = window.URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "expenses.csv";
  a.click();

  window.URL.revokeObjectURL(url);
}
