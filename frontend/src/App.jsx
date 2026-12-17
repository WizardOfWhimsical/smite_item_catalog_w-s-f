import { useState, useEffect } from "react";
import { get_items, post_item } from "#fetch_helpers";
import CatalogForm from "./components/CatalogForm";
import "./App.css";

const new_item = {
  id: "uuidNotSame",
  cost: "items_cost_is_int",
  name: "Rage",
  stats: {
    strength: 30,
    critical_hit: "20%",
  },
  effect: {
    type: "stack",
    description:
      "5/god kill 1/assist or jungle boss. 1 stack = 2%% crit | 3 strength. At 10 stacks Rage evolves 15%% to crit and 35 to strength",
  },
};

function App() {
  const [test, setTest] = useState([]);
  //   const [newItem, setNewItem] = useState(new_item);

  useEffect(() => {
    async function get_fetch() {
      const data = await get_items();
      setTest(data);
    }

    get_fetch();
  }, []);

  async function check() {
    console.log("sending...");
    const added_item = await post_item(new_item);

    console.log(added_item);
    console.log("Finished");

    console.log("--------------------");
    console.log("Incomming Catalog...");
    console.log(test);
  }

  function updateName(nameChanges) {
    console.log("changes from form hitting");
    console.log(nameChanges);
  }

  function updateStats(statChanges) {
    console.log("stats from form hitting");
    console.log(statChanges);
  }

  function updatePassive(passiveChanges) {
    console.log("passives from form hitting");
    console.log(passiveChanges);
  }
  return (
    <div style={{ margin: "50px auto" }}>
      <CatalogForm
        onUpdateName={updateName}
        onUpdateStats={updateStats}
        onUpdatePassive={updatePassive}
      />

      <h1>Checking Console</h1>
      <button type="button" onClick={check}>
        check
      </button>
    </div>
  );
}

export default App;
