import "./MascotSpeechBubble.css";

export default function MascotSpeechBubble({ src, alt, message }) {
    return (
        <div className="mascot-speech">
            <div className="speech-bubble">
                <p>{message}</p>
            </div>

            <div className="mascot-image">
                <img src={src} alt={alt} key={src} />
            </div>
        </div>
    );
}