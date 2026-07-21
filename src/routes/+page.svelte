<script lang="ts">
    import Header from "$lib/components/Header.svelte";
    import Hero from "$lib/components/Hero.svelte";
    import Philosophy from "$lib/components/Philosophy.svelte";
    import Pillars from "$lib/components/Pillars.svelte";
    import ScheduleLocation from "$lib/components/ScheduleLocation.svelte";
    import ValueInfo from "$lib/components/ValueInfo.svelte";
    import Events from "$lib/components/Events.svelte";
    import Footer from "$lib/components/Footer.svelte";
    import FloatingWhatsApp from "$lib/components/FloatingWhatsApp.svelte";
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

<div class="bg-carbon text-white font-inter selection:bg-neon selection:text-white">
    <Header />
    <main>
        <Hero />
        <ValueInfo />
        <Philosophy />
        <Pillars />
        <ScheduleLocation />
        <Events />
    </main>
    <Footer />
    <FloatingWhatsApp />
</div>
