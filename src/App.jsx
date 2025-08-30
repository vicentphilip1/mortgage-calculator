import { useState } from "react";
import MortgageForm from "./components/MortgageForm";
import ResultsBox from "./components/ResultsBox";

export default function App() {
  const [monthly, setMonthly] = useState(null);
  const [total, setTotal] = useState(null);

  const calculate = ({ amount, years, interest, type }) => {
    const monthlyRate = interest / 100 / 12;
    const totalPayments = years * 12;

    let monthlyPayment;
    let totalRepayment;

    if (type === "repayment") {
      const x = Math.pow(1 + monthlyRate, totalPayments);
      monthlyPayment = (amount * monthlyRate * x) / (x - 1);
      totalRepayment = monthlyPayment * totalPayments;
    } else {
      monthlyPayment = amount * monthlyRate;
      totalRepayment = amount + monthlyPayment * totalPayments;
    }

    setMonthly(monthlyPayment.toFixed(2));
    setTotal(totalRepayment.toFixed(2));
  };

  const clear = () => {
    setMonthly(null);
    setTotal(null);
  };

  return (
    <div className="min-h-screen bg-blue-50 flex items-center justify-center p-6">
      <div className="grid md:grid-cols-2 gap-6 w-full max-w-5xl">
        <MortgageForm onCalculate={calculate} onClear={clear} />
        <ResultsBox monthly={monthly} total={total} />
      </div>
    </div>
  );
}
