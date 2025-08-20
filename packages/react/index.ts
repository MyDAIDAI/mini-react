function useState(state) {
  console.log(state);

  function setHook() {}
  return [state, setHook];
}

export { useState };
