import { DockedSearchBar, Host } from "@expo/ui/jetpack-compose";
import { useState } from "react";

const index = () => {
  const [query, setQuery] = useState("");

  return (
    <Host matchContents>
      <DockedSearchBar onQueryChange={setQuery} />
    </Host>
  );
};

export default index;
