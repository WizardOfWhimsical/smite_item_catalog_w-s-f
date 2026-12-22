import Input from "./Input";
import Button from "./Button";
import { useState } from "react";

export default function Stats({ handleStats = () => {} }) {
  const [statName, setStatName] = useState("");
  const [statNumber, setStatNumber] = useState("");

  function onUpdateStatName(statName) {
    setStatName(statName);
  }
  function onUpdateStatNumbers(number) {
    setStatNumber(number);
  }
  function addStats() {
    handleStats({ [statName]: statNumber });
    setStatName(() => "");
    setStatNumber(() => "");
  }

  return (
    <div className="flex gap-2">
      <Input
        onUpdate={onUpdateStatName}
        placeholder="Enter stats name"
        name="statName"
      />
      <Input
        onUpdate={onUpdateStatNumbers}
        placeholder="Enter number"
        name="statNumber"
        type="number"
      />
      <Button type="button" onClick={addStats}>
        +
      </Button>
    </div>
  );
}
