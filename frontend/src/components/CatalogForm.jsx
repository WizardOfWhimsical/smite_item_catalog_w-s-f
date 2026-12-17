import Input from "./Input";

const NO_OP = () => {};
export default function UserForm({
  onUpdateName = NO_OP,
  onUpdateStats = NO_OP,
  onUpdatePassive = NO_OP,
}) {
  const handleSubmit = (e) => {
    e.preventDefault();

    const submittedData = {
      itemName: e.target.itemName.value,
      itemStats: e.target.itemStats.value,
      passive: e.target.passive.value,
    };

    console.log("Form Submitted:", submittedData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <Input
        onUpdate={onUpdateName}
        placeholder="Enter item name here"
        name="itemName"
      />

      <Input
        onUpdate={onUpdateStats}
        placeholder="Enter item stats"
        name="itemStats"
      />

      <Input
        onUpdate={onUpdatePassive}
        placeholder="Enter items passive skills"
        name="passive"
      />

      <button type="submit">Submit</button>
    </form>
  );
}
