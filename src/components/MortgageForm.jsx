import { useState } from "react";

export default function MortgageForm({ onCalculate, onClear }) {
  
  const [amount, setAmount] = useState("");
  const [term, setTerm] = useState("");
  const [rate, setRate] = useState("");
  const [mortgageType, setMortgageType] = useState("repayment");

  const handleSubmit = (e) => {
    e.preventDefault();

    
    onCalculate({
      amount: parseFloat(amount),
      years: parseFloat(term),
      interest: parseFloat(rate),
      type: mortgageType,
    });
  };

  const handleClear = () => {
    setAmount("");
    setTerm("");
    setRate("");
    setMortgageType("repayment");
    onClear();
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="font-semibold text-lg">Mortgage Calculator</h2>
        <button
          type="button"
          onClick={handleClear}
          className="text-sm text-gray-500 hover:underline"
        >
          Clear All
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        
        <div>
          <label className="block text-sm font-medium">Mortgage Amount</label>
          <div className="flex mt-1">
            <span className="px-3 flex items-center bg-blue-200 rounded-l">£</span>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full border rounded-r px-3 py-2 focus:outline-none focus:ring"
              required
            />
          </div>
        </div>

        
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium">Term</label>
            <div className="flex mt-1">
              <input
                type="number"
                value={term}
                onChange={(e) => setTerm(e.target.value)}
                className="w-full border rounded-l px-3 py-2 focus:outline-none focus:ring"
                required
              />
              <span className="px-3 flex items-center bg-blue-200 rounded-r">years</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium">Interest Rate</label>
            <div className="flex mt-1">
              <input
                type="number"
                value={rate}
                onChange={(e) => setRate(e.target.value)}
                className="w-full border rounded-l px-3 py-2 focus:outline-none focus:ring"
                required
              />
              <span className="px-3 flex items-center bg-blue-200 rounded-r">%</span>
            </div>
          </div>
        </div>

        {/* type radio */}
        <div>
          <label className="block text-sm font-medium mb-2">Mortgage Type</label>
          <div className="space-y-2">
            <label className="flex items-center border rounded px-3 py-2 cursor-pointer">
              <input
                type="radio"
                checked={mortgageType === "repayment"}
                onChange={() => setMortgageType("repayment")}
                className="mr-2"
              />
              Repayment
            </label>
            <label className="flex items-center border rounded px-3 py-2 cursor-pointer">
              <input
                type="radio"
                checked={mortgageType === "interest"}
                onChange={() => setMortgageType("interest")}
                className="mr-2"
              />
              Interest Only
            </label>
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-medium rounded-lg py-2 flex items-center justify-center"
        >
           Calculate
        </button>
      </form>
    </div>
  );
}
