const form = document.getElementById('transaction-form');
const titleInput = document.getElementById('title');
const amountInput = document.getElementById('amount');
const categoryInput = document.getElementById('category');
const list = document.getElementById('transaction-list');
const balanceEl = document.getElementById('balance');
const incomeEl = document.getElementById('total-income');
const expenseEl = document.getElementById('total-expense');
const filterSelect = document.getElementById('filter-category');
const themeToggle = document.getElementById('theme-toggle');
const canvas = document.getElementById('expense-chart');
const ctx = canvas.getContext('2d');

let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

function saveAndRender() {
  localStorage.setItem('transactions', JSON.stringify(transactions));
  renderTransactions();
  updateSummary();
  drawChart();
}

function addTransaction(e) {
  e.preventDefault();
  const amount = parseFloat(amountInput.value);
  if (isNaN(amount) || amount === 0) return;

  const transaction = {
    id: Date.now(),
    title: titleInput.value.trim(),
    amount,
    category: categoryInput.value
  };

  transactions.unshift(transaction);
  form.reset();
  saveAndRender();
}

function deleteTransaction(id) {
  transactions = transactions.filter(t => t.id !== id);
  saveAndRender();
}

function renderTransactions() {
  const filter = filterSelect.value;
  list.innerHTML = '';

  const filtered = filter === 'All'
    ? transactions
    : transactions.filter(t => t.category === filter);

  filtered.forEach(t => {
    const sign = t.amount < 0 ? '-' : '+';
    const item = document.createElement('li');
    item.classList.add(t.amount < 0 ? 'minus' : 'plus');

    item.innerHTML = `
      <div>
        <strong>${t.title}</strong> <small>(${t.category})</small>
      </div>
      <div>
        <span>${sign}$${Math.abs(t.amount).toFixed(2)}</span>
        <button class="delete-btn" onclick="deleteTransaction(${t.id})">✕</button>
      </div>
    `;
    list.appendChild(item);
  });
}

function updateSummary() {
  const amounts = transactions.map(t => t.amount);
  const total = amounts.reduce((acc, item) => acc + item, 0);
  const income = amounts.filter(item => item > 0).reduce((acc, item) => acc + item, 0);
  const expense = amounts.filter(item => item < 0).reduce((acc, item) => acc + item, 0) * -1;

  balanceEl.textContent = '$${total.toFixed(2)}';
incomeEl.textContent = '+$${income.toFixed(2)}';
expenseEl.textContent = '-$${expense.toFixed(2)}';
}

function drawChart() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const expenses = transactions.filter(t => t.amount < 0);

  if (expenses.length === 0) {
    ctx.fillStyle = '#888';
    ctx.font = '14px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('No expense data to display', canvas.width / 2, canvas.height / 2);
    return;
  }

  const categoryTotals = {};
  expenses.forEach(t => {
    categoryTotals[t.category] = (categoryTotals[t.category] || 0) + Math.abs(t.amount);
  });

  const totalExpense = Object.values(categoryTotals).reduce((a, b) => a + b, 0);
  const colors = ['#2563eb', '#dc2626', '#16a34a', '#d97706', '#7c3aed'];
  let startAngle = 0;

  Object.entries(categoryTotals).forEach(([category, value], index) => {
    const sliceAngle = (value / totalExpense) * 2 * Math.PI;
    ctx.beginPath();
    ctx.moveTo(125, 125);
    ctx.arc(125, 125, 90, startAngle, startAngle + sliceAngle);
    ctx.closePath();
    ctx.fillStyle = colors[index % colors.length];
    ctx.fill();
    startAngle += sliceAngle;
  });

  // Inner cutout for donut style
  ctx.beginPath();
  ctx.arc(125, 125, 50, 0, 2 * Math.PI);
  ctx.fillStyle = getComputedStyle(document.body).getPropertyValue('--surface');
  ctx.fill();
}

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  themeToggle.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
  drawChart();
});

form.addEventListener('submit', addTransaction);
filterSelect.addEventListener('change', renderTransactions);

saveAndRender();