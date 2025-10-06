import "./style.css";
import Login from "./components/Login";
import { AuthLayout } from "./layouts";

import { render } from "lit-html";

import { signIn } from "./supabase/authService";
import { supabase } from "./supabase/client";

let passwordError;
let emailError;

const handleSubmit = async (e, update, emailUpdate) => {
  e.preventDefault();

  const formData = new FormData(e.target);

  const email = formData.get("email");
  const password = formData.get("password");

  console.log("email:", email);
  console.log("password:", password);

  // try {
  //   const user = await signIn({ email, password });
  //   console.log("Login success:", user);
  // } catch (error) {
  //   console.error("Login error:", error.message);
  // }
  if (!password) {
    passwordError = "This field is required";
  } else {
    passwordError = "";
  }
  update(passwordError);

  if (!email) {
    emailError = "This field is required";
  } else {
    emailError = "";
  }
  emailUpdate(emailError);
};

try {
  const { data, error } = await supabase.auth.getSession();
  console.log(data);
} catch (error) {
  console.log(error);
}

try {
  const { data, error } = await supabase.from("messages").select();
  console.log(data);
} catch (error) {
  console.log(error);
}

render(AuthLayout(Login({ onSubmit: handleSubmit })), document.body);

// import './style.css'
// import javascriptLogo from './javascript.svg'
// import viteLogo from '/vite.svg'
// import { setupCounter } from './counter.js'

// document.querySelector('#app').innerHTML = `
//   <div>
//     <a href="https://vite.dev" target="_blank">
//       <img src="${viteLogo}" class="logo" alt="Vite logo" />
//     </a>
//     <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" target="_blank">
//       <img src="${javascriptLogo}" class="logo vanilla" alt="JavaScript logo" />
//     </a>
//     <h1>Hello Vite!</h1>
//     <div class="card">
//       <button id="counter" type="button"></button>
//     </div>
//     <p class="read-the-docs">
//       Click on the Vite logo to learn more
//     </p>
//   </div>
// `

// setupCounter(document.querySelector('#counter'))
