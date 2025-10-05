import { html, render } from "lit-html";
import eyeOpen from "./assets/eye_open.svg?no-inline";
import eyeClose from "./assets/eye_close.svg?no-inline";

export default ({placeholder}) => {
  let inputValue;
  let isPasswordHidden = true;
  let container;
  let err;

  function handleInput(e) {
    inputValue = e.target.value;
    console.log(inputValue);
    
  }

  function update(error) {
    err = error;
    render(template(), container);
  }

  function togglePassword() {
    isPasswordHidden = !isPasswordHidden;
    update(err);
  }

  const template = () => html`
    <div class="relative">
      <label for="password" class="text-[14px] mb-[15px] block relative">
        Password <span class="text-red-600 absolute right-0">${err}</span>
        <input
          type=${isPasswordHidden ? "password" : "text"}
          placeholder=${placeholder}
          id="password"
          name="password"
          class="block text-base px-[16px] py-[18px] border border-[#D8DADC] w-full rounded-[10px] placeholder:opacity-50
          "
          @input=${handleInput}
          value=${inputValue}
        />
      </label>

      <button
        aria-label="Show or hide password"
        id="switchPasswordVisibility"
        type="button"
        class="absolute bottom-[20px] right-[18px] cursor-pointer"
        @click=${togglePassword}
      >
        <img src="${isPasswordHidden ? eyeClose : eyeOpen}" />
      </button>
    </div>
  `;

  // return (el) => {
  //   container = el;
  //   update();
  // };
  return {
    r: (el) => {
      container = el;
      update();
    },
    update
  }
};
