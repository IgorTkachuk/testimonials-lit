import PasswordInput from '../components/PasswordInput';

export default {
  title: 'Components/PasswordInput',
  tags: ['autodocs'],
  render: (args) => {
    const container = document.createElement('div');
    const init = PasswordInput(args.placeholder);
    init(container);
    return container;
  },
  argTypes: {
    placeholder: { control: 'text' },
  },
};

export const Default = {
  args: {
    placeholder: 'Enter your password',
  },
};

export const WithCustomPlaceholder = {
  args: {
    placeholder: 'Пароль від адмінки 😉',
  },
};
