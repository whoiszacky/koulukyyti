import { IMenuItem, ISocials } from "@/types";

export const footerDetails: {
    subheading: string;
    quickLinks: IMenuItem[];
    email: string;
    telephone: string;
    socials: ISocials;
    copyright: string;
    companyName: string;
    address: string;
    phoneNumbers: string[];
} = {
    subheading: "Olemme digitaalisen koulukyyditysten hallinnan asiantuntijoita ja edelläkävijöitä ",
    quickLinks: [
        {
            text: "Etusivu",
            url: "/"
        },
        {
            text: "Oppilaalle",
            url: "/oppilaalle"
        },
        {
            text: "Huoltajille",
            url: "/huoltajille"
        },
        {
            text: "Kuljettaja",
            url: "/kuljettaja"
        },
        {
            text: "Kyydinjärjestelijä",
            url: "/kyydinjarjestelija"
        },
        {
            text: "Reittisuunnittelu",
            url: "/reittisuunnittelu"
        }
    ],
    email: 'contact@aisoft.fi',
    telephone: '+358 45 7832 4353',
    copyright: '© 2024 Aisoft Oy. All Rights Reserved. aisoft.fi',
    companyName: 'Aisoft Oy',
    address: 'Virtakatu 5, 18100 Heinola, Finland',
    phoneNumbers: [
        '+358 45 7832 4353',
        '+358 45 7874 6236'
    ],
    socials: {
        // github: 'https://github.com',
        // x: 'https://twitter.com/x',
        twitter: 'https://twitter.com/Twitter',
        facebook: 'https://facebook.com',
        // youtube: 'https://youtube.com',
        linkedin: 'https://www.linkedin.com',
        // threads: 'https://www.threads.net',
        instagram: 'https://www.instagram.com',
    }
}