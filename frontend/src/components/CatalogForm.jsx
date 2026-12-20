import Input from "./Input";
import Button from "./Button";
import EffectActivation from "./EffectActivation";

import { useState } from "react";

const NO_OP = () => {};
export default function UserForm({
  //   onUpdateStats = NO_OP,
  //   onUpdatePassive = NO_OP,
  onCreateItem = NO_OP,
}) {
  const [selfClear, setSelfClear] = useState(false);

  const [name, setName] = useState("");

  const [stats, setStats] = useState([]);
  const [statName, setStatName] = useState("");
  const [statNumber, setStatNumber] = useState(0);

  const [passive, setPassive] = useState({
    type: "passive",
    activation: "",
    description: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const submittedData = {
      name,
      stats,
      passive,
    };

    console.log("Form Submitted:", submittedData);
    onCreateItem(submittedData);
  };

  function addStats() {
    console.log("stacking stats");
    setStats((p) => [...p, { [statName]: statNumber }]);
  }

  function addPassive() {
    console.log("Hello Kitty");
    setSelfClear(true);
    setSelfClear(false);
  }

  function onUpdateName(name) {
    console.log(name);
    setName(name);
  }
  function onUpdateStatName(stat) {
    console.log(stat);
    setStatName(stat);
  }
  function onUpdateStatNumbers(number) {
    setStatNumber(parseInt(number));
  }

  function handlePassiveType(e) {
    setPassive((previous) => ({
      ...previous,
      type: e.target?.value,
    }));
  }

  function handleDescription(value) {
    console.log(value);
    setPassive((previous) => ({
      ...previous,
      description: value,
    }));
  }

  function handleActivationChange(objValue) {
    console.log(objValue);
  }

  return (
    <form
      className="flex flex-col justify-between gap-2"
      onSubmit={handleSubmit}
    >
      <section>
        <Input
          className="flex gap-2"
          selfClear={selfClear}
          onUpdate={onUpdateName}
          placeholder="Enter item name here"
          name="itemName"
        />
        <div className="flex gap-2">
          <Input
            selfClear={selfClear}
            onUpdate={onUpdateStatName}
            placeholder="Enter stats name"
            name="statName"
          />
          <Input
            selfClear={selfClear}
            onUpdate={onUpdateStatNumbers}
            placeholder="Enter number"
            name="statNumber"
            type="number"
          />
          <Button type="button" onClick={addStats}>
            +
          </Button>
        </div>
      </section>

      <section>
        <div className="flex flex-col justify-between">
          <div className="flex gap-2">
            <label htmlFor="trigger">Trigger type</label>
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
              //   alternate={false}
            />

            <Button type="button" onClick={addPassive}>
              +
            </Button>
          </div>
        </div>
      </section>
      <Button type="submit">Submit</Button>
    </form>
  );
}
