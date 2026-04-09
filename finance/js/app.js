const financeForm = document.getElementById('finance-form');
const transactionList = document.getElementById('transaction-list');
const searchBar = document.getElementById('search-bar');

let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

function displayTransactions(filter = '') {
    transactionList.innerHTML = '';
    const filtered = transactions.filter(t => t.name.toLowerCase().includes(filter.toLowerCase()));

    filtered.forEach((t, index) => {
        const div = document.createElement('div');
        div.className = `transaction-item ${t.amount < 0 ? 'expense' : 'income'} ${t.fav ? 'highlight' : ''}`;
        div.innerHTML = `
            <div>
                <strong title="Dodano: ${t.date}">${t.name}</strong> (${t.category})
            </div>
            <div>
                <span>${t.amount} €</span>
                <button onclick="toggleFav(${index})">⭐</button>
                <button onclick="deleteT(${index})">🗑️</button>
            </div>
        `;
        transactionList.appendChild(div);
    });
}

if(financeForm) {
    financeForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const newT = {
            name: document.getElementById('transaction-name').value,
            amount: document.getElementById('transaction-amount').value,
            category: document.getElementById('transaction-category').value,
            date: new Date().toLocaleDateString(),
            fav: false
        };
        transactions.push(newT);
        localStorage.setItem('transactions', JSON.stringify(transactions));
        financeForm.reset();
        displayTransactions();
    });
}

function deleteT(index) {
    transactions.splice(index, 1);
    localStorage.setItem('transactions', JSON.stringify(transactions));
    displayTransactions();
}

function toggleFav(index) {
    transactions[index].fav = !transactions[index].fav;
    localStorage.setItem('transactions', JSON.stringify(transactions));
    displayTransactions();
}

if(searchBar) {
    searchBar.addEventListener('input', (e) => displayTransactions(e.target.value));
}

displayTransactions();