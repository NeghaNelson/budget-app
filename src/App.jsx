import React, { useState } from "react";

export default function App() {
  const [income, setIncome] = useState("");
  const [rent, setRent] = useState("");
  const [food, setFood] = useState("");
  const [transport, setTransport] = useState("");
  const [other, setOther] = useState("");
  const [balance, setBalance] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null); // State for custom error message

  const handleCalculate = () => {
    const errors = [];
    const vals = {
      "Monthly Income": parseFloat(income),
      "Rent / EMI": parseFloat(rent),
      "Food Expenses": parseFloat(food),
      "Transport Expenses": parseFloat(transport),
      "Other Expenses": parseFloat(other),
    };

    Object.entries(vals).forEach(([label, num]) => {
      // Check for non-numeric or zero/negative values for income and expenses
      if (isNaN(num) || num < 0 || (label !== "Monthly Income" && num === 0)) {
        errors.push(`${label} must be entered and greater than 0.`);
      }
    });

    if (errors.length) {
      // Use custom UI message instead of alert()
      setErrorMessage(errors.join(" | "));
      setBalance(null);
      return;
    }

    // Clear error message on successful validation
    setErrorMessage(null);

    const totalExpenses =
      vals["Rent / EMI"] +
      vals["Food Expenses"] +
      vals["Transport Expenses"] +
      vals["Other Expenses"];
    const remaining = vals["Monthly Income"] - totalExpenses;
    setBalance(parseFloat(remaining.toFixed(2)));
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>💰 Budget Calculator</h2>

        {/* Custom Error Message Box */}
        {errorMessage && (
          <div style={styles.errorBox}>
            {errorMessage}
            <button onClick={() => setErrorMessage(null)} style={styles.closeButton}>
              ×
            </button>
          </div>
        )}

        {[
          { label: "Monthly Income", value: income, setter: setIncome },
          { label: "Rent / EMI", value: rent, setter: setRent },
          { label: "Food Expenses", value: food, setter: setFood },
          { label: "Transport Expenses", value: transport, setter: setTransport },
          { label: "Other Expenses", value: other, setter: setOther },
        ].map((item) => (
          <label key={item.label} style={styles.label}>
            {item.label}:
            <input
              type="number"
              value={item.value}
              onChange={(e) => item.setter(e.target.value)}
              style={styles.input}
              placeholder={`Enter ${item.label.toLowerCase()}`}
            />
          </label>
        ))}

        <button onClick={handleCalculate} style={styles.button}>
          Calculate Balance
        </button>

        {balance !== null && (
          <div style={styles.result}>
            {balance < 0 ? (
              <p style={{ ...styles.message, color: "#e74c3c" }}>
                Remaining Balance: ₹{Math.abs(balance).toFixed(2)} <br />
                <strong>You are overspending!</strong>
              </p>
            ) : (
              <p style={{ ...styles.message, color: "#27ae60" }}>
                Remaining Balance: ₹{balance.toFixed(2)} <br />
                <strong>Good job managing your expenses!</strong>
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    background: "linear-gradient(135deg, #74ebd5 0%, #acb6e5 100%)",
    minHeight: "100vh",
    // 💡 FORCE FULL WIDTH to ensure background covers the screen
    width: "100vw", 
    // 🔥 Centering logic is robust
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
  },
  card: {
    backgroundColor: "#ffffff",
    padding: "50px 40px",
    borderRadius: "25px",
    boxShadow: "0 20px 60px rgba(0,0,0,0.2)",
    width: "400px",
    maxWidth: "100%", // Added for better mobile responsiveness
    textAlign: "center",
    transition: "transform 0.3s",
  },
  title: {
    marginBottom: "30px",
    color: "#34495e",
    fontSize: "28px",
  },
  label: {
    display: "block",
    marginBottom: "20px",
    fontWeight: "500",
    color: "#555",
    textAlign: "left",
  },
  input: {
    width: "100%",
    padding: "14px 12px",
    marginTop: "8px",
    borderRadius: "12px",
    border: "1px solid #ddd",
    outline: "none",
    fontSize: "15px",
    transition: "0.3s",
  },
  button: {
    width: "100%",
    padding: "15px",
    marginTop: "15px",
    background: "linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)",
    color: "#fff",
    border: "none",
    borderRadius: "15px",
    fontSize: "18px",
    cursor: "pointer",
    fontWeight: "600",
    boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
    transition: "0.3s",
  },
  result: {
    marginTop: "30px",
    textAlign: "center",
    padding: "15px",
    borderRadius: "15px",
    backgroundColor: "#f9f9f9",
    boxShadow: "inset 0 2px 5px rgba(0,0,0,0.05)",
  },
  message: {
    fontSize: "17px",
    lineHeight: "1.6",
    fontWeight: "500",
  },
  // New styles for the custom error box
  errorBox: {
    backgroundColor: "#fbecec",
    color: "#c0392b",
    padding: "15px",
    marginBottom: "20px",
    borderRadius: "10px",
    border: "1px solid #e74c3c",
    position: "relative",
    textAlign: "left",
    fontWeight: "500",
  },
  closeButton: {
    position: "absolute",
    right: "10px",
    top: "50%",
    transform: 'translateY(-50%)',
    background: "none",
    border: "none",
    color: "#c0392b",
    fontSize: "18px",
    cursor: "pointer",
    padding: "5px",
  },
};