import Input from "./Input";
import Button from "./Button";

import Stats from "./Stats";
import PassiveStats from "./PassiveStats";

import { useState } from "react";

const NO_OP = () => {};
export default function UserForm({ onCreateItem = NO_OP }) {
  const [name, setName] = useState("");
  const [cost, setCost] = useState(0);

  const [stats, setStats] = useState([]);

  const [effect, setEffect] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const submittedData = {
      name,
      cost,
      stats,
      effect,
    };

    console.log("Form Submitted sending to App.jsx\n", submittedData);
    onCreateItem(submittedData);
  };

  function onUpdateName(name) {
    console.log(name);
    setName(name);
  }
  function onUpdateCost(cost) {
    console.log(cost);
    setCost(cost);
  }

  function handleStats(statsValue) {
    console.log(statsValue);
    setStats((p) => [...p, statsValue]);
  }

  function handleEffect(passive) {
    console.log("out of componenet");
    console.log(passive);
    setEffect((p) => [...p, passive]);
  }

  return (
    <form
      className="flex flex-col justify-between gap-2"
      onSubmit={handleSubmit}
    >
      <section>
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
        </div>
        <Stats handleStats={handleStats} />
      </section>

      <section>
        <PassiveStats handleEffect={handleEffect} />
      </section>
      <Button type="submit">Submit</Button>
    </form>
  );
}
