<script lang="ts">
    import { fadein } from "$lib/actions/fadein";
    import { AlertTriangle } from "lucide-svelte";
    import somosKmeImg from "$lib/assets/somos-KME.png";
</script>

<section class="py-24 bg-carbon relative border-y border-neon/20">
    <div class="container mx-auto px-6 max-w-7xl">
        <div class="grid lg:grid-cols-2 gap-12 items-center">
            <!-- Copywriting Area -->
            <div>
                <div
                    use:fadein
                    class="inline-flex items-center gap-2 px-3 py-1.5 bg-neon/10 border border-neon/30 rounded-full mb-8"
                >
                    <AlertTriangle size={14} class="text-neon" />
                    <span
                        class="font-inter text-xs font-bold tracking-[0.2em] text-neon uppercase"
                    >
                        Mentalidad Táctica
                    </span>
                </div>

                <h2
                    use:fadein={{ delay: 100 }}
                    class="font-oswald text-4xl md:text-5xl lg:text-6xl font-black text-white uppercase tracking-tight mb-8 leading-[1.1]"
                >
                    Preparados para <br />
                    <span
                        class="text-transparent bg-clip-text bg-gradient-to-r from-neon to-lime-900"
                        >lo imprevisto.</span
                    >
                </h2>

                <div use:fadein={{ delay: 200 }} class="space-y-6 max-w-xl">
                    <p
                        class="font-inter text-gray-300 text-lg leading-relaxed border-l-2 border-olive/50 pl-4"
                    >
                        En la calle no existen las reglas ni los árbitros. Tu
                        única misión es la <strong class="text-white"
                            >supervivencia</strong
                        >.
                    </p>
                    <p class="font-inter text-gray-400 text-lg leading-relaxed">
                        Nuestros entrenamientos van más allá de técnicas
                        estáticas. Nos enfocamos en <strong
                            class="text-gray-200"
                            >defensa ante armas blancas, desarme de atacantes y
                            simulaciones bajo estrés controlado</strong
                        >.
                    </p>
                    <p
                        class="font-inter text-gray-400 text-lg leading-relaxed italic text-olive"
                    >
                        "No enseñamos un deporte, forjamos una mentalidad
                        inquebrantable para proteger lo que más importa."
                    </p>
                </div>
            </div>

            <!-- Image/Visual Representation Area -->
            <div use:fadein={{ delay: 300 }} class="relative mt-8 lg:mt-0">
                <!-- Main Frame -->
                <div
                    class="aspect-video lg:aspect-square bg-darkgray military-border relative overflow-hidden group"
                >
                    <div
                        class="absolute inset-0 bg-carbon mix-blend-multiply opacity-50 z-10 transition-opacity group-hover:opacity-30"
                    ></div>

                    <img
                        src={somosKmeImg}
                        alt="Hermandad KME"
                        class="absolute inset-0 w-full h-full object-cover brightness-100 group-hover:brightness-100 transition-all duration-500"
                    />

                    <!-- Decorative overlays -->
                    <div class="absolute top-4 right-4 z-20 flex gap-2">
                        <div
                            class="w-2 h-2 bg-neon rounded-full animate-pulse"
                        ></div>
                        <span
                            class="text-[10px] font-inter text-neon tracking-widest uppercase font-bold"
                            >Stress Training</span
                        >
                    </div>

                    <div
                        class="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black to-transparent z-20"
                    >
                        <div
                            class="w-full h-[1px] bg-gradient-to-r from-neon to-transparent mb-2"
                        ></div>
                        <p
                            class="font-inter text-xs text-gray-400 tracking-[0.2em] uppercase"
                        >
                            Hermandad - KME Panamá
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>
