import { mount } from 'svelte'
import '@fontsource-variable/dm-sans'
import '@fontsource-variable/eb-garamond'
import './style.css'
import App from './App.svelte'

mount(App, { target: document.getElementById('app')! })
