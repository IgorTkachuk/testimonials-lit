import { html } from 'lit-html';
import { signOut } from '../../supabase/authService';
import { appStore } from '../../store';

import Button from '../Button'

export default function Header({children, state}){
    const signOutHandler = async (e) => {
      try {
        await signOut();
        appStore.setState({ user: "", error: "" });
      } catch (error) {
        console.log(error);
      }
    };
  
  
  return html`
    <header class="w-full h-[47px] px-3 py-3 flex justify-end items-center gap-3 border-b">
    ${children}
    <div class="h-full flex items-center">${state.user}</div>
    ${Button({label: 'Sign Out', handler: signOutHandler, size: "small"})}
    </header>
  `;
}

//<button type="button" @click=${signOutHandler}>Sign Out</button>