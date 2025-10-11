let state = {};
const listeners = new Set();

export function createStore(initialState) {
  state = structuredClone(initialState);

  function getState() {
    console.log(listeners)
    return state;
  }

  function setState(delta) {
    state = { ...state, ...delta };
    listeners.forEach((fn) => fn(state));
  }

  function subscribe(fn) {
    listeners.add(fn);
    fn(state);
    return () => {
      log("unsubscribe")
      listeners.delete(fn);
    }
  }

  return { getState, setState, subscribe };
}
