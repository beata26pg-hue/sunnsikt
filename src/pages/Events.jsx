import Hero from "../components/Hero/Hero";
export default function Events() {
    return (
        <div>
            <Hero
                title="Sunnsykt gode valg starter her!"
                description="Oppdag smakfulle favoritter, finn inspirasjon og samle poeng mens du handler."
                src={`${import.meta.env.BASE_URL}mascot/inspect.webp`}
                alt="Maskoten ønsker velkommen"
            />
        </div>
    );
}