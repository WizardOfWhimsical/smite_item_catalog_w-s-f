import Input from "./Input";
import Button from "./Button";
import { useState } from "react";

const NO_OP = () => {};
export default function UserForm({
  //   onUpdateStats = NO_OP,
  //   onUpdatePassive = NO_OP,
  onCreateItem = NO_OP,
}) {
  const [name, setName] = useState("");
  const [stats, setStats] = useState([]);
  const [statName, setStatName] = useState("");
  const [statNumber, setStatNumber] = useState(0);
  //   const [passive] = useState([]);

  const [passive, setPassive] = useState({ type: "use", description: "" });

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

  return (
    <form
      className="flex flex-col justify-between gap-2"
      onSubmit={handleSubmit}
    >
      <section>
        <Input
          className="flex gap-2"
          selfClear={true}
          onUpdate={onUpdateName}
          placeholder="Enter item name here"
          name="itemName"
        />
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
      </section>

      <section>
        <div className="flex justify-between">
          <div>
            <label htmlFor="onUse">
              On Use
              <input
                id="onUse"
                type="radio"
                name="passiveType"
                value="use"
                checked={passive?.type === "use"}
                onChange={handlePassiveType}
              />
            </label>
            <label htmlFor="passive">
              Passive
              <input
                id="passive"
                type="radio"
                name="passiveType"
                value="passive"
                checked={passive?.type === "passive"}
                onChange={handlePassiveType}
              />
            </label>
          </div>
          <Input
            // onUpdate={onUpdatePassive}
            placeholder="Enter items passive skills"
            name="passive"
          />
          <Button type="button" onClick={addPassive}>
            +
          </Button>
        </div>
      </section>
      <Button type="submit">Submit</Button>
    </form>
  );
}
