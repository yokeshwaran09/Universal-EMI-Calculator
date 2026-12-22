
// Selecting HTML elements using DOM

const emiForm = document.getElementById("emiForm");

const category = document.getElementById("category");
const productName = document.getElementById("productName");
const price = document.getElementById("price");
const downPayment = document.getElementById("downPayment");
const interestRate = document.getElementById("interestRate");
const duration = document.getElementById("duration");

const errorMessage = document.getElementById("errorMessage");

const emptyMessage = document.getElementById("emptyMessage");
const resultSection = document.getElementById("resultSection");


// Currency formatting function

function formatCurrency(amount) {
    return amount.toLocaleString("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 2
    });
}


// Form submit event

emiForm.addEventListener("submit", function(event) {

    // Prevent page refresh
    event.preventDefault();

    // Getting input values

    const selectedCategory = category.value;
    const selectedProduct = productName.value.trim() || "Not specified";

    const productPrice = Number(price.value);
    const advancePayment = Number(downPayment.value);
    const annualRate = Number(interestRate.value);
    const years = Number(duration.value);


    // Input validation

    if (
        !selectedCategory ||
        !Number.isFinite(productPrice) ||
        !Number.isFinite(advancePayment) ||
        !Number.isFinite(annualRate) ||
        !Number.isFinite(years) ||
        productPrice <= 0 ||
        advancePayment < 0 ||
        advancePayment >= productPrice ||
        annualRate < 0 ||
        annualRate > 100 ||
        years <= 0 ||
        years > 100
    ) {

        errorMessage.textContent =
            "Please enter valid loan details. Down payment must be less than the product price.";

        resultSection.classList.add("d-none");
        emptyMessage.classList.remove("d-none");

        return;
    }


    errorMessage.textContent = "";


    // Loan amount calculation

    const loanAmount = productPrice - advancePayment;


    // Monthly interest rate

    const monthlyRate = annualRate / (12 * 100);


    // Convert years into months

    const months = Math.round(years * 12);


    // EMI calculation

    let emi;

    if (monthlyRate === 0) {

        emi = loanAmount / months;

    } else {

        emi = loanAmount *
            monthlyRate *
            Math.pow(1 + monthlyRate, months) /
            (Math.pow(1 + monthlyRate, months) - 1);

    }


    // Total payment calculation

    const totalPayment = emi * months;

    const totalInterest = totalPayment - loanAmount;


    // NEW: Total amount including down payment

    const totalCarCost = advancePayment + totalPayment;


    // Payment percentage calculation

    const principalPercentage =
        (loanAmount / totalPayment) * 100;

    const interestPercentage =
        (totalInterest / totalPayment) * 100;


    // Display results using DOM manipulation

    document.getElementById("monthlyEMI").textContent =
        formatCurrency(emi);

    document.getElementById("resultCategory").textContent =
        selectedCategory;

    document.getElementById("resultProduct").textContent =
        selectedProduct;

    document.getElementById("resultPrice").textContent =
        formatCurrency(productPrice);

    document.getElementById("resultDownPayment").textContent =
        formatCurrency(advancePayment);

    document.getElementById("resultLoan").textContent =
        formatCurrency(loanAmount);

    document.getElementById("resultRate").textContent =
        annualRate + "%";

    document.getElementById("resultDuration").textContent =
        months + " months";

    document.getElementById("totalInterest").textContent =
        formatCurrency(totalInterest);

    document.getElementById("totalPayment").textContent =
        formatCurrency(totalPayment);


    // NEW: Display total amount paid

    document.getElementById("totalCarCost").textContent =
        formatCurrency(totalCarCost);


    // Update payment breakdown progress bar

    const principalBar = document.getElementById("principalBar");
    const interestBar = document.getElementById("interestBar");

    principalBar.style.width = principalPercentage + "%";

    principalBar.setAttribute(
        "aria-valuenow",
        principalPercentage
    );

    interestBar.style.width = interestPercentage + "%";

    interestBar.setAttribute(
        "aria-valuenow",
        interestPercentage
    );


    // Show result section

    emptyMessage.classList.add("d-none");
    resultSection.classList.remove("d-none");

});


// Reset button functionality

emiForm.addEventListener("reset", function() {

    errorMessage.textContent = "";

    resultSection.classList.add("d-none");
    emptyMessage.classList.remove("d-none");

});
