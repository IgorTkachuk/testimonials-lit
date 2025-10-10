import { html } from "lit-html";
import { ref } from "lit-html/directives/ref.js";
import PasswordInput from "../PasswordInput";
import Button from "../Button";
import Separator from "../Separator";
import Link from "../Link";
import { InputField } from "../InputField/InputField";
import star from "./assets/star.svg?no-inline";
import { appStore } from "../../store";

export default ({ onSubmit }) => {
  const { r: createPasswordRenderFn, update: createPasswordUpdateFn } =
    PasswordInput({
      placeholder: "must be 8 characters",
      label: "Create a password",
      name: "password",
    });

  const { r: confirmPasswordRenderFn, update: confirmPasswordUpdateFn } =
    PasswordInput({
      placeholder: "repeat password",
      label: "Confirm password",
      name: "confirmPassword",
    });

  const { r: emailRenderFn, update: emailUpdateFn } = InputField({
    placeholder: "hellowordl@gmail.com",
    label: "Email",
    name: "email",
  });

  console.log(appStore.getState());

  return html`
    <div
      class="w-[393px] h-[852px] px-[20px] py-[48px] flex flex-col bg-white "
    >
      <img src=${star} alt="logo" class="w-[46px] mb-[54px] ml-auto" />
      <h1
        class="font-(family-name:--font-poppins) text-[30px] leading-[125%] mb-[20px] "
      >
        Sign up
      </h1>
      <div class="mb-[10px] text-red-600 text-sm">
        Password and confirmation isn't equal!
      </div>
      <form
        class="mb-[48px]"
        @submit=${(e) =>
          onSubmit(
            e,
            emailUpdateFn,
            createPasswordUpdateFn,
            confirmPasswordUpdateFn
          )}
      >
        ${html`<div ${ref(emailRenderFn)}></div>`}
        ${typeof PasswordInput === "function"
          ? html`<div class="mb-[15px]" ${ref(createPasswordRenderFn)}></div>`
          : PasswordInput}
        ${html`<div class="mb-[15px]" ${ref(confirmPasswordRenderFn)}></div>`}
        ${Button({ type: "submit", label: "Sign Up" })}
      </form>
      ${Separator({ label: "Or Register with" })}
      <span class="block text-sm text-center"
        >Already have an account? ${Link({ label: "Log in", path: "" })}</span
      >
    </div>
  `;
};
