import Link from 'next/link';
import React from 'react';

import { siteDetails } from '@/data/siteDetails';
import { footerDetails } from '@/data/footer';
import { getPlatformIconByName } from '@/utils';

const Footer: React.FC = () => {
    return (
        <footer className="relative bg-gradient-to-b from-white to-gray-50">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:14px_24px]"></div>
            
            <div className="relative max-w-7xl w-full mx-auto px-6 pt-16 pb-12">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-16">
                    <div className="md:col-span-5">
                        <Link href="/" className="flex items-center gap-3 group">
                            <img 
                                src={siteDetails.siteLogo} 
                                alt="Site Logo" 
                                className="h-10 w-auto transition-transform duration-300 group-hover:scale-105" 
                            />
                            <h3 className="manrope text-xl font-bold cursor-pointer">
                                {siteDetails.siteName}
                            </h3>
                        </Link>
                        <p className="mt-6 text-gray-600 leading-relaxed">
                            {footerDetails.subheading}
                        </p>
                        
                        {footerDetails.socials && (
                            <div className="mt-8 flex items-center gap-4">
                                {Object.keys(footerDetails.socials).map(platformName => {
                                    if (platformName && footerDetails.socials[platformName]) {
                                        return (
                                            <Link
                                                href={footerDetails.socials[platformName]}
                                                key={platformName}
                                                className="text-gray-600 hover:text-primary transition-colors duration-300"
                                                aria-label={platformName}
                                            >
                                                {getPlatformIconByName(platformName)}
                                            </Link>
                                        )
                                    }
                                })}
                            </div>
                        )}
                    </div>
                    
                    <div className="md:col-span-4">
                        <h4 className="text-lg font-semibold mb-6">Pikavalikko</h4>
                        <ul className="grid grid-cols-1 gap-3">
                            {footerDetails.quickLinks.map(link => (
                                <li key={link.text}>
                                    <Link 
                                        href={link.url} 
                                        className="text-gray-600 hover:text-primary transition-colors duration-300"
                                    >
                                        {link.text}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                    
                    <div className="md:col-span-3">
                        <h4 className="text-lg font-semibold mb-6">Yhteystiedot</h4>
                        <div className="space-y-4">
                            {footerDetails.email && (
                                <a 
                                    href={`mailto:${footerDetails.email}`}  
                                    className="block text-gray-600 hover:text-primary transition-colors duration-300"
                                >
                                    <span className="font-medium">Sähköposti:</span><br/>
                                    {footerDetails.email}
                                </a>
                            )}

                            {footerDetails.phoneNumbers.map((phone, index) => (
                                <a 
                                    key={phone}
                                    href={`tel:${phone}`} 
                                    className="block text-gray-600 hover:text-primary transition-colors duration-300"
                                >
                                    <span className="font-medium">Puhelin {index + 1}:</span><br/>
                                    {phone}
                                </a>
                            ))}

                            <p className="text-gray-600">
                                <span className="font-medium">Osoite:</span><br/>
                                {footerDetails.address}
                            </p>
                        </div>
                    </div>
                </div>
                
                <div className="pt-8 border-t border-gray-200">
                    <p className="text-center text-gray-600 text-sm">
                        {footerDetails.copyright}
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
