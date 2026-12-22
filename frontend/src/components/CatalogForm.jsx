import Input from "./Input";
import Button from "./Button";
import EffectActivation from "./EffectActivation";
import Stats from "./Stats";

import { useState } from "react";

const NO_OP = () => {};
export default function UserForm({ onCreateItem = NO_OP }) {
  const [name, setName] = useState("");
  const [cost, setCost] = useState(0);

  const [stats, setStats] = useState([]);

  const [effect, setEffect] = useState([]);
  const [passive, setPassive] = useState({
    type: "trigger",
    activation: "",
    description: "",
  });

  const [alternate, setAlternate] = useState(true);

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

  function handlePassiveType(e) {
    setPassive((previous) => ({
      ...previous,
      type: e.target?.value,
    }));
    setAlternate(e.target?.value === "passive" ? false : true);
  }
  function handleDescription(value) {
    console.log("--Description", value);
    setPassive((previous) => ({
      ...previous,
      description: value,
    }));
  }
  function handleActivationChange(objValue) {
    console.log(objValue);
    console.log("the one above me");
    setPassive((previous) => ({
      ...previous,
      ...objValue,
    }));
  }

  function additionalPassive() {
    console.log("Hello Kitty");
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
        <div className="flex flex-col justify-between">
          <div className="flex gap-2">
            <label htmlFor="trigger">Triggered</label>
            <input
              id="trigger"
              type="radio"
              name="type"
              value="trigger"
              checked={passive?.type === "trigger"}
              onChange={handlePassiveType}
            />
            <label htmlFor="passive">Passive</label>
            <input
              id="passive"
              type="radio"
              name="type"
              value="passive"
              checked={passive?.type === "passive"}
              onChange={handlePassiveType}
            />
          </div>

          <Input
            onUpdate={handleDescription}
            placeholder="Enter skill description"
            name="description"
          />
          <div>
            <EffectActivation
              handleActivationChange={handleActivationChange}
              alternate={alternate}
            />

            <Button type="button" onClick={additionalPassive}>
              +
            </Button>
          </div>
        </div>
      </section>
      <Button type="submit">Submit</Button>
    </form>
  );
}
