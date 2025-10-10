import { html, render } from "lit-html";

export function InputField({ placeholder, name, label }) {
  let inputValue;
  let container;
  let err;

  const uniqueId = crypto.randomUUID();

  function handleInput(e) {
    inputValue = e.target.value;
    console.log(inputValue);
  }

  function update(error) {
    err = error;
    render(template(), container);
  }

  function reset() {
    inputValue = "";
    update();
  }

  const template = () => html`
    <div class="relative">
      <label for=${uniqueId} class="text-[14px] mb-[15px] block relative">
        ${label}
        <span class="text-red-600 absolute right-0">${err}</span>
        <input
          type="text"
          placeholder=${placeholder}
          id=${uniqueId}
          name=${name}
          class="mt-[15px] block text-base px-[16px] py-[18px] border border-[#D8DADC] w-full rounded-[10px] placeholder:opacity-50
            "
          @input=${handleInput}
          value=${inputValue}
        />
      </label>
    </div>
  `;

  return {
    r: (el) => {
      if (!el) return;

      container = el;
      update();
    },
    update,
    reset,
  };
}
