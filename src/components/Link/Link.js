import { html } from "lit-html";
import { navigate } from "../../router";

export default function ({ label, path }) {
  function clickHandler(e) {
    e.preventDefault();
    navigate(path);
  }

  return html` <a href=${path} @click=${clickHandler}><b>${label}</b></a> `;
}
