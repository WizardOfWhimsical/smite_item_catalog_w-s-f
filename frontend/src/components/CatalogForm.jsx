import { useState } from "react";
import Input from "./Input";

const NO_OP = () => {};
export default function UserForm({
  onUpdateName = NO_OP,
  onUpdateStats = NO_OP,
  onUpdatePassive = NO_OP,
}) {
  // Individual state variables and setters for each input
  const [itemName, setItemName] = useState("");
  const [itemStats, setItemStats] = useState("");
  const [passive, setPassive] = useState("");

  // Handles form submission using the inputs' "name" attributes
  const handleSubmit = (e) => {
    e.preventDefault();

    // e.target.elements accesses the form inputs by their "name" attribute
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
