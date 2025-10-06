import PasswordInput from "../components/PasswordInput";

export default {
  title: "Components/PasswordInput",
  tags: ["autodocs"],
  render: ({ placeholder, error }) => {
    const container = document.createElement("div");
    const init = PasswordInput({ placeholder });
    init.r(container);
    init.update(error);
    return container;
  },
  argTypes: {
    placeholder: { control: "text" },
    error: { control: "text" },
  },
};

export const Default = {
  args: {
    placeholder: "Enter your password",
    error: ""
  },
};

export const WithCustomPlaceholder = {
  args: {
    placeholder: "Пароль від адмінки 😉",
  },
};
