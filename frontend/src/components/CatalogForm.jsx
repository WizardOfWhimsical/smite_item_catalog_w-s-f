import Button from "./Button";

import BaseData from "./BaseData";
import Stats from "./Stats";
import PassiveStats from "./PassiveStats";

import { useState } from "react";

const NO_OP = () => {};
export default function UserForm({ onCreateItem = NO_OP }) {
  const [base, setBase] = useState({});

  const [stats, setStats] = useState([]);

  const [effect, setEffect] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const submittedData = {
      base,
      stats,
      effect,
    };

    console.log("Form Submitted sending to App.jsx\n", submittedData);
    onCreateItem(submittedData);
  };

  function handleBase(baseData) {
    console.log("passing out of base data componenet");
    console.log(baseData);
    setBase(baseData);
  }

  function handleStats(statsValue) {
    console.log("passing out and adding passive to list");
    console.log(statsValue);
    setStats((p) => [...p, statsValue]);
  }

  function handleEffect(passive) {
    console.log("out of passive componenet");
    console.log(passive);
    setEffect((p) => [...p, passive]);
  }

  return (
    <form className="flex justify-between gap-2" onSubmit={handleSubmit}>
      <section className="flex flex-col gap-3">
        <BaseData handleBase={handleBase} />
        <Stats handleStats={handleStats} />
        <PassiveStats handleEffect={handleEffect} />
        <Button type="submit">Submit</Button>
      </section>
    </form>
  );
}
