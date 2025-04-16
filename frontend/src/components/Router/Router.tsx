import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Feed } from "@/views";

export function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" Component={Feed} />
      </Routes>
    </BrowserRouter>
  );
}
