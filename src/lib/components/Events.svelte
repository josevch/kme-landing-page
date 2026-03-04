<script lang="ts">
    import { fadein } from "$lib/actions/fadein";
    import { Award, Users } from "lucide-svelte";
</script>

<section id="eventos" class="py-24 bg-carbon relative">
    <div class="container mx-auto px-6 max-w-7xl">
        <div
            class="flex flex-col items-center text-center max-w-3xl mx-auto mb-16"
        >
            <div use:fadein class="inline-flex items-center gap-4 mb-4">
                <div class="h-[1px] w-8 bg-neon"></div>
                <span
                    class="font-inter text-olive text-sm font-bold tracking-[0.2em] uppercase"
                    >Mística KME</span
                >
                <div class="h-[1px] w-8 bg-neon"></div>
            </div>

            <h2
                use:fadein={{ delay: 100 }}
                class="font-oswald text-4xl md:text-5xl lg:text-6xl font-black text-white uppercase tracking-tight"
            >
                Ascensos y <span class="text-neon">Hermandad</span>
            </h2>
        </div>

        <div class="grid md:grid-cols-2 gap-8">
            <!-- Semestral Ascensions -->
            <div
                use:fadein={{ delay: 200 }}
                class="bg-darkgray p-8 md:p-10 border border-olive/30 relative overflow-hidden group hover:border-olive transition-colors military-border"
            >
                <div
                    class="absolute top-0 right-0 w-32 h-32 bg-olive/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:bg-olive/10 transition-colors"
                ></div>

                <Award class="text-olive mb-6" size={40} />
                <h3
                    class="font-oswald text-2xl font-bold text-white uppercase tracking-wider mb-4"
                >
                    Ascensos Semestrales
                </h3>
                <p class="font-inter text-gray-400 leading-relaxed max-w-md">
                    Dos veces al año ponemos a prueba la resiliencia y avance
                    técnico de nuestros estudiantes. Los ascensos KME no se
                    regalan, se ganan con sudor, disciplina y lealtad.
                </p>
            </div>

            <!-- Brotherhood -->
            <div
                use:fadein={{ delay: 300 }}
                class="bg-carbon p-8 md:p-10 border border-darkgray relative overflow-hidden group hover:border-neon transition-colors military-border"
            >
                <div
                    class="absolute bottom-0 left-0 w-32 h-32 bg-neon/5 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2 group-hover:bg-neon/10 transition-colors"
                ></div>

                <Users class="text-neon mb-6" size={40} />
                <h3
                    class="font-oswald text-2xl font-bold text-white uppercase tracking-wider mb-4"
                >
                    La Legión de Hermanos
                </h3>
                <p class="font-inter text-gray-400 leading-relaxed max-w-md">
                    Más que una academia, somos una familia. Entrenamos juntos
                    en la playa, bajo la luna y superamos obstáculos como uno
                    solo. La hermandad KME es para toda la vida.
                </p>
            </div>
        </div>
    </div>
</section>
