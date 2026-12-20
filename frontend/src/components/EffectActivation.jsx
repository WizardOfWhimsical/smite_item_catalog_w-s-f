import { useState } from "react";

export default function EffectActivation({
  alternate = true,
  handleActivationChange,
}) {
  const [type, setType] = useState();

  return (
    <div className="flex gap-2">
      <label htmlFor={alternate ? "onUse" : "stacks"}>
        {alternate ? "on Use" : "Stacks"}
      </label>
      <input
        id={alternate ? "onUse" : "stacks"}
        type="radio"
        name="activation"
        value={alternate ? "onUse" : "stacks"}
        checked={type === "onUse" || type === "stacks"}
        onChange={(e) => {
          setType(e.target.value);
          handleActivationChange({ [e.target?.name]: e.target.value });
        }}
      />

      <label htmlFor="onHit">On Hit</label>
      <input
        id="onHit"
        type="radio"
        name="activation"
        value="onHit"
        checked={type === "onHit"}
        onChange={(e) => {
          setType(e.target.value);
          handleActivationChange({ [e.target?.name]: e.target.value });
        }}
      />

      <label htmlFor="onHit">On Ability Hit</label>
      <input
        id="onAbilityHit"
        type="radio"
        name="activation"
        value="onAbilityHit"
        checked={type === "onAbilityHit"}
        onChange={(e) => {
          setType(e.target.value);
          handleActivationChange({ [e.target?.name]: e.target.value });
        }}
      />
    </div>
  );
}
