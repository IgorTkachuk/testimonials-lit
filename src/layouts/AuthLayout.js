import { html } from "lit-html";
import { ref } from "lit-html/directives/ref.js";

export const AuthLayout = (children) => html`
  <div
    class="flex items-center justify-center h-screen font-(family-name:--font-inter)"
  >
    ${typeof children === 'function'
      ? html`<div ${ref(children)}></div>`
      : children}
  </div>
`;
