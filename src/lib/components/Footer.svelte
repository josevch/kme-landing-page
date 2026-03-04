<script lang="ts">
    import { Instagram, Mail, Phone, MapPin } from "lucide-svelte";
    import kmeLogo from "$lib/assets/KME-logo.png";
</script>

<footer
    class="bg-carbon pt-16 pb-8 border-t-4 border-neon relative overflow-hidden"
>
    <div
        class="absolute inset-0 bg-noise opacity-[0.03] mix-blend-overlay"
    ></div>

    <div class="container mx-auto px-6 max-w-7xl relative z-10">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            <!-- Brand & About -->
            <div class="col-span-1">
                <div class="flex items-center gap-3 mb-6">
                    <img
                        src={kmeLogo}
                        alt="KME Logo"
                        class="w-12 h-12 object-contain"
                    />
                    <span
                        class="font-oswald text-2xl font-bold tracking-widest text-white uppercase"
                    >
                        Krav Maga
                        <span
                            class="block text-neon text-[10px] tracking-[0.2em]"
                            >Evolution</span
                        >
                    </span>
                </div>
                <p
                    class="font-inter text-gray-400 text-sm leading-relaxed mb-6 max-w-xs"
                >
                    Sistema de defensa personal militar enfocado en la
                    supervivencia y el entrenamiento bajo estrés controlado en
                    Panamá.
                </p>
                <div class="flex gap-4">
                    <a
                        href="https://instagram.com/kravmagaevolutionpty"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="w-10 h-10 bg-darkgray hover:bg-neon flex items-center justify-center transition-colors border border-olive/30 hover:border-transparent"
                    >
                        <Instagram size={20} class="text-white" />
                    </a>
                </div>
            </div>

            <!-- Quick Links -->
            <div class="col-span-1">
                <h4
                    class="font-oswald text-lg font-bold text-white uppercase tracking-widest mb-6"
                >
                    Navegación
                </h4>
                <ul class="space-y-3 font-inter text-sm text-gray-400">
                    <li>
                        <a
                            href="#programas"
                            class="hover:text-neon transition-colors uppercase tracking-wider"
                            >Programas</a
                        >
                    </li>
                    <li>
                        <a
                            href="#filosofia"
                            class="hover:text-neon transition-colors uppercase tracking-wider"
                            >Filosofía</a
                        >
                    </li>
                    <li>
                        <a
                            href="#horarios"
                            class="hover:text-neon transition-colors uppercase tracking-wider"
                            >Horarios & Ubicación</a
                        >
                    </li>
                    <li>
                        <a
                            href="#eventos"
                            class="hover:text-neon transition-colors uppercase tracking-wider"
                            >Eventos</a
                        >
                    </li>
                </ul>
            </div>

            <!-- Contact Info -->
            <div class="col-span-1">
                <h4
                    class="font-oswald text-lg font-bold text-white uppercase tracking-widest mb-6"
                >
                    Contacto
                </h4>
                <ul class="space-y-4 font-inter text-sm text-gray-400">
                    <li class="flex items-center gap-3">
                        <Phone size={16} class="text-neon shrink-0" />
                        <a
                            href="https://wa.me/50760701751"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="hover:text-white transition-colors"
                        >
                            +507 6070-1751
                        </a>
                    </li>
                    <li class="flex items-center gap-3">
                        <Mail size={16} class="text-neon shrink-0" />
                        <a
                            href="mailto:kmepanama@gmail.com"
                            class="hover:text-white transition-colors"
                        >
                            kmepanama@gmail.com
                        </a>
                    </li>
                    <li class="flex items-center gap-3">
                        <MapPin size={16} class="text-neon shrink-0" />
                        <span>Kame House, Chanis, Ciudad de Panamá</span>
                    </li>
                </ul>
            </div>
        </div>

        <!-- Copyright -->
        <div
            class="pt-8 border-t border-darkgray flex flex-col md:flex-row items-center justify-between gap-4"
        >
            <p
                class="font-inter text-xs text-gray-500 uppercase tracking-widest"
            >
                &copy; {new Date().getFullYear()} Krav Maga Evolution Panamá. Todos
                los derechos reservados.
            </p>
            <div
                class="flex gap-4 font-inter text-xs text-olive font-bold uppercase tracking-widest"
            >
                <span>Honor y Lealtad</span>
            </div>
        </div>
    </div>
</footer>
