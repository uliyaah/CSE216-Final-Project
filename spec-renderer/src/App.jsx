import { useState } from "react";
import {
  Alert, Box, Chip, Container, Paper, Stack,
  ToggleButton, ToggleButtonGroup, Typography,
} from "@mui/material";
import ChatView from "./ChatView";
import SpecRenderer from "./SpecRenderer";
import { mapSpec, noMapSpec } from "./sampleSpec";
import { collectLocations } from "./collectLocations";
import { createDinnerPlanSpec } from "./dinnerPlanSpec";

export default function App() {
  const [which, setWhich] = useState("map");
  const [apiResponse, setApiResponse] = useState(null);
  const specs = { map: mapSpec, none: noMapSpec };
  const locations = collectLocations(apiResponse);
  const spec = apiResponse ? createDinnerPlanSpec(locations) : specs[which];

  function handleResponse(response) {
    setApiResponse(response?.visualization === "map" ? response : null);
  }

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f6f7f5" }}>
      <Box component="header" sx={{ bgcolor: "#fff", borderBottom: "1px solid", borderColor: "divider" }}>
        <Container maxWidth="xl" sx={{ py: 1.5, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 2 }}>
          <Box>
            <Typography variant="h5" fontWeight={700}>Jelly</Typography>
            <Typography variant="body2" color="text.secondary">Your dinner planning workspace</Typography>
          </Box>
          <Chip label="Frontend preview" size="small" variant="outlined" />
        </Container>
      </Box>

      <Container maxWidth="xl" sx={{ py: 2 }}>
        <Alert severity="info" sx={{ mb: 2 }}>
          Send a location request in chat to query the Flask API. Sample data is shown until a map response is received.
        </Alert>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "minmax(280px, 360px) minmax(0, 1fr)" }, gap: 2, alignItems: "start" }}>
          <Paper component="section" aria-labelledby="chat-heading" variant="outlined" sx={{ p: 2 }}>
            <Stack spacing={1.5}>
              <Box>
                <Typography id="chat-heading" variant="h6" fontWeight={700}>Chat</Typography>
                <Typography variant="body2" color="text.secondary">Ask for places to find them with the LLM backend.</Typography>
              </Box>
              <ChatView onResponse={handleResponse} />
            </Stack>
          </Paper>

          <Stack spacing={1.5}>
            <Paper variant="outlined" sx={{ p: 2, display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 1.5 }}>
              {!apiResponse && (
                <ToggleButtonGroup exclusive size="small" value={which} onChange={(_, value) => value && setWhich(value)} aria-label="Sample specification">
                  <ToggleButton value="map">With locations</ToggleButton>
                  <ToggleButton value="none">Without locations</ToggleButton>
                </ToggleButtonGroup>
              )}
            </Paper>
            {apiResponse && locations.length === 0 && (
              <Alert severity="info">
                The API returned no restaurant locations for this request.
              </Alert>
            )}
            <SpecRenderer key={apiResponse ? "api-results" : which} spec={spec} />
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}
