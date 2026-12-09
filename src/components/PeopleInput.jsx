function PeopleInput({ people, setPeople }) {
  return (
    <div>
      <label>Number of People</label>

      <input
        type="number"
        value={people}
        onChange={(e) => setPeople(e.target.value)}
        placeholder="Enter number of people"
      />
    </div>
  );
}

export default PeopleInput;