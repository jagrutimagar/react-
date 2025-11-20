import React, { useState } from "react";
import Login from "./Components/Login";
import Signup from "./Components/Signup";

const App = () => {
  const [showLogin, setShowLogin] = useState(true);

  return (
    <div className="grid w-full h-screen place-items-center bg-cyan-400">
      {showLogin ? <Login /> : <Signup />}

     
      <p className="mt-4 text-white text-lg">
        {showLogin ? "Don't have an account?" : "Already have an account?"}

        <span
          className="text-blue-900 font-semibold ml-2 cursor-pointer underline"
          onClick={() => setShowLogin(!showLogin)}
        >
          {showLogin ? "Signup" : "Login"}
        </span>
      </p>
    </div>
  );
};

export default App;
