import {
    Box,
    Column,
    HorizontalPager,
    Host,
    Text,
} from "@expo/ui/jetpack-compose";
import {
    background,
    fillMaxSize,
    fillMaxWidth,
    height,
} from "@expo/ui/jetpack-compose/modifiers";
import { useState } from "react";

const Account = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [settledPage, setSettledPage] = useState(1);

  return (
    <Host matchContents={{ vertical: true }} style={{ width: "100%" }}>
      <Column
        verticalArrangement={{ spacedBy: 12 }}
        modifiers={[fillMaxWidth()]}
      >
        <Text style={{ typography: "titleLarge" }}>
          currentPage: {currentPage} · settledPage: {settledPage}
        </Text>
        <HorizontalPager
          initialPage={1}
          onCurrentPageChange={setCurrentPage}
          onSettledPageChange={setSettledPage}
          modifiers={[fillMaxWidth(), height(240)]}
        >
          <Page label="Page 1" color="#6200EE" />
          <Page label="Page 2" color="#03DAC5" />
          <Page label="Page 3" color="#FF5722" />
        </HorizontalPager>
      </Column>
    </Host>
  );
};

function Page({ label, color }: { label: string; color: string }) {
  return (
    <Box
      modifiers={[fillMaxSize(), background(color)]}
      contentAlignment="center"
    >
      <Text color="#FFFFFF" style={{ typography: "headlineLarge" }}>
        {label}
      </Text>
    </Box>
  );
}

export default Account;
