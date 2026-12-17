import { Truck } from "lucide-react";
import "./ShippingProgress.css";

export default function ShippingProgress({ currentPoints, targetPoints }) {
    const progress = Math.min(
        (currentPoints / targetPoints) * 100,
        100
    );

    const remainingPoints = Math.max(targetPoints - currentPoints, 0);

    return (
        <div className="shipping-progress">
            <div className="shipping-header">
                <Truck size={28} strokeWidth={1.8} />

                <div>
                    <h3>Gratis frakt</h3>
                    <p>
                        {remainingPoints > 0
                            ? `Du mangler ${remainingPoints} poeng!`
                            : "Du har låst opp gratis frakt!"}
                    </p>
                </div>
            </div>

            <div className="shipping-bar">
                <div
                    className="shipping-bar-fill"
                    style={{ width: `${progress}%` }}
                />
            </div>

            <div className="shipping-points">
                <span>{currentPoints} poeng</span>
                <span>{targetPoints} poeng</span>
            </div>
        </div>
    );
}