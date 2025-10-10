import { html } from "lit-html";
import { signOut } from "../../supabase/authService";
import { appStore } from "../../store";

export default function () {
  const signOutHandler = async (e) => {
    try {
      await signOut();
      appStore.setState({ user: "", error: "" });
    } catch (error) {
      console.log(error);
    }
  };

  return html`
    <h1>Message feed</h1>
    <button type="button" @click=${signOutHandler}>Sign Out</button>
  `;
}
