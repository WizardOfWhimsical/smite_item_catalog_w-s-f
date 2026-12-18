import { useState } from "react";

const NO_OP = () => {};
export default function Input({
  selfClear = false,
  onUpdate = NO_OP,
  ...props
}) {
  const [item, setItem] = useState("");
  return (
    <input
      type="text"
      value={item}
      {...props}
      onChange={(e) => {
        setItem(e.target.value);
      }}
      onBlur={(e) => {
        onUpdate(e.target.value);
        selfClear && setItem("");
      }}
    />
  );
}
