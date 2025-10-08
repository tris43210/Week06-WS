import { itemStorage } from "./ItemStorage";

export function BasicMapList() {
  return (
    <ul>
      {itemStorage.map(function (item) {
        return <li key={item}>{item}</li>;
      })}
    </ul>
  );
}
