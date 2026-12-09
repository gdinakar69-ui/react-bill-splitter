function TipSelector({ tip, setTip }) {
  return (
    <div>
      <label>Tip Percentage</label>

      <div>
        {[5, 10, 15].map((value) => (
          <button
            key={value}
            onClick={() => setTip(value)}
          >
            {value}%
          </button>
        ))}
      </div>

      <input
        type="number"
        value={tip}
        onChange={(e) => setTip(e.target.value)}
        placeholder="Custom tip percentage"
      />
    </div>
  );
}

export default TipSelector;