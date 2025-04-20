import { FiUser, FiUsers, FiMap, FiClock, FiShield, FiTrendingUp, FiCheckCircle, FiSettings, FiDollarSign } from "react-icons/fi";

import { IBenefit } from "@/types"

export const benefits: IBenefit[] = [
    {
        title: "Koulukuljetusten käyttäjäryhmät",
        description: "Sovelluksessa huomioidaan kaikki käyttäjäryhmät, tarjoten jokaiselle optimaaliset työkalut ja palvelut.",
        imageSrc: "/images/van.png",
        bullets: [
            {
                title: "Kuljetussuunnittelija",
                description: "Työkalut reittisuunnittelun helpottamiseksi, manuaalisesti tai automaattisesti.",
                icon: <FiMap size={26} />
            },
            {
                title: "Oppilas",
                description: "Tieto milloin kyyti on tulossa ja ilmoitus lähestyvästä kyydistä.",
                icon: <FiUser size={26} />
            },
            {
                title: "Huoltaja",
                description: "Mielenrauhaa ja turvaa, näppärä kyydin peruminen ja viestintä.",
                icon: <FiUsers size={26} />
            }
        ]
    },
    {
        title: "Kuljettajan ja kyydinjärjestelijän työkalut",
        description: "Tehokkaat työkalut kuljetusten hallintaan ja suunnitteluun.",
        imageSrc: "/images/image-bus.png",
        bullets: [
            {
                title: "Kuljettaja",
                description: "Ajantasainen ajolista ja QR-koodin skannaus oppilaiden nousua varten.",
                icon: <FiClock size={26} />
            },
            {
                title: "Kyydinjärjestelijä",
                description: "Kokonaisvaltainen hallinta reiteistä ja kyyditystapahtumista.",
                icon: <FiSettings size={26} />
            },
            {
                title: "Kyytiavustaja",
                description: "Selkeä kuva tulevista ja lähtevistä kyydeistä.",
                icon: <FiCheckCircle size={26} />
            }
        ]
    },
    {
        title: "Älykäs reittisuunnittelu ja säästöt",
        description: "Optimoi tehokkuus ja tuota säästöjä kunnan talouteen.",
        imageSrc: "/images/ChatGPT Image 16. huhtik. 2025 klo 13.56.44.png",
        bullets: [
            {
                title: "Reittien optimointi",
                description: "Automaattinen reittien suunnittelu huomioiden kaluston ja aikataulut.",
                icon: <FiTrendingUp size={26} />
            },
            {
                title: "Kustannustehokkuus",
                description: "Hintamme pysyvät kilpailutusrajojen alapuolella ja laskee oppilasmäärän kasvaessa.",
                icon: <FiDollarSign size={26} />
            },
            {
                title: "Ympäristöystävällisyys",
                description: "Vähentää kulutusta ja CO2-päästöjä optimoiduilla reiteillä.",
                icon: <FiShield size={26} />
            }
        ]
    }
]