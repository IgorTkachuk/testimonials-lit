import { render } from "lit-html";
import Button from "../components/Button";

export default {
  title: "Components/MyButton",
  tags: ["autodocs"],
  render: ({ type, label }) => {
    const container = document.createElement("div");
    render(Button({ type, label }), container);
    // const init = Button({ type, label });
    // init.r(container);
    // init.update(error);
    return container;
  },
  argTypes: {
    label: { control: "text" },
    type: {
      control: { type: "select" },
      options: ["submit", "else"],
    },
  },
};

export const Default = {
  args: {
    label: "Log in",
    type: "",
  },
};
