// Shared app library data for Apptism.
// Used by index.html (browse cards) and app.html (detail pages, ?id=...).
// To list a new app, add an entry here; both pages pick it up automatically.
window.APPTISM_APPS = [
    {
        id: "packchecker",
        name: "Packchecker",
        developer: "Packchecker",
        rating: "5.0",
        summary: "Scan barcodes, plant marks, or ingredients lists to check if a product is halal, not halal, or doubtful. Reads what is printed — not a religious ruling.",
        description: "Packcheck reads the label before you buy. Scan the barcode, the oval plant mark, or the ingredients list. It checks the ingredients, any halal logo, and the UK slaughterhouse code, then says halal, not halal, or doubtful. It reads what is printed. It is not a religious ruling.",
        tags: ["Tools", "PWA", "Free"],
        category: "Tools",
        platforms: ["Web app (PWA)", "Android home screen", "iPhone home screen"],
        price: "Free",
        icon: { text: "PC", icon: "fa-solid fa-barcode" },
        screenshots: [],
        url: "https://packchecker.co.uk",
        action: {
            type: "install",
            label: "Get app",
            href: "packchecker.html",
            external: false
        },
        install: {
            intro: "Packchecker installs onto the phone home screen from Apptism. There is no App Store or Play Store file, and no fee. It opens full screen, like any other app.",
            steps: [
                { platform: "Android", text: "Open Packchecker in Chrome. Tap Install app. If that button is not there yet, use the browser menu and choose Install app or Add to Home screen." },
                { platform: "iPhone", text: "Open Packchecker in Safari. Tap Share, then Add to Home Screen. Apple does not allow another website to drop an app file onto an iPhone." }
            ],
            openLabel: "Open Packchecker",
            note: "Listed on Apptism because it works in the browser and is not carried by the big stores. It reads what is printed on a pack. It is not a religious ruling."
        }
    },
    {
        id: "bellalbum",
        name: "Bellalbum",
        developer: "Bellalbum",
        rating: null,
        summary: "Turn private phone photos into a printed A4 photo book. Softcover from £18, layflat from £42, including tracked post.",
        description: "Bellalbum keeps your photos in this browser: no account and no cloud, so nobody else can see them. Arrange them into an A4 book with a white border on every photograph, then order a softcover from £18.00 or a layflat from £42.00. Those prices are for the smallest UK book and include tracked post.",
        tags: ["Photos", "Web", "Print"],
        category: "Photos",
        platforms: ["Web"],
        price: "Softcover from £18, layflat from £42",
        icon: { text: "BA", icon: "fa-solid fa-book-open" },
        screenshots: [],
        url: "https://bellalbum.co.uk",
        action: {
            type: "visit",
            label: "Visit Bellalbum",
            href: "https://bellalbum.co.uk",
            external: true
        }
    }
];

window.APPTISM_findApp = function (id) {
    if (!id) return null;
    var wanted = String(id).trim().toLowerCase();
    return (window.APPTISM_APPS || []).find(function (app) { return app.id.toLowerCase() === wanted; }) || null;
};
