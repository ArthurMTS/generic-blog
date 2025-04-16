import { BrowserRouter, Routes, Route } from "react-router-dom";
import { PostList } from "@/views";

export function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" Component={PostList} />
      </Routes>
    </BrowserRouter>
  );
}
