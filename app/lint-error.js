import { useState } from "react";

export default function Counter({ enabled }) {
  if (enabled) {
    const [count] = useState(0);
    return <p>{count}</p>;
  }
  return null;
}
