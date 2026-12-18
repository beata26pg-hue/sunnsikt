export function getMascotImage(points) {
    if (points >= 12) return "mascot/love.webp";
    if (points >= 10) return "mascot/good-job.webp";
    if (points >= 5) return "mascot/healthy.webp";
    if (points >= 4) return "mascot/hmm.webp";
    if (points >= 1) return "mascot/alarm.webp";
    if (points >= 0) return "mascot/nervous.webp";

    return "mascot/confident.webp";
}

export function getMascotMessage(points) {
    if (points >= 12) return "Oi! Dette var sunnsykt bra!";
    if (points >= 10) return "Godt valg! Du er på rett spor!";
    if (points >= 5) return "Godt valg! Du er på rett spor!";
    if (points >= 4) return "La oss kalle det en balansert avgjørelse";
    if (points >= 2) return "Jeg skal prøve å ikke ta dette personlig";
    if (points >= 0) return "Jeg er bare en liten maskot. Jeg kan ikke redde alle.";

    return "Jeg er bare en liten maskot. Jeg kan ikke redde alle.";
}