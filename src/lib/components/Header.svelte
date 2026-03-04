<script lang="ts">
    import { Menu, X } from "lucide-svelte";
    import kmeLogo from "$lib/assets/KME-logo.png";

    let isScrolled = $state(false);
    let isMobileMenuOpen = $state(false);

    function handleScroll() {
        isScrolled = window.scrollY > 50;
    }
</script>

<svelte:window onscroll={handleScroll} />

<header
    class="fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b border-transparent {isScrolled
        ? 'bg-carbon/95 backdrop-blur-md border-darkgray py-3 shadow-lg'
        : 'bg-transparent py-5'}"
>
    <div
        class="container mx-auto px-6 max-w-7xl flex items-center justify-between"
    >
        <!-- Logo area -->
        <a href="/" class="flex items-center gap-3">
            <img
                src={kmeLogo}
                alt="KME Logo"
                class="w-12 h-12 object-contain"
            />
            <div>
                <h1
                    class="font-oswald text-xl md:text-2xl font-bold tracking-widest text-white uppercase leading-none"
                >
                    Krav Maga
                </h1>
                <p
                    class="font-inter text-neon font-semibold text-[10px] md:text-xs tracking-[0.2em] uppercase leading-none mt-1"
                >
                    Evolution
                </p>
            </div>
        </a>

        <!-- Desktop Navigation -->
        <nav class="hidden md:flex items-center gap-8">
            {#each ["Programas", "Filosofía", "Horarios", "Eventos"] as item}
                <a
                    href="#{item.toLowerCase()}"
                    class="font-inter text-sm font-medium text-gray-300 hover:text-white transition-colors uppercase tracking-widest relative group"
                >
                    {item}
                    <span
                        class="absolute -bottom-2 left-0 w-0 h-0.5 bg-neon transition-all duration-300 group-hover:w-full"
                    ></span>
                </a>
            {/each}

            <a
                href="https://wa.me/50760701751"
                target="_blank"
                rel="noopener noreferrer"
                class="ml-4 px-6 py-2.5 bg-neon hover:bg-lime-600 text-white font-oswald tracking-widest uppercase text-sm font-bold transition-all military-border flex items-center gap-2 group"
            >
                <span>Únete a la Legión</span>
            </a>
        </nav>

        <!-- Mobile Menu Toggle -->
        <button
            class="md:hidden text-white hover:text-neon transition-colors"
            onclick={() => (isMobileMenuOpen = !isMobileMenuOpen)}
            aria-label="Toggle menu"
        >
            {#if isMobileMenuOpen}
                <X size={28} />
            {:else}
                <Menu size={28} />
            {/if}
        </button>
    </div>

    <!-- Mobile Navigation Dropdown -->
    {#if isMobileMenuOpen}
        <div
            class="md:hidden absolute top-full left-0 w-full bg-carbon/98 backdrop-blur-xl border-b border-darkgray shadow-2xl py-6 px-6 flex flex-col gap-6 font-oswald text-lg"
        >
            {#each ["Programas", "Filosofía", "Horarios", "Eventos"] as item}
                <a
                    href="#{item.toLowerCase()}"
                    onclick={() => (isMobileMenuOpen = false)}
                    class="text-gray-300 hover:text-white transition-colors tracking-widest uppercase border-b border-darkgray/50 pb-3"
                >
                    {item}
                </a>
            {/each}
            <a
                href="https://wa.me/50760701751"
                target="_blank"
                rel="noopener noreferrer"
                class="mt-2 w-full py-4 bg-neon text-center text-white font-oswald tracking-widest uppercase text-sm font-bold military-border"
            >
                Únete a la Legión
            </a>
        </div>
    {/if}
</header>
