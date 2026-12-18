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
  const [passive] = useState([]);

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

  return (
    <form
      className="flex flex-col justify-between gap-2"
      onSubmit={handleSubmit}
    >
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

      <div className="flex justify-between">
        <Input
          // onUpdate={onUpdatePassive}
          placeholder="Enter items passive skills"
          name="passive"
        />
        <Button type="button" onClick={addPassive}>
          +
        </Button>
      </div>
      <Button type="submit">Submit</Button>
    </form>
  );
}
