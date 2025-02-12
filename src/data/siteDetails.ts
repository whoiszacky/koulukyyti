export const siteDetails = {
    siteName: 'Koulukyyti.com',
    siteUrl: 'https://koulukyyti.fi/',
    metadata: {
        title: 'KouluKyyti - Koulukuljetuspalvelu',
        description: 'Koulukyyti on koulukuljetuspalvelu, joka yhdistää koululaiset ja kuljettajat.',
    },
    language: 'fi-FI', // Corrected language code for Finnish
    locale: 'fi-FI', // Corrected locale code for Finland
    siteLogo: `${process.env.BASE_PATH || ''}/images/koulukyyti-logo.png`, // or use a string for the logo e.g. "TechStartup"
    googleAnalyticsId: '', // e.g. G-XXXXXXX,
}