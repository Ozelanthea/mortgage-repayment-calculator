import './style.css'

const clear = document.querySelector("#clear");
const form = document.querySelector("form");
const mortgageAmount = document.querySelector("#mortgage-amount") as HTMLInputElement;
const mortgageTerm = document.querySelector("#mortgage-term") as HTMLInputElement;
const interestRate = document.querySelector("#interest-rate") as HTMLInputElement;
const mortgageType = document.querySelector("#mortgage-type");
const repayment = document.querySelector("#repayment") as HTMLInputElement;
const interest = document.querySelector("#interest") as HTMLInputElement;
const mortgageAmountError = document.querySelector("#mortgage-amount-error") as HTMLElement;
const mortgageTermError = document.querySelector("#mortgage-term-error") as HTMLElement;
const interestRateError = document.querySelector("#interest-rate-error") as HTMLElement;
const mortgageTypeError = document.querySelector("#mortgage-type-error") as HTMLElement;
const resultsEmpty = document.querySelector("#results-empty") as HTMLElement;
const resultsComplete = document.querySelector("#results-complete") as HTMLElement;
const monthlyRepaymentValue = document.querySelector("#monthly-repayment-value");
const totalRepaymentValue = document.querySelector("#total-repayment-value");
const repaymentBox = document.querySelector("#repayment-box") as HTMLElement;
const interestBox = document.querySelector("#interest-box") as HTMLElement;

function updateMortgageTypeStyles() {
    repaymentBox.classList.toggle("bg-lime/20", repayment.checked);
    repaymentBox.classList.toggle("border-lime", repayment.checked);
    repaymentBox.classList.toggle("border-slate-700", !repayment.checked);
    interestBox.classList.toggle("bg-lime/20", interest.checked);
    interestBox.classList.toggle("border-lime", interest.checked);
    interestBox.classList.toggle("border-slate-700", !interest.checked);
}

repayment.addEventListener("change", updateMortgageTypeStyles);
interest.addEventListener("change", updateMortgageTypeStyles);

function validateField(input: HTMLInputElement, errorEl: HTMLElement) {
    const wrapper = input.parentElement as HTMLElement;
    const affix = wrapper.querySelector("span") as HTMLElement;
    const raw = input.value.trim();

    const setError = (msg: string) => {
        errorEl.textContent = msg;
        wrapper.classList.add('border-red');
        wrapper.classList.remove('border-slate-300');
        affix.classList.add('bg-red', 'text-white');
        affix.classList.remove('bg-slate-100', 'text-slate-500');
        return false;
    };

    if (raw === "") {
        return setError("This field is required.");
    }

    const num = Number(raw);

    if (isNaN(num)) {
        return setError("Please enter a valid number.");
    } 
    
    if(num <= 0) {
        return setError("Must be greater than zero.");
    } 
        
    errorEl.textContent = "";
    wrapper.classList.remove('border-red');
    wrapper.classList.add('border-slate-300');
    affix.classList.remove('bg-red', 'text-white');
    affix.classList.add('bg-slate-100', 'text-slate-500');
    return true;
}


form.addEventListener("submit", (e) => {
    e.preventDefault();

    const isAmountValid = validateField(mortgageAmount, mortgageAmountError);
    const isTermValid = validateField(mortgageTerm, mortgageTermError);
    const isRateValid = validateField(interestRate, interestRateError);
    const isTypeValid = repayment.checked || interest.checked;

    mortgageTypeError.textContent = isTypeValid ? "" : "Please select a mortgage type.";

    if (!isAmountValid || !isTermValid || !isRateValid || !isTypeValid) {
        return;
    }

    const principal = Number(mortgageAmount.value);

    const monthlyRate = (Number(interestRate.value) / 100) / 12;

    const totalPayments = Number(mortgageTerm.value) * 12;

    const monthylyRepayment = principal * (monthlyRate * Math.pow(1 + monthlyRate, totalPayments)) / (Math.pow(1 + monthlyRate, totalPayments) - 1);

    const totalRepayment = monthylyRepayment * totalPayments;

    const monthylyRepaymentInterestOnly = principal * monthlyRate;

    const totalRepaymentInterestOnly = monthylyRepaymentInterestOnly * totalPayments;

    const monthlyRepaymentFinal = repayment.checked ? monthylyRepayment : monthylyRepaymentInterestOnly;

    const totalRepaymentFinal = repayment.checked ? totalRepayment : totalRepaymentInterestOnly;

    monthlyRepaymentValue.textContent = `£${monthlyRepaymentFinal.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

    totalRepaymentValue.textContent = `£${totalRepaymentFinal.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

    resultsEmpty.hidden = true;
    resultsComplete.hidden = false;

})

clear.addEventListener("click", () => {
    mortgageAmount.value = "";
    mortgageTerm.value = "";
    interestRate.value = "";
    repayment.checked = false;
    interest.checked = false;
    updateMortgageTypeStyles();
    resultsComplete.hidden = true;
    resultsEmpty.hidden = false;
})