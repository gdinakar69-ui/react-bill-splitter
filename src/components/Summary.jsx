function Summary({ bill, tip, people }) {
  const billAmount = Number(bill);
  const tipPercentage = Number(tip);
  const numberOfPeople = Number(people);

  if (bill === "") {
    return null;
  }

  if (
    billAmount < 0 ||
    tipPercentage < 0 ||
    numberOfPeople < 1
  ) {
    return (
      <p className="error">
        Please enter valid values.
      </p>
    );
  }

  const tipAmount = (billAmount * tipPercentage) / 100;
  const totalBill = billAmount + tipAmount;
  const perPerson = totalBill / numberOfPeople;

  return (
    <div>
      <h2>Bill Summary</h2>

      <p>Bill Amount: ₹{billAmount.toFixed(2)}</p>
      <p>Tip Amount: ₹{tipAmount.toFixed(2)}</p>
      <p>Total Bill: ₹{totalBill.toFixed(2)}</p>
      <p>Each Person Pays: ₹{perPerson.toFixed(2)}</p>
    </div>
  );
}

export default Summary;