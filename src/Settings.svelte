<script lang="ts">
    import { getInvoiceNo, setInvoiceNo } from "./database"

    let { onsave }: { onsave?: (invoiceNo: number) => void } = $props()

    let savedInvoiceNo = $state(getInvoiceNo())
    let invoiceNo = $state(getInvoiceNo())

    const isValid = $derived(Number.isInteger(invoiceNo) && invoiceNo > 0)

    const handleSubmit = (e: SubmitEvent) => {
        e.preventDefault()
        if (!isValid) return
        setInvoiceNo(invoiceNo)
        savedInvoiceNo = invoiceNo
        onsave?.(invoiceNo)
    }
</script>

<form class="border p-4 rounded max-w-md" onsubmit={handleSubmit}>
    <h2 class="font-bold mb-2">Settings</h2>

    <div class="mb-2">
        <label class="block mb-1"
            >Next Invoice No. (save file name)
            <input
                type="number"
                min="1"
                step="1"
                bind:value={invoiceNo}
                class="w-full p-2 border rounded"
                required
            />
        </label>
        <p class="text-sm text-gray-500">Currently saved: {savedInvoiceNo}</p>
    </div>

    <button
        type="submit"
        disabled={!isValid || invoiceNo === savedInvoiceNo}
        class="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
    >
        Save
    </button>
</form>

<style>
    input {
        border: 1px solid #ccc;
    }

    input:focus {
        outline: 2px solid #3b82f6;
        outline-offset: -1px;
    }
</style>
