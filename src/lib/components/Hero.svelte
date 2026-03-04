<script lang="ts">
    import { fadein } from "$lib/actions/fadein";
    import { ChevronDown, ShieldAlert } from "lucide-svelte";
    import { onMount } from "svelte";

    import slide1 from "$lib/assets/slider/500067534_10171662724520545_830278039052400698_n.jpg";
    import slide2 from "$lib/assets/slider/503614072_10171660750315545_3840026326101632034_n.jpg";
    import slide3 from "$lib/assets/slider/503944340_10171660750175545_8781702667014243774_n.jpg";
    import slide4 from "$lib/assets/slider/518974125_10172091054585545_739389285182807981_n.jpg";
    import slide5 from "$lib/assets/slider/545769452_10172509782085545_2348686266919406382_n.jpg";

    const slides = [slide1, slide2, slide3, slide4, slide5];
    let currentSlide = $state(0);

    onMount(() => {
        const interval = setInterval(() => {
            currentSlide = (currentSlide + 1) % slides.length;
        }, 4000); // Change slide every 4 seconds
        return () => clearInterval(interval);
    });
</script>

<section
    class="relative min-h-[100svh] flex items-center justify-center overflow-hidden pt-20"
>
    <!-- Background Image Slider & Overlay -->
    <div class="absolute inset-0 z-0 bg-darkgray">
        {#each slides as slide, index}
            <div
                class="absolute inset-0 transition-opacity duration-1000 ease-in-out {index ===
                currentSlide
                    ? 'opacity-100'
                    : 'opacity-0'}"
            >
                <img
                    src={slide}
                    alt="KME Training Slider {index + 1}"
                    class="w-full h-full object-cover brightness-100"
                />
            </div>
        {/each}

        <!-- Gradient overlay to ensure text readability -->
        <div
            class="absolute inset-0 bg-gradient-to-tr from-carbon via-carbon/80 to-transparent z-10"
        ></div>
        <!-- Grain overlay for tactical feel -->
        <div
            class="absolute inset-0 opacity-[0.05] pointer-events-none mix-blend-overlay z-10"
            style="background-image: url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E');"
        ></div>
    </div>

    <div class="container relative z-20 mx-auto px-6 max-w-7xl">
        <div class="max-w-3xl">
            <!-- Badge -->
            <div
                use:fadein
                class="inline-flex items-center gap-2 px-3 py-1.5 bg-darkgray/80 border border-olive/30 rounded-full mb-6 backdrop-blur-sm"
            >
                <ShieldAlert size={14} class="text-neon" />
                <span
                    class="font-inter text-[10px] md:text-xs font-bold tracking-[0.25em] text-gray-300 uppercase"
                >
                    Sistema de Defensa Militar Israelí
                </span>
            </div>

            <!-- Main Headline -->
            <h1
                use:fadein={{ delay: 100 }}
                class="font-oswald text-5xl md:text-7xl lg:text-8xl font-black uppercase leading-[0.9] text-white tracking-tight mb-6"
            >
                Luchamos <span
                    class="text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-gray-500"
                    >Juntos,</span
                ><br />
                Avanzamos <span class="text-neon">Juntos.</span>
            </h1>

            <!-- Subheadline -->
            <p
                use:fadein={{ delay: 200 }}
                class="font-inter text-lg md:text-xl text-gray-400 mb-10 max-w-2xl leading-relaxed border-l-2 border-olive pl-4"
            >
                No es deportivo, es supervivencia. Entrenamiento bajo estrés
                controlado. Prepárate para lo imprevisto y forja tu mente en
                Panamá.
            </p>

            <!-- CTA Action Area -->
            <div
                use:fadein={{ delay: 300 }}
                class="flex flex-col sm:flex-row gap-4"
            >
                <a
                    href="https://wa.me/50760701751"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="px-8 py-4 bg-neon hover:bg-lime-600 text-white font-oswald text-lg font-bold uppercase tracking-widest text-center transition-all military-border hover:scale-105"
                >
                    Agenda tu clase de prueba
                </a>
                <a
                    href="#programas"
                    class="px-8 py-4 bg-darkgray hover:bg-tactical text-white border border-olive/50 font-oswald text-lg font-bold uppercase tracking-widest text-center transition-all"
                >
                    Descubre KME
                </a>
            </div>
        </div>
    </div>

    <!-- Scroll Down Indicator -->
    <a
        href="#filosofia"
        class="absolute bottom-10 left-1/2 -translate-x-1/2 text-gray-500 hover:text-white transition-colors animate-bounce z-20"
        aria-label="Scroll down"
    >
        <ChevronDown size={32} />
    </a>
</section>
