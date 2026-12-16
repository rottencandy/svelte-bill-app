import { mount } from "svelte"
import App from "./App.svelte"
import { installGlobalErrorHandlers } from "./notifications"

installGlobalErrorHandlers()

mount(App, { target: document.getElementById("app") as HTMLDivElement })
