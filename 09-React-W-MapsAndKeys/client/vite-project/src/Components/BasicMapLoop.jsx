import { itemStorage } from "./ItemStorage";

export function BasicMapLoop() {
  return (
    <div>
      {itemStorage.map(function (item) {
        return (
          <div>
            <p>Hello I am {item}</p>
          </div>
        );
      })}
    </div>
  );
}
