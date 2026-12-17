import "./Hero.css";
import MascotSpeechBubble from "../MascotSpeechBubble/MascotSpeechBubble";
import ShippingProgress from "../ShippingProgress/ShippingProgress";

export default function Hero({ title, description, src, alt, message = "Sunn mat. Usunn humor. Gode valg!" }) {
    return (
        <section className="hero">
            <div className="container">
                <div className="hero-content">
                    <h1>{title}</h1>
                    <p>{description}</p>
                </div>

                <MascotSpeechBubble
                    src={src}
                    alt={alt}
                    message={message}
                />

                <ShippingProgress
                    currentPoints={75}
                    targetPoints={100}
                />
            </div>
        </section>
    );
}