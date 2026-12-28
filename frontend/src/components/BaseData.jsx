import Input from "./Input";
import Button from "./Button";

import { useState } from "react";

export default function BaseData({ handleBase = () => {} }) {
  const [name, setName] = useState("");
  const [cost, setCost] = useState(0);

  function onUpdateName(name) {
    console.log(name);
    setName(name);
  }
  function onUpdateCost(cost) {
    console.log(cost);
    setCost(cost);
  }
  function setBase() {
    handleBase({ name, cost });
  }

  return (
    <div className="flex gap-2">
      <Input
        onUpdate={onUpdateName}
        placeholder="Enter item name here"
        name="itemName"
      />
      <Input
        onUpdate={onUpdateCost}
        placeholder="Enter item cost here"
        name="itemCost"
        type="number"
      />
      <Button type="button" onClick={setBase}>
        +
      </Button>
    </div>
  );
}
