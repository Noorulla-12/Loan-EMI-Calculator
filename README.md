# Loan EMI Calculator (React Component)

A responsive React Loan EMI Calculator component (`EmiCalculator.jsx`) with input validation, boundary checks, and formatted Indian Rupee (`₹`) financial outputs.

## Features
- **Inputs:** Loan Amount (`₹`), Annual Interest Rate (`%`), and Loan Tenure (Months or Years).
- **Input Validation:** Blocks empty fields, negative values, decimal tenures, and unrealistic upper limits with inline error messages.
- **Edge Case Handling:** Accurately calculates zero-interest (`0%`) loans without division-by-zero errors.
- **Outputs:** Monthly EMI, Principal Amount, Total Interest Payable, and Total Amount Payable.

## Formula Used
$$EMI = \frac{P \times r \times (1 + r)^n}{(1 + r)^n - 1}$$

Where:
- $P$ = Principal Loan Amount
- $r$ = Monthly Interest Rate ($\text{Annual Rate} / 12 / 100$)
- $n$ = Loan Tenure in Months

## QA Test Scenarios Verified
1. **Valid Input:** `₹5,00,000` at `10.5%` for `24 months` → Monthly EMI: `₹23,188`, Total Interest: `₹56,512`.
2. **Zero Interest Boundary:** `₹1,20,000` at `0%` for `12 months` → Monthly EMI: `₹10,000`, Total Interest: `₹0`.
3. **Negative / Empty Validation:** Displays field-level error messages and prevents invalid calculations.
4. **Tenure Unit Toggle:** Switching between Months and Years converts $n$ accurately.
