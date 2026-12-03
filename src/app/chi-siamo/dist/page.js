"use strict";
exports.__esModule = true;
exports.metadata = void 0;
var placeholder_images_1 = require("@/lib/placeholder-images");
var AboutInteractiveCards_1 = require("@/components/AboutInteractiveCards");
var image_1 = require("next/image");
var link_1 = require("next/link");
var lucide_react_1 = require("lucide-react");
var button_1 = require("@/components/ui/button");
exports.metadata = {
    title: "Chi Siamo, Direzione Tecnica e Attestazione SOA",
    description: "Da oltre 30 anni L.I-Costruzioni SRL opera nell'edilizia di pregio nel Lazio con maestranze interne, mezzi propri e Attestazione SOA N. 8148/69/07. Conosci la direzione tecnica: Alfredo, Luca e Jessica Iaboni.",
    alternates: {
        canonical: "/chi-siamo"
    },
    openGraph: {
        title: "Chi Siamo & Direzione Tecnica | L.I-Costruzioni SRL",
        description: "Oltre 30 anni di esperienza in cantiere, direzione lavori diretta e partner certificati Mapei, Kerakoll, Gyproc, Fassa Bortolo e Fischer.",
        url: "https://www.li-costruzionisrl.it/chi-siamo",
        type: "website"
    }
};
var team = [
    {
        name: "Alfredo Iaboni",
        phone: "339 3274092",
        roleTitle: "Direzione Tecnica Cantieri",
        role: "technical",
        src: "/team/avatar-alfredo.jpg"
    },
    {
        name: "Luca Iaboni",
        phone: "324 8643886",
        roleTitle: "Amministratore e Progettista",
        role: "design",
        src: "/team/avatar-luca.jpg"
    },
    {
        name: "Jessica Iaboni",
        phone: "389 5996660",
        roleTitle: "Amministrazione & Contratti",
        role: "admin",
        src: "/team/avatar-jessica.jpg"
    },
];
var partners = [
    { name: "Mapei", src: "/logos/mapei.png" },
    { name: "Kerakoll", src: "/logos/kerakoll.png" },
    { name: "Gyproc", src: "/logos/gyproc.png" },
    { name: "Fassa Bortolo", src: "/logos/fassa.png" },
    { name: "Fischer", src: "/logos/fisher.png" },
    { name: "Project", src: "/logos/logo-Project.png" },
];
function AboutPage() {
    var storiaImg = placeholder_images_1.PlaceHolderImages.find(function (img) { return img.id === "storia-azienda"; });
    var breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://www.li-costruzionisrl.it/"
            },
            {
                "@type": "ListItem",
                position: 2,
                name: "Chi Siamo",
                item: "https://www.li-costruzionisrl.it/chi-siamo"
            },
        ]
    };
    return (React.createElement("div", { className: "pt-28 md:pt-36 pb-20 px-6 min-h-screen bg-slate-50/50" },
        React.createElement("script", { type: "application/ld+json", dangerouslySetInnerHTML: {
                __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c")
            } }),
        React.createElement("div", { className: "max-w-6xl mx-auto" },
            React.createElement("section", { className: "grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24" },
                React.createElement("div", { className: "order-2 lg:order-1 space-y-6" },
                    React.createElement("span", { className: "text-amber-600 font-black uppercase tracking-widest text-[10px] flex items-center gap-2" },
                        React.createElement(lucide_react_1.Award, { size: 13 }),
                        " Oltre 30 Anni di Storia"),
                    React.createElement("h1", { className: "text-3xl md:text-5xl font-black text-slate-900 tracking-tighter uppercase leading-tight" },
                        "L'Ingegneria del Costruire, ",
                        React.createElement("br", null),
                        React.createElement("span", { className: "text-amber-500" }, "La Passione del Creare.")),
                    React.createElement("p", { className: "text-base text-slate-600 leading-relaxed max-w-lg" },
                        "L.I-Costruzioni rappresenta un punto di riferimento per l'edilizia di pregio nel Lazio. Uniamo maestranze interne specializzate, attrezzature moderne di propriet\u00E0 e attestazione",
                        " ",
                        React.createElement("strong", null, "SOA N. 8148/69/07"),
                        " per garantire solidit\u00E0, rispetto dei tempi e trasparenza economica."),
                    React.createElement("div", { className: "flex flex-wrap gap-8 py-6 border-t border-slate-200" },
                        React.createElement("div", null,
                            React.createElement("p", { className: "text-3xl font-black text-slate-900" }, "30+"),
                            React.createElement("p", { className: "text-[10px] font-bold uppercase tracking-tight text-amber-600" }, "Anni di Esperienza")),
                        React.createElement("div", null,
                            React.createElement("p", { className: "text-3xl font-black text-slate-900" }, "SOA"),
                            React.createElement("p", { className: "text-[10px] font-bold uppercase tracking-tight text-amber-600" }, "N. 8148/69/07")),
                        React.createElement("div", null,
                            React.createElement("p", { className: "text-3xl font-black text-slate-900" }, "100%"),
                            React.createElement("p", { className: "text-[10px] font-bold uppercase tracking-tight text-amber-600" }, "Qualit\u00E0 Certificata")))),
                React.createElement("div", { className: "relative aspect-square lg:aspect-[1.2/1] rounded-3xl overflow-hidden shadow-2xl order-1 lg:order-2 border-4 border-white bg-slate-200" }, storiaImg && (React.createElement(image_1["default"], { src: storiaImg.imageUrl, alt: "Radici e Cantiere L.I-Costruzioni", fill: true, sizes: "(max-width: 1024px) 100vw, 50vw", className: "object-cover", priority: true })))),
            React.createElement("section", { className: "mb-24" },
                React.createElement("div", { className: "text-center mb-14 space-y-3" },
                    React.createElement("span", { className: "text-amber-600 font-black uppercase tracking-widest text-[10px] block" }, "Leadership & Competenze"),
                    React.createElement("h2", { className: "text-3xl md:text-4xl font-black text-slate-900 tracking-tighter uppercase" }, "La Direzione Tecnica"),
                    React.createElement("p", { className: "text-slate-500 text-sm max-w-xl mx-auto" }, "I referenti diretti per ogni fase del cantiere, dalla progettazione ingegneristica alla consegna delle chiavi.")),
                React.createElement("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-8" }, team.map(function (member, i) { return (React.createElement(AboutInteractiveCards_1.TeamMemberCard, { key: i, member: member })); }))),
            React.createElement("section", { className: "mb-24 px-4" },
                React.createElement("div", { className: "text-center mb-10" },
                    React.createElement("span", { className: "text-slate-600 font-black uppercase tracking-[0.25em] text-[10px] block mb-2" }, "Qualit\u00E0 dei Materiali"),
                    React.createElement("h2", { className: "text-xl font-black text-slate-900 uppercase tracking-tight" }, "Partner Tecnici & Fornitori Selezionati")),
                React.createElement("div", { className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4" }, partners.map(function (p, i) { return (React.createElement(AboutInteractiveCards_1.PartnerLogo, { key: i, partner: p })); }))),
            React.createElement("section", { className: "max-w-4xl mx-auto pb-12" },
                React.createElement("div", { className: "bg-slate-950 rounded-3xl p-8 md:p-12 text-center shadow-2xl relative overflow-hidden border border-white/10" },
                    React.createElement("div", { className: "absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(194,146,67,0.10),transparent_70%)]" }),
                    React.createElement("div", { className: "relative z-10 space-y-5" },
                        React.createElement("h2", { className: "text-2xl md:text-4xl font-black text-white tracking-tighter uppercase leading-tight" },
                            "Inizia il tuo Progetto con ",
                            React.createElement("br", null),
                            React.createElement("span", { className: "text-amber-500" }, "L.I-Costruzioni")),
                        React.createElement("p", { className: "text-slate-400 text-sm sm:text-base max-w-lg mx-auto" }, "Prenota un sopralluogo tecnico gratuito direttamente con la nostra direzione lavori."),
                        React.createElement(button_1.Button, { size: "lg", className: "bg-amber-500 text-slate-950 hover:bg-amber-400 font-bold rounded-xl uppercase tracking-widest text-xs h-12 px-7 shadow-lg shadow-amber-500/15", asChild: true },
                            React.createElement(link_1["default"], { href: "/contatti", className: "inline-flex items-center gap-2" },
                                "Richiedi Sopralluogo ",
                                React.createElement(lucide_react_1.ArrowRight, { size: 15 })))))))));
}
exports["default"] = AboutPage;
