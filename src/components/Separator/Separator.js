import { html } from "lit-html";

export default function ({ label }) {
  return html`
    <span
      class="w-full mb-[121px] text-sm 
        before:border-t before:block before:w-30 before:h-px before:border-[#D8DADC] 
        after:border-t after:block after:w-30 after:h-px after:border-[#D8DADC] 
        flex justify-around items-center"
    >
      ${label}
    </span>
  `;
}
