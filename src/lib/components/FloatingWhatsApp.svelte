<script lang="ts">
    import { MessageCircle } from "lucide-svelte";
</script>

<a
    href="https://wa.me/50760701751"
    target="_blank"
    rel="noopener noreferrer"
    class="fixed bottom-6 right-6 z-50 animate-bounce cursor-pointer group"
    aria-label="Contact via WhatsApp"
>
    <div class="relative flex items-center justify-center">
        <!-- Pulse effect -->
        <div
            class="absolute inset-0 bg-[#25D366] rounded-full opacity-40 group-hover:animate-ping"
        ></div>

        <!-- Main button -->
        <div
            class="relative w-14 h-14 bg-[#25D366] rounded-full shadow-2xl flex items-center justify-center border-2 border-carbon group-hover:scale-110 transition-transform duration-300"
        >
            <MessageCircle size={32} class="text-white fill-current" />
        </div>

        <!-- Tooltip -->
        <div
            class="absolute right-full mr-4 bg-carbon text-white font-inter text-xs font-bold tracking-widest uppercase py-2 px-4 rounded shadow-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 border border-darkgray"
        >
            Agenda tu clase
            <!-- Triangle pointer -->
            <div
                class="absolute top-1/2 left-full -translate-y-1/2 -mt-[5px] border-5 border-transparent border-l-carbon"
            ></div>
        </div>
    </div>
</a>
