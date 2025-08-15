document.addEventListener('DOMContentLoaded', () => {
    // Get DOM elements
    const principalInput = document.getElementById('principal');
    const rateInput = document.getElementById('rate');
    const timeInput = document.getElementById('time');
    const timeUnitSelect = document.getElementById('time-unit');
    const calculateBtn = document.getElementById('calculate-btn');
    const interestResult = document.getElementById('interest-result');
    const totalResult = document.getElementById('total-result');

    // Calculate interest when button is clicked
    calculateBtn.addEventListener('click', () => {
        // Get input values
        const principal = parseFloat(principalInput.value);
        const rate = parseFloat(rateInput.value);
        let time = parseFloat(timeInput.value);
        const timeUnit = timeUnitSelect.value;
        
        // Validate inputs
        if (isNaN(principal) {
            alert('Please enter a valid principal amount');
            principalInput.focus();
            return;
        }
        
        if (isNaN(rate)) {
            alert('Please enter a valid interest rate');
            rateInput.focus();
            return;
        }
        
        if (isNaN(time)) {
            alert('Please enter a valid time period');
            timeInput.focus();
            return;
        }
        
        // Convert time to years based on selected unit
        if (timeUnit === 'months') {
            time = time / 12;
        } else if (timeUnit === 'days') {
            time = time / 365;
        }
        
        // Calculate simple interest
        const interest = (principal * rate * time) / 100;
        const totalAmount = principal + interest;
        
        // Display results with animation
        interestResult.textContent = `₹${interest.toFixed(2)}`;
        totalResult.textContent = `₹${totalAmount.toFixed(2)}`;
        
        // Add animation effect
        interestResult.parentElement.style.animation = 'none';
        totalResult.parentElement.style.animation = 'none';
        setTimeout(() => {
            interestResult.parentElement.style.animation = 'pulse 0.5s';
            totalResult.parentElement.style.animation = 'pulse 0.5s';
        }, 10);
    });
});

// Add CSS animation dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }
`;
document.head.appendChild(style);