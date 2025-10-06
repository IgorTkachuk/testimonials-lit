import { html } from "lit-html";
import { ref } from "lit-html/directives/ref.js";
import PasswordInput from "../PasswordInput";
import { InputField } from "../InputField/InputField";
import star from "./assets/star.svg?no-inline";

export default ({ onSubmit, error }) => {
  const { r, update } = PasswordInput({ placeholder: "your password" });
  const { r: inputRender, update: inputUpdate } = InputField({
    placeholder: "hellowordl@gmail.com",
    label: "Email address",
    name: "email",
  });

  return html`
    <div
      class="w-[393px] h-[852px] px-[20px] py-[48px] flex flex-col bg-white "
    >
      <img src=${star} alt="logo" class="w-[46px] mb-[54px] ml-auto" />
      <h1
        class="font-(family-name:--font-poppins) text-[30px] leading-[125%] mb-[38px] "
      >
        Log in
      </h1>
      <form
        class="mb-[48px]"
        @submit=${(e) => onSubmit(e, update, inputUpdate)}
      >
        ${html`<div ${ref(inputRender)}></div>`}
        ${typeof PasswordInput === "function"
          ? html`<div class="mb-[15px]" ${ref(r)}></div>`
          : PasswordInput}

        <a href="#" class="primary block text-right mb-[38px]"
          >Forgot password?</a
        >

        <button
          type="submit"
          class="block bg-black text-white w-full rounded-[10px] py-[18px] hover:bg-gray-700"
        >
          Log in
        </button>
      </form>
      <span
        class="w-full mb-[121px] text-sm 
        before:border-t before:block before:w-30 before:h-px before:border-[#D8DADC] 
        after:border-t after:block after:w-30 after:h-px after:border-[#D8DADC] 
        flex justify-around items-center"
        >Or Login with</span
      >
      <span class="block text-sm text-center"
        >Don\`t have an account? <a href="#"><b>Sign up</b></a></span
      >
    </div>
  `;
};
