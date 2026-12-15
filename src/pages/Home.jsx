
import Hero from "../components/Hero/Hero";
export default function Home() {
    return (
        <div>
            <Hero
                title="Sunnsykt gode valg starter her!"
                description="Oppdag smakfulle favoritter, finn inspirasjon og samle poeng mens du handler."
                src={`${import.meta.env.BASE_URL}mascot/hello.webp`}
                alt="Maskoten ønsker velkommen"
            />
        </div>
    );
}