import { render } from "lit-html";
import { appStore } from "./appStore";

/**
 * Робить компонент реактивним — він автоматично
 * перерендерюється при зміні стану store.
 * @param {Function} component - функція-компонент (наприклад Login)
 * @param {Function} selector - (state) => частина стану, що цікавить
 */
export function connect(component, selector = (s) => s) {
  return (props = {}) => {
    let container;
    let unsubscribe;

    function renderComponent() {
      const stateSlice = selector(appStore.getState());
      render(component({ ...props, state: stateSlice }), container);
    }

    return (el) => {
      console.log("--->", el);
      
      if (!el) return;

      container = el;
      renderComponent();

      unsubscribe = appStore.subscribe(() => renderComponent());

      // при "демонтуванні" видаляємо підписку
      return () => unsubscribe?.();
    };
  };
}
