"use client"
import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

interface Props {
    id: string;
    title: string;
    description: string;
    imageSrc?: string;
    imagePosition?: 'left' | 'right';
    children?: React.ReactNode;
}

const BenefitSection: React.FC<Props> = ({
    id,
    title,
    description,
    imageSrc,
    imagePosition = 'right',
    children
}) => {
    return (
        <section id={id} className="py-16 md:py-24 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className={`grid grid-cols-1 ${imageSrc ? 'lg:grid-cols-2' : ''} gap-12 items-center`}>
                    {imagePosition === 'left' && imageSrc && (
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="relative h-[400px] rounded-2xl overflow-hidden shadow-2xl"
                        >
                            <Image
                                src={imageSrc}
                                alt={title}
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, 50vw"
                            />
                        </motion.div>
                    )}
                    
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="space-y-6"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600">
                            {title}
                        </h2>
                        <p className="text-gray-600 text-lg leading-relaxed">
                            {description}
                        </p>
                        {children}
                    </motion.div>
                    
                    {imagePosition === 'right' && imageSrc && (
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="relative h-[400px] rounded-2xl overflow-hidden shadow-2xl"
                        >
                            <Image
                                src={imageSrc}
                                alt={title}
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, 50vw"
                            />
                        </motion.div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default BenefitSection;