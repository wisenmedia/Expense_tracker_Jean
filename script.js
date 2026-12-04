//Expense Tracker project

document.addEventListener("DOMContentLoaded", () => {
  //Create variables

  const expenseForm = document.getElementById("expense-form");
  const expenseNameInput = document.getElementById("expense-name");
  const expenseAmountInput = document.getElementById("expense-amount");
  const expenseList = document.getElementById("expense-list");
  const totalAmountDisplay = document.getElementById("total-amount");

  // create local storage
  let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
  let totalAmount = calculateTotal();

  //use the reduce funtion to caculate the some amount
  function calculateTotal() {
    return expenses.reduce((sum, expense) => sum + expense.amount, 0);
  }

  //add event listener on the form
  expenseForm.addEventListener("submit", (e) => {
    // reset for default behavior
    e.preventDefault();

    //capture the Input value
    const name = expenseNameInput.value.trim();
    const amount = parseFloat(expenseAmountInput.value.trim()); //convert to decimal

    //check if the inputs are empty and amount is not null or negative
    if (name !== "" && !isNaN(amount) && amount > 0) {
      const newExpense = {
        id: Date.now(),
        name: name,
        amount: amount,
      }; //create an object

      //add data to object
      expenses.push(newExpense);
      saveExpensesToLocal(); // save data to local storage
      renderExpenses(); //show the li item added
      updateTotal();

      //reset field
      expenseAmountInput.value = "";
      expenseNameInput.value = "";
    }

    console.log(expenses);
  });

  //Render the expense list
  function renderExpenses() {
    //clear out or flush any existing formatting
    expenseList.innerHTML = "";

    //create an array to iterate through the expenses

    expenses.forEach((expense) => {
      const li = document.createElement("li"); //attach the li attrobute to the variable li
      li.innerHTML = `
      ${expense.name} - $${expense.amount}
      <button data-id="${expense.id}">Delete</button>
      `; // // very import-- pass in data-id ="${single array id"}

      expenseList.appendChild(li);
    });
  }
  //create local storage function *** very important concept to understand how to save to a local store
  function saveExpensesToLocal() {
    localStorage.setItem("expenses-data", JSON.stringify(expenses));
  }

  //create a function to display the updated total Amounts
  function updateTotal() {
    totalAmount = calculateTotal();
    totalAmountDisplay.textContent = totalAmount.toFixed(2);
  }

  //delete items not needed
  //first create an eventListener on the expenseList

  expenseList.addEventListener("click", (e) => {
    //check if the button next to the item is clicked
    if (e.target.tagName === "BUTTON") {
      //determine which button got clicked based on Data-id
      //declare a variable to hold the target Id
      const expenseId = parseInt(e.target.getAttribute("data-id"));

      // use filter function to return the return the rest of the items
      expenses = expenses.filter((expense) => expense.id != expenseId);

      // update the localStore, re-render the Expense List and update the total recalculate to TotalAmount
      saveExpensesToLocal();
      renderExpenses();
      updateTotal();
    }
  });
});
