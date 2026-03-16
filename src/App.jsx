import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import OnboardingFlow from "./pages/OnboardingFlow";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Onboarding / Landing */}
        <Route path="/" element={<OnboardingFlow />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
