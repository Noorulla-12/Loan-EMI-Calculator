import React, { useState } from 'react';

export default function EmiCalculator() {
  const [amount, setAmount] = useState('500000');
  const [rate, setRate] = useState('10.5');
  const [tenure, setTenure] = useState('24');
  const [tenureType, setTenureType] = useState('months'); // 'months' or 'years'
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);

  const validateInputs = () => {
    const newErrors = {};
    const P = parseFloat(amount);
    const R = parseFloat(rate);
    const T = parseFloat(tenure);

    if (!amount || isNaN(P) || P <= 0) {
      newErrors.amount = 'Please enter a valid loan amount greater than ₹0.';
    } else if (P > 100000000) {
      newErrors.amount = 'Loan amount cannot exceed ₹10 Crore.';
    }

    if (rate === '' || isNaN(R) || R < 0) {
      newErrors.rate = 'Interest rate must be 0% or higher.';
    } else if (R > 60) {
      newErrors.rate = 'Interest rate cannot exceed 60% per annum.';
    }

    if (!tenure || isNaN(T) || T <= 0 || !Number.isInteger(T)) {
      newErrors.tenure = 'Please enter a valid whole number for tenure.';
    } else if (tenureType === 'years' && T > 40) {
      newErrors.tenure = 'Tenure cannot exceed 40 years.';
    } else if (tenureType === 'months' && T > 480) {
      newErrors.tenure = 'Tenure cannot exceed 480 months.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const calculateEMI = (e) => {
    e.preventDefault();
    if (!validateInputs()) {
      setResult(null);
      return;
    }

    const P = parseFloat(amount);
    const annualRate = parseFloat(rate);
    const n = tenureType === 'years' ? parseInt(tenure, 10) * 12 : parseInt(tenure, 10);

    let emi = 0;
    let totalPayment = 0;
    let totalInterest = 0;

    if (annualRate === 0) {
      emi = P / n;
      totalPayment = P;
      totalInterest = 0;
    } else {
      const r = annualRate / 12 / 100;
      const factor = Math.pow(1 + r, n);
      emi = (P * r * factor) / (factor - 1);
      totalPayment = emi * n;
      totalInterest = totalPayment - P;
    }

    setResult({
      emi: Math.round(emi),
      totalInterest: Math.round(totalInterest),
      totalPayment: Math.round(totalPayment),
    });
  };

  const handleReset = () => {
    setAmount('');
    setRate('');
    setTenure('');
    setErrors({});
    setResult(null);
  };

  const formatINR = (num) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(num);
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Loan EMI Calculator</h2>
        <p style={styles.subtitle}>Calculate your monthly EMI and total interest payable</p>

        <form onSubmit={calculateEMI} noValidate>
          <div style={styles.fieldGroup}>
            <label style={styles.label}>Loan Amount (₹)</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="e.g., 500000"
              style={errors.amount ? { ...styles.input, ...styles.inputError } : styles.input}
            />
            {errors.amount && <span style={styles.errorText}>{errors.amount}</span>}
          </div>

          <div style={styles.fieldGroup}>
            <label style={styles.label}>Annual Interest Rate (%)</label>
            <input
              type="number"
              step="0.1"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
              placeholder="e.g., 10.5"
              style={errors.rate ? { ...styles.input, ...styles.inputError } : styles.input}
            />
            {errors.rate && <span style={styles.errorText}>{errors.rate}</span>}
          </div>

          <div style={styles.fieldGroup}>
            <label style={styles.label}>Loan Tenure</label>
            <div style={styles.tenureRow}>
              <input
                type="number"
                value={tenure}
                onChange={(e) => setTenure(e.target.value)}
                placeholder="e.g., 24"
                style={
                  errors.tenure
                    ? { ...styles.input, ...styles.inputError, flex: 1 }
                    : { ...styles.input, flex: 1 }
                }
              />
              <select
                value={tenureType}
                onChange={(e) => setTenureType(e.target.value)}
                style={styles.select}
              >
                <option value="months">Months</option>
                <option value="years">Years</option>
              </select>
            </div>
            {errors.tenure && <span style={styles.errorText}>{errors.tenure}</span>}
          </div>

          <div style={styles.buttonRow}>
            <button type="submit" style={styles.primaryBtn}>
              Calculate EMI
            </button>
            <button type="button" onClick={handleReset} style={styles.secondaryBtn}>
              Reset
            </button>
          </div>
        </form>

        {result && (
          <div style={styles.resultBox}>
            <div style={styles.resultRow}>
              <span>Monthly EMI</span>
              <strong style={styles.emiHighlight}>{formatINR(result.emi)}</strong>
            </div>
            <div style={styles.resultRow}>
              <span>Principal Amount</span>
              <strong>{formatINR(parseFloat(amount))}</strong>
            </div>
            <div style={styles.resultRow}>
              <span>Total Interest Payable</span>
              <strong style={styles.interestHighlight}>{formatINR(result.totalInterest)}</strong>
            </div>
            <hr style={styles.divider} />
            <div style={styles.resultRow}>
              <span>Total Amount Payable</span>
              <strong>{formatINR(result.totalPayment)}</strong>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    fontFamily: 'system-ui, -apple-system, sans-serif',
    backgroundColor: '#f4f6f9',
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '16px',
  },
  card: {
    backgroundColor: '#ffffff',
    padding: '24px',
    borderRadius: '12px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
    width: '100%',
    maxWidth: '420px',
  },
  title: { margin: '0 0 4px 0', color: '#1a2b49', fontSize: '22px' },
  subtitle: { margin: '0 0 20px 0', color: '#64748b', fontSize: '14px' },
  fieldGroup: { marginBottom: '16px' },
  label: { display: 'block', marginBottom: '6px', fontWeight: '600', fontSize: '14px', color: '#334155' },
  input: {
    width: '100%',
    padding: '10px 12px',
    borderRadius: '8px',
    border: '1px solid #cbd5e1',
    fontSize: '15px',
    boxSizing: 'border-box',
  },
  inputError: { borderColor: '#dc2626', backgroundColor: '#fef2f2' },
  errorText: { color: '#dc2626', fontSize: '12px', marginTop: '4px', display: 'block' },
  tenureRow: { display: 'flex', gap: '8px' },
  select: {
    padding: '10px 12px',
    borderRadius: '8px',
    border: '1px solid #cbd5e1',
    fontSize: '15px',
    backgroundColor: '#fff',
  },
  buttonRow: { display: 'flex', gap: '10px', marginTop: '20px' },
  primaryBtn: {
    flex: 2,
    padding: '12px',
    backgroundColor: '#16a34a',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    fontWeight: '600',
    fontSize: '15px',
    cursor: 'pointer',
  },
  secondaryBtn: {
    flex: 1,
    padding: '12px',
    backgroundColor: '#e2e8f0',
    color: '#334155',
    border: 'none',
    borderRadius: '8px',
    fontWeight: '600',
    fontSize: '15px',
    cursor: 'pointer',
  },
  resultBox: {
    marginTop: '24px',
    padding: '16px',
    backgroundColor: '#f8fafc',
    borderRadius: '8px',
    border: '1px solid #e2e8f0',
  },
  resultRow: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '10px',
    fontSize: '14px',
    color: '#334155',
  },
  emiHighlight: { color: '#16a34a', fontSize: '18px' },
  interestHighlight: { color: '#d97706' },
  divider: { border: 'none', borderTop: '1px solid #cbd5e1', margin: '10px 0' },
};
