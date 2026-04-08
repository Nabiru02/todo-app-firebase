import { useEffect, useState } from "react";
import { auth } from "./firebase";
import { onAuthStateChanged } from "firebase/auth";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";

import "./App.css";

function App() {
  const [user, setUser] = useState(null);
  const [isRegister, setIsRegister] = useState(false);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      setUser(user);
    });

    return unsub;
  }, []);

  if (!user) {
    return (
      <div>
        {isRegister ? <Register /> : <Login />}

        <div style={{ textAlign: "center", marginTop: 10 }}>
          <button onClick={() => setIsRegister(!isRegister)}>
            {isRegister
              ? "Sudah punya akun? Login"
              : "Belum punya akun? Register"}
          </button>
        </div>
      </div>
    );
  }

  return <Home user={user} />;
}

export default App;