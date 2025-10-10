import { html } from "lit-html";

export default function ({ type, label }) {
  return html`
    <button
      type=${type}
      class="block bg-black text-white w-full rounded-[10px] py-[18px] hover:bg-gray-700"
    >
      ${label}
    </button>
  `;
}
