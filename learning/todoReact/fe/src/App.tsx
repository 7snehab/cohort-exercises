import { Route, Routes } from "react-router";
import "./index.css";
import { Signup } from "./pages/Signup";
import { Signin } from "./pages/Signin";
import { Todo } from "./pages/Todo";
import ProtectedRoute from "./components/ProtectedRoute";
import Todos from "./pages/Todos";

export function App() {
  return (
    <Routes>
      <Route path="/signup" element={<Signup />} />
      <Route path="/signin" element={<Signin />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/todos" element={<Todos />} />
      </Route>
    </Routes>
  );
}

export default App;
