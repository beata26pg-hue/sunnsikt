
import "./Hero.css";

export default function Hero({ title, description, src, alt }) {
    return (
        <section className="hero">
            <div className="container">
                <div className="hero-content">
                    <h1>{title}</h1>
                    <p>{description}</p>
                </div>

                <div className="hero-mascot">
                    <img src={src} alt={alt} />
                </div>
            </div>
        </section>
    );
}

