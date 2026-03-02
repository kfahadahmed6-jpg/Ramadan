function updateTime() {

    const now = new Date();
    const timeString = now.toLocaleTimeString();

    document.getElementById("gregTime").innerHTML = timeString;
    document.getElementById("gregDate").innerHTML = now.toDateString();

    const hijriFormatter = new Intl.DateTimeFormat('en-TN-u-ca-islamic', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });

    document.getElementById("hijriTime").innerHTML = timeString;
    document.getElementById("hijriDate").innerHTML = hijriFormatter.format(now);

    const start = new Date(now.getFullYear(), 0, 0);
    const diff = now - start;
    const oneDay = 1000 * 60 * 60 * 24;
    const dayOfYear = Math.floor(diff / oneDay);

    document.getElementById("solarTime").innerHTML = timeString;
    document.getElementById("solarInfo").innerHTML =
        "Day of Year: " + dayOfYear + "<br>Earth Rotation: 24h Cycle";
}

setInterval(updateTime, 1000);
updateTime();

function toggleTheme() {
    document.body.classList.toggle("dark");
}

function shareDate() {
    const text = "Today's Islamic & Gregorian Date from MoonTime 🌙";
    navigator.clipboard.writeText(text);
    alert("Copied! Share it on WhatsApp or Instagram 🚀");
}