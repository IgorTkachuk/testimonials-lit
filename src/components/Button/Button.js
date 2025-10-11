import { html } from "lit-html";

export default function ({ type, label, size, handler }) {
  let width = "w-full";
  let bradius = "rounded-[10px]"
  let py = "py-[18px]"

  if (size === "small") {
    width = "w-auto"
    bradius = "rounded-[5px]"
    py = "py-[5px]"
  }

  return html`
    <button
      type=${type}
      class="block bg-black text-white ${width} ${bradius} ${py} px-[10px] hover:bg-gray-700"
      @click=${handler}
    >
      ${label}
    </button>
  `;
}
