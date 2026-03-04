<script lang="ts">
    import { fadein } from "$lib/actions/fadein";
    import { Quote } from "lucide-svelte";
    import masterAlvaroImg from "$lib/assets/maestro-alvaro.jpg";
</script>

<section id="filosofia" class="py-24 bg-darkgray relative overflow-hidden">
    <!-- Decorative background elements -->
    <div
        class="absolute top-0 right-0 w-64 h-64 bg-olive/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"
    ></div>
    <div
        class="absolute bottom-0 left-0 w-96 h-96 bg-neon/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"
    ></div>

    <div class="container mx-auto px-6 max-w-7xl relative z-10">
        <div class="grid lg:grid-cols-2 gap-12 items-center">
            <!-- Image/Bento side -->
            <div use:fadein class="relative">
                <div
                    class="aspect-square md:aspect-video lg:aspect-[4/5] bg-carbon rounded-sm military-border relative overflow-hidden group"
                >
                    <img
                        src={masterAlvaroImg}
                        alt="Master Alvaro"
                        class="absolute inset-0 w-full h-full object-cover opacity-80"
                    />

                    <div
                        class="absolute inset-0 bg-gradient-to-t from-carbon via-carbon/40 to-transparent z-10"
                    ></div>

                    <!-- Info badge -->
                    <div class="absolute bottom-6 left-6 z-20">
                        <h3
                            class="font-oswald text-2xl md:text-3xl text-white font-bold tracking-wider uppercase"
                        >
                            Alvaro J. Rodríguez A.
                        </h3>
                        <p
                            class="font-inter text-neon text-sm font-semibold tracking-widest uppercase mt-1"
                        >
                            Cinta Negra World Krav Maga Assoc
                        </p>
                    </div>
                </div>
            </div>

            <!-- Content side -->
            <div class="flex flex-col justify-center">
                <div
                    use:fadein={{ delay: 100 }}
                    class="flex items-center gap-4 mb-6"
                >
                    <div class="h-[1px] w-12 bg-neon"></div>
                    <span
                        class="font-inter text-olive text-sm font-bold tracking-[0.2em] uppercase"
                        >Nuestra Filosofía</span
                    >
                </div>

                <h2
                    use:fadein={{ delay: 200 }}
                    class="font-oswald text-4xl md:text-5xl font-bold text-white uppercase tracking-tight mb-8"
                >
                    La fuerza no está en las paredes, sino en la <span
                        class="text-neon">Hermandad</span
                    >.
                </h2>

                <div
                    use:fadein={{ delay: 300 }}
                    class="relative bg-carbon p-8 md:p-10 border-l-4 border-neon military-border before:absolute before:inset-0 before:bg-noise before:opacity-5"
                >
                    <Quote
                        class="absolute top-6 right-6 text-darkgray opacity-50"
                        size={64}
                    />

                    <p
                        class="font-inter text-gray-300 text-lg md:text-xl leading-relaxed relative z-10 italic"
                    >
                        "Somos Krav Maga Evolution, estamos aquí para
                        defendernos y fortalecer nuestra mente. Nuestro lema es
                        Honor y Lealtad, y nuestra consigna como hermandad es
                        luchar juntos y avanzar juntos."
                    </p>

                    <div class="mt-6 flex items-center gap-3 relative z-10">
                        <div class="w-10 h-[2px] bg-olive"></div>
                        <span
                            class="font-oswald tracking-widest text-white uppercase text-sm"
                            >2 de Mayo, Aniversario KME</span
                        >
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>
