function ChildComponent() {
  return <h2>子组件</h2>;
}

function App() {
  return (
    <h1 className="greeting">
      Hello
      <span>name</span>
      {/* <ChildComponent /> */}
    </h1>
  );
}

export default App;
