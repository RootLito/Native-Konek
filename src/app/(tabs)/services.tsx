import { Host, Switch } from "@expo/ui/jetpack-compose";
import { useState } from "react";

const services = () => {
  const [checked, setChecked] = useState(false);

  return (
    <Host matchContents>
      <Switch value={checked} onCheckedChange={setChecked} />
    </Host>
  );
};

export default services;
