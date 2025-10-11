import "./style.css";
import Login from "./components/Login";
import Signup from "./components/Signup";
import MsgFeed from "./components/MsgFeed";
import { AuthLayout } from "./layouts";
import { signIn, signUp } from "./supabase/authService";
import { supabase } from "./supabase/client";
import { addRoute, navigate, renderRoute } from "./router";
import { appStore } from "./store";

import { connect } from "./store";
import { MainLayout } from './layouts/MainLayout';

const ReactiveLogin = connect(Login, (s) => ({ error: s.error }));

let emailError;
let passwordError;
let confirmPasswordError;

function authStateCahnge(state) {
  if (state.user && state.user !== "") {
    navigate("/feed");
    return;
  }

  // addRoute("/", AuthLayout(Login({ onSubmit: handleSubmit })));
  navigate("/");
}

const handleSubmit = async ({ email, password }) => {
  try {
    const user = await signIn({ email, password });
    console.log("Login success:", user.user.email);
    appStore.setState({ user: user.user.email });
    navigate("/feed");
  } catch (error) {
    console.error("Login error:", error.message);
    appStore.setState({ error: error.message });
    navigate("/");
  }
};

const handleCreateUserSubmit = async (
  e,
  emailUpdate,
  createPasswordUpdate,
  confirmPasswordUpdate
) => {
  e.preventDefault();

  const formData = new FormData(e.target);

  const email = formData.get("email");
  const password = formData.get("password");
  const confirmPassword = formData.get("confirmPassword");

  console.log("email:", email);
  console.log("password:", password);
  console.log("confirm password:", confirmPassword);

  if (!email) {
    emailError = "This field is required";
  } else {
    emailError = "";
  }
  emailUpdate(emailError);

  if (!password) {
    passwordError = "This field is required";
  } else {
    passwordError = "";
  }
  createPasswordUpdate(passwordError);

  if (!confirmPassword) {
    confirmPasswordError = "This field is required";
  } else {
    confirmPasswordError = "";
  }
  confirmPasswordUpdate(confirmPasswordError);

  try {
    const user = await signUp({ email, password });
    console.log("Sign up:", user);
  } catch (error) {
    console.error("Sign up error:", error.message);
    addRoute(
      "/signup",
      AuthLayout(
        Signup({ onSubmit: handleCreateUserSubmit, error: error.message })
      )
    );
    navigate("/signup");
  }
};

addRoute("/", AuthLayout(ReactiveLogin({ onSubmit: handleSubmit })));
addRoute("/signup", AuthLayout(Signup({ onSubmit: handleCreateUserSubmit })));
addRoute("/feed", MainLayout(MsgFeed()));

appStore.subscribe(authStateCahnge);

console.log(appStore.getState());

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
