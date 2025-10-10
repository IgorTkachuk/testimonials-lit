import { html } from "lit-html";
import { ref } from "lit-html/directives/ref.js";
import PasswordInput from "../PasswordInput";
import Button from "../Button";
import Separator from "../Separator";
import Link from "../Link";
import { InputField } from "../InputField/InputField";
import star from "./assets/star.svg?no-inline";
import { appStore } from "../../store";

export default ({ onSubmit, reset, state }) => {
  const error = state?.error ?? "";

  const {
    r,
    update,
    reset: passwordReset,
  } = PasswordInput({
    placeholder: "your password",
    label: "Password",
    name: "password",
  });
  const {
    r: inputRender,
    update: inputUpdate,
    reset: emailReset,
  } = InputField({
    placeholder: "hellowordl@gmail.com",
    label: "Email address",
    name: "email",
  });

  function componentReset() {
    emailReset();
    passwordReset();
  }

  function validateForm(e) {
    e.preventDefault();

    let isErr = false;
    const reqErrMsg = "This field is required";

    update("");
    inputUpdate("");

    const formData = new FormData(e.target);

    const email = formData.get("email");
    const password = formData.get("password");

    console.log("email:", email);
    console.log("password:", password);

    if (!password) update(reqErrMsg), (isErr = true);
    if (!email) inputUpdate(reqErrMsg), (isErr = true);

    if (isErr) return;

    onSubmit({ email, password });
  }

  if (reset) componentReset();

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
      <div class="mb-[10px] text-red-600 text-sm">${error}</div>
      <form class="mb-[48px]" @submit=${validateForm}>
        ${html`<div ${ref(inputRender)}></div>`}
        ${typeof PasswordInput === "function"
          ? html`<div class="mb-[15px]" ${ref(r)}></div>`
          : PasswordInput}
        <a href="#" class="primary block text-right mb-[38px]"
          >Forgot password?</a
        >
        ${Button({ type: "submit", label: "Log in" })}
      </form>
      ${Separator({ label: "Or Login with" })}
      <span class="block text-sm text-center"
        >Don\`t have an account?
        ${Link({ label: "Sign up", path: "/signup" })}</span
      >
    </div>
  `;
};
