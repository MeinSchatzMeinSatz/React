import "./App.css";
import { useState } from "react";
import Profile from "./assets/pages/Profile";

/*
  1. 렌더링에 사용되는지 여부와 상관 없이 어떤 컴포넌트의 state가 변경되면 해당 컴포넌트가 리렌더링된다는 점
  2. 자식 컴포넌트의 경우 부모로부터 전달받은 props가 변경될 때도 리렌더링 된다
  3. 부모 컴포넌트가 리렌더링되면 자식 컴포넌트도 리렌더링 된다

  정리하면, 컴포넌트는 state가 변경될 때, props가 변경될 때, 부모가 리렌더링 될 때 리렌더링 된다
*/

function App() {
  const users = ["Alice", "Bob", "Charlie"];
  const [user, setUser] = useState(users[0]);
  const [status, setStatus] = useState(true);

  console.log("App rendered");

  return (
    <>
      <h2>User Profile</h2>
      <button onClick={() => setStatus(status)}>Toggle Status</button>
      <button
        onClick={() => setUser(users[(users.indexOf(user) + 1) % users.length])}
      >
        Switch User
      </button>
      <p>{status ? "Active" : "Inactive"}</p>

      <Profile name={user} />
    </>
  );
}

export default App;
