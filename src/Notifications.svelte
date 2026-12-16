<script lang="ts">
    import { notifications, dismissNotification } from "./notifications"

    let element: HTMLDivElement

    // re-showing moves the popover to the top of the top layer, above any open modal dialog
    $effect(() => {
        if (element.matches(":popover-open")) element.hidePopover()
        if ($notifications.length > 0) element.showPopover()
    })
</script>

<div
    bind:this={element}
    popover="manual"
    class="inset-auto bottom-4 right-4 m-0 p-0 border-0 bg-transparent overflow-visible flex-col gap-2 w-96 [&:popover-open]:flex"
>
    {#each $notifications as n (n.id)}
        <div
            role="alert"
            class="flex items-start gap-2 bg-red-100 border border-red-400 text-red-800 p-3 rounded shadow"
        >
            <div class="flex-1 wrap-break-word">
                <div class="font-bold">Error</div>
                {n.message}
            </div>
            <button
                class="px-2 hover:text-red-950"
                aria-label="Dismiss"
                onclick={() => dismissNotification(n.id)}>✕</button
            >
        </div>
    {/each}
</div>
