<script lang="ts">
    import { fadein } from "$lib/actions/fadein";
    import { Crosshair, Dumbbell, Shield } from "lucide-svelte";

    const pillars = [
        {
            title: "Krav Maga Evolution",
            subtitle: "Defensa Personal Real",
            description:
                "Sistema de supervivencia enfocado en situaciones de estrés, defensa ante armas blancas y desarme.",
            icon: Shield,
            delay: 100,
        },
        {
            title: "Equipo de Striking",
            subtitle: "Combate y Precisión",
            description:
                "Desarrolla rapidez de manos, juego de cintura, potencia de combate y reflejos tácticos.",
            icon: Crosshair,
            delay: 200,
        },
        {
            title: "KME Entrenamiento",
            subtitle: "Acondicionamiento Físico",
            description:
                "Mejora tu composición corporal, resistencia cardiovascular y fuerza funcional para el combate.",
            icon: Dumbbell,
            delay: 300,
        },
    ];
</script>

<section id="programas" class="py-24 bg-carbon relative">
    <!-- Subtle line pattern background -->
    <div
        class="absolute inset-0 opacity-10"
        style="background-image: repeating-linear-gradient(45deg, #4B5320 0, #4B5320 1px, transparent 0, transparent 50%); background-size: 20px 20px;"
    ></div>

    <div class="container mx-auto px-6 max-w-7xl relative z-10">
        <div class="text-center max-w-3xl mx-auto mb-16">
            <div
                use:fadein
                class="inline-flex items-center justify-center gap-4 mb-4"
            >
                <div class="h-[1px] w-8 bg-neon"></div>
                <span
                    class="font-inter text-olive text-sm font-bold tracking-[0.2em] uppercase"
                    >Los 3 Pilares</span
                >
                <div class="h-[1px] w-8 bg-neon"></div>
            </div>

            <h2
                use:fadein={{ delay: 100 }}
                class="font-oswald text-4xl md:text-5xl lg:text-6xl font-black text-white uppercase tracking-tight"
            >
                Entrenamiento <span
                    class="text-transparent bg-clip-text bg-gradient-to-r from-gray-500 to-gray-700"
                    >Táctico</span
                >
            </h2>
        </div>

        <div class="grid md:grid-cols-3 gap-8">
            {#each pillars as pillar}
                <div
                    use:fadein={{ delay: pillar.delay }}
                    class="bg-darkgray p-8 military-border border border-darkgray hover:border-olive/50 transition-all duration-300 group hover:-translate-y-2 relative overflow-hidden"
                >
                    <!-- Hover highlight effect -->
                    <div
                        class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-neon to-olive opacity-0 group-hover:opacity-100 transition-opacity"
                    ></div>

                    <div
                        class="w-14 h-14 bg-carbon rounded-sm flex items-center justify-center mb-6 border border-olive/20 group-hover:border-neon/50 transition-colors"
                    >
                        <svelte:component
                            this={pillar.icon}
                            class="text-gray-400 group-hover:text-neon transition-colors"
                            size={28}
                        />
                    </div>

                    <h3
                        class="font-oswald text-2xl font-bold text-white uppercase tracking-wider mb-2"
                    >
                        {pillar.title}
                    </h3>

                    <h4
                        class="font-inter text-olive text-xs font-bold tracking-widest uppercase mb-4"
                    >
                        {pillar.subtitle}
                    </h4>

                    <p
                        class="font-inter text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors"
                    >
                        {pillar.description}
                    </p>
                </div>
            {/each}
        </div>
    </div>
</section>
