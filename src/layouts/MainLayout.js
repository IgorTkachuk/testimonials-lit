import { html } from 'lit-html';
import { ref } from 'lit-html/directives/ref.js';

import Header from '../components/Header'

import { appStore, connect } from '../store';

export const MainLayout = (children) => {
  const ReactiveHeader = connect(Header, (s) => ({user: s.user}))

  return html`
  ${
    html`<div ${ref(ReactiveHeader())}></div>`
  }
  <div
    class="flex items-center justify-center h-screen font-(family-name:--font-inter)"
  >
    ${typeof children === 'function'
      ? html`<div ${ref(children)}></div>`
      : children}
  </div>
`;
}