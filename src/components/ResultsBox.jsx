export default function ResultsBox({ monthly, total }) {
  if (!monthly || !total) {
    return (
      <div className="bg-slate-800 text-white rounded-2xl p-6 w-full max-w-md flex items-center justify-center">
        <p className="text-sm text-gray-400">Fill in the form to see results</p>
      </div>
    );
  }

  return (
    <div className="bg-slate-800 text-white rounded-2xl p-6 w-full max-w-md">
      <h2 className="text-lg font-bold mb-2">Your results</h2>
      <p className="text-sm text-gray-300 mb-4">
        Your results are shown below based on the information you provided.
        To adjust, change the form and click "calculate repayments" again.
      </p>

      <div className="bg-slate-900 border-t-4 border-yellow-400 rounded-xl p-4">
        <p className="text-sm text-gray-400">Your monthly repayments</p>
        <p className="text-3xl font-bold text-yellow-400">£{monthly}</p>

        <hr className="my-4 border-gray-700" />

        <p className="text-sm text-gray-400">Total you'll repay over the term</p>
        <p className="text-xl font-semibold">£{total}</p>
      </div>
    </div>
  );
}
