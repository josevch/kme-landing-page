<script lang="ts">
    import { fadein } from "$lib/actions/fadein";
    import { Clock, MapPin, CalendarDays } from "lucide-svelte";

    const schedule = [
        { day: "Lunes", time: "8:30 PM", classType: "Técnicas Krav Maga" },
        { day: "Miércoles", time: "8:30 PM", classType: "Ne Waza / Jiu Jitsu" },
        { day: "Viernes", time: "8:00 PM", classType: "Striking Team" },
    ];
</script>

<section
    id="horarios"
    class="py-24 bg-darkgray relative border-t border-olive/20"
>
    <div class="container mx-auto px-6 max-w-7xl">
        <div class="grid lg:grid-cols-2 gap-16 items-center">
            <!-- Schedule Side -->
            <div
                use:fadein
                class="bg-carbon p-8 md:p-12 military-border relative shadow-2xl"
            >
                <div
                    class="absolute -top-4 -left-4 w-12 h-12 bg-neon flex items-center justify-center military-border z-10"
                >
                    <CalendarDays class="text-white" size={24} />
                </div>

                <h2
                    class="font-oswald text-3xl md:text-4xl font-bold text-white uppercase tracking-wider mb-8"
                >
                    Horarios de <br /><span class="text-olive"
                        >Entrenamiento</span
                    >
                </h2>

                <div class="space-y-4">
                    {#each schedule as item}
                        <div
                            class="flex items-center justify-between p-4 bg-darkgray/50 border border-olive/20 hover:border-neon/40 transition-colors group"
                        >
                            <div>
                                <span
                                    class="font-oswald text-xl text-white font-bold tracking-widest uppercase block mb-1"
                                    >{item.day}</span
                                >
                                <span
                                    class="font-inter text-xs text-olive font-bold tracking-[0.1em] uppercase group-hover:text-neon transition-colors"
                                    >{item.classType}</span
                                >
                            </div>
                            <div class="flex items-center gap-2 text-gray-300">
                                <Clock size={16} class="text-neon" />
                                <span class="font-oswald text-lg font-medium"
                                    >{item.time}</span
                                >
                            </div>
                        </div>
                    {/each}
                </div>
            </div>

            <!-- Location Side -->
            <div class="flex flex-col">
                <div
                    use:fadein={{ delay: 100 }}
                    class="flex items-center gap-4 mb-6"
                >
                    <div class="h-[1px] w-12 bg-neon"></div>
                    <span
                        class="font-inter text-olive text-sm font-bold tracking-[0.2em] uppercase"
                        >Ubicación Estratégica</span
                    >
                </div>

                <h2
                    use:fadein={{ delay: 200 }}
                    class="font-oswald text-4xl md:text-5xl font-bold text-white uppercase tracking-tight mb-8"
                >
                    Centro de <br /><span
                        class="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-gray-600"
                        >Operaciones</span
                    >
                </h2>

                <div
                    use:fadein={{ delay: 300 }}
                    class="bg-carbon p-6 md:p-8 military-border flex items-start gap-4 mb-8"
                >
                    <MapPin class="text-neon shrink-0 mt-1" size={28} />
                    <div>
                        <h3
                            class="font-oswald text-2xl font-bold text-white uppercase tracking-wider mb-2"
                        >
                            Kame House
                        </h3>
                        <p class="font-inter text-gray-400 text-lg">
                            Chanis, Ciudad de Panamá.
                        </p>
                        <p
                            class="font-inter text-gray-500 text-sm mt-4 italic border-l-2 border-olive pl-3"
                        >
                            Instalaciones preparadas para simulación de estrés,
                            combate cuerpo a cuerpo y acondicionamiento extremo.
                        </p>
                    </div>
                </div>

                <a
                    use:fadein={{ delay: 400 }}
                    href="https://wa.me/50760701751"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center justify-center gap-2 px-8 py-4 bg-olive hover:bg-tactical text-white font-oswald text-lg font-bold uppercase tracking-widest transition-all w-fit military-border"
                >
                    Solicitar Dirección Exacta
                </a>
            </div>
        </div>
    </div>
</section>
