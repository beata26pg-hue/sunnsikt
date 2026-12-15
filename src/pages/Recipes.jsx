import Hero from "../components/Hero/Hero";
export default function Recipes() {
    return (
        <div>
            <Hero
                title="Sunnsykt gode valg starter her!"
                description="Oppdag smakfulle favoritter, finn inspirasjon og samle poeng mens du handler."
                src={`${import.meta.env.BASE_URL}mascot/cook.webp`}
                alt="Maskoten ønsker velkommen"
            />
        </div>
    );
}