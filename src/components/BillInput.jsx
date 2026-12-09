function BillInput({ bill, setBill }) {
  return (
    <div>
      <label>Bill Amount (₹)</label>

      <input
        type="number"
        value={bill}
        onChange={(e) => setBill(e.target.value)}
        placeholder="Enter bill amount"
      />
    </div>
  );
}

export default BillInput;