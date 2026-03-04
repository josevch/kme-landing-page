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
    <title>Krav Maga Evolution Panamá | Supervivencia y Defensa Personal</title>
    <meta
        name="description"
        content="Krav Maga Evolution Panamá. Sistema de defensa personal militar israelí, supervivencia bajo estrés controlado. Luchamos juntos, avanzamos juntos."
    />
</svelte:head>

<div
    class="bg-carbon text-white font-inter selection:bg-neon selection:text-white"
>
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
