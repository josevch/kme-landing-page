<script lang="ts">
    import { ArrowRight, Instagram, MessageCircle } from "lucide-svelte";
    import logo from "$lib/assets/KME-logo.png";
    import trainingTeam from "$lib/assets/training-team.png";
</script>

<svelte:head>
    <title>Krav Maga Evolution Panamá | Defensa Personal en Panamá</title>
    <meta name="description" content="Krav Maga Evolution Panamá: entrenamiento de Krav Maga, defensa personal y supervivencia en Chanis, Ciudad de Panamá. Agenda tu clase de prueba." />
    <link rel="canonical" href="https://kmepanama.com/" />
    <meta name="keywords" content="Krav Maga Evolution, Krav Maga Panamá, Krav Maga en Panamá, defensa personal Panamá, clases de Krav Maga, entrenamiento Krav Maga, supervivencia Panamá, defensa personal Chanis" />
    <meta property="og:locale" content="es_PA" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Krav Maga Evolution Panamá" />
    <meta property="og:title" content="Krav Maga Evolution Panamá | Defensa Personal" />
    <meta property="og:description" content="Entrena Krav Maga y defensa personal en Panamá. Supervivencia, disciplina y preparación bajo estrés controlado." />
    <meta property="og:url" content="https://kmepanama.com/" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Krav Maga Evolution Panamá" />
    <meta name="twitter:description" content="La academia de Krav Maga y defensa personal en Panamá. Agenda tu clase de prueba." />
    <script type="application/ld+json">
        {@html JSON.stringify({
            '@context': 'https://schema.org', '@type': 'SportsActivityLocation',
            name: 'Krav Maga Evolution Panamá', alternateName: 'KME Panamá',
            url: 'https://kmepanama.com/', telephone: '+507 6070-1751',
            description: 'Academia de Krav Maga, defensa personal y supervivencia en Ciudad de Panamá.',
            priceRange: '$$',
            address: { '@type': 'PostalAddress', addressLocality: 'Chanis', addressRegion: 'Panamá', addressCountry: 'PA' },
            areaServed: { '@type': 'City', name: 'Ciudad de Panamá' },
            openingHoursSpecification: [
                { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Monday', opens: '20:30', closes: '21:30' },
                { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Wednesday', opens: '20:30', closes: '21:30' },
                { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Friday', opens: '20:00', closes: '21:30' }
            ]
        })}
    </script>
</svelte:head>

<main class="relative min-h-screen overflow-hidden bg-carbon text-white selection:bg-neon selection:text-carbon">
    <img
        src={trainingTeam}
        alt=""
        class="absolute inset-0 h-full w-full object-cover opacity-35"
    />
    <div class="absolute inset-0 bg-[linear-gradient(90deg,rgba(13,13,13,0.96)_0%,rgba(13,13,13,0.82)_45%,rgba(13,13,13,0.58)_100%)]"></div>
    <div class="absolute inset-x-0 top-0 h-1 bg-neon"></div>

    <section class="relative z-10 flex min-h-screen items-center px-6 py-10 sm:px-10 lg:px-16">
        <div class="w-full max-w-4xl">
            <img src={logo} alt="Krav Maga Evolution Panama" class="mb-8 h-20 w-auto sm:h-24" />

            <p class="mb-5 inline-flex border border-neon/50 bg-carbon/70 px-4 py-2 font-oswald text-sm uppercase tracking-[0.24em] text-neon">
                Sitio en entrenamiento
            </p>

            <h1 class="max-w-3xl text-5xl font-black uppercase leading-[0.96] text-white sm:text-7xl lg:text-8xl">
                Estamos construyendo musculo.
            </h1>

            <p class="mt-6 max-w-2xl text-lg leading-8 text-zinc-200 sm:text-xl">
                Nuestro sitio esta tomando fuerza. Pronto volvemos con una version mas rapida,
                mas clara y lista para ayudarte a entrenar defensa personal en Panama.
            </p>

            <div class="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                    href="https://wa.me/50760701751"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex min-h-14 items-center justify-center gap-3 bg-neon px-6 font-oswald text-base font-bold uppercase tracking-[0.12em] text-carbon transition hover:bg-white"
                >
                    <MessageCircle size={20} />
                    Contactar por WhatsApp
                    <ArrowRight size={18} />
                </a>

                <a
                    href="https://instagram.com/kravmagaevolutionpty"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex min-h-14 items-center justify-center gap-3 border border-white/25 bg-white/10 px-6 font-oswald text-base font-bold uppercase tracking-[0.12em] text-white backdrop-blur transition hover:border-neon hover:text-neon"
                >
                    <Instagram size={20} />
                    Instagram
                </a>
            </div>

            <div class="mt-12 grid max-w-3xl gap-4 border-t border-white/15 pt-6 text-sm uppercase tracking-[0.18em] text-zinc-300 sm:grid-cols-3">
                <span>Krav Maga</span>
                <span>Defensa personal</span>
                <span>Ciudad de Panama</span>
            </div>
        </div>
    </section>
</main>
