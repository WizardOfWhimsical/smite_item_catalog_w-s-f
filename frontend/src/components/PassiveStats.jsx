import { useState } from "react";
import Input from "./Input";
import Button from "./Button";
import EffectActivation from "./EffectActivation";

export default function PassiveStats({ handleEffect = () => {} }) {
  const [passive, setPassive] = useState({
    type: "trigger",
    activation: "",
    description: "",
  });

  const [alternate, setAlternate] = useState(true);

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
    console.log("Passing out passive to store in effect");
    handleEffect(passive);
  }

  return (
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
  );
}
