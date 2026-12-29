import { useState } from "react";

export default function EffectActivation({
  alternate = false,
  handleActivationChange,
  passiveActivationValue,
}) {
  const [type, setType] = useState(passiveActivationValue);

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

      <label htmlFor={alternate ? "onHit" : "heal"}>
        {alternate ? "On Hit" : "Healing"}
      </label>
      <input
        id={alternate ? "onHit" : "heal"}
        type="radio"
        name="activation"
        value={alternate ? "onHit" : "heal"}
        checked={type === "onHit" || type === "heal"}
        onChange={(e) => {
          setType(e.target.value);
          handleActivationChange({ [e.target?.name]: e.target.value });
        }}
      />

      <label htmlFor={alternate ? "onAbilityHit" : "antiHeal"}>
        {alternate ? "On Ability Hit" : "Anti-Heal"}
      </label>
      <input
        id={alternate ? "onAbilityHit" : "antiHeal"}
        type="radio"
        name="activation"
        value={alternate ? "onAbilityHit" : "antiHeal"}
        checked={type === "onAbilityHit" || type === "antiHeal"}
        onChange={(e) => {
          setType(e.target.value);
          handleActivationChange({ [e.target?.name]: e.target.value });
        }}
      />
    </div>
  );
}
