import { useState, useEffect } from "react";

const NO_OP = () => {};

export default function CatalogForm({ onChange = NO_OP }) {
  return (
    <form>
      <h1>Form</h1>
      <input onChange={() => onChange} />
    </form>
  );
}
