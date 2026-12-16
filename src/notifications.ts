import { writable } from "svelte/store"

export type Notification = {
    id: number
    message: string
}

let nextId = 0

export const notifications = writable<Notification[]>([])

const errorMessage = (err: unknown) =>
    err instanceof Error ? err.message : String(err)

export const notifyError = (err: unknown) => {
    const message = errorMessage(err)
    console.error(err)
    notifications.update((list) =>
        // the same error can reach several handlers in mixed context
        list.some((n) => n.message === message)
            ? list
            : [...list, { id: nextId++, message }],
    )
}

export const dismissNotification = (id: number) => {
    notifications.update((list) => list.filter((n) => n.id !== id))
}

/** Report any uncaught error or rejected promise, from both the page and Node */
export const installGlobalErrorHandlers = () => {
    window.addEventListener("error", (e) => notifyError(e.error ?? e.message))
    window.addEventListener("unhandledrejection", (e) => notifyError(e.reason))
    process.on("uncaughtException", notifyError)
}
