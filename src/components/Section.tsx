import SectionTitle from "./SectionTitle";

interface Props {
    id: string;
    title: string;
    description: string;
    gradient?: boolean;
}

const Section: React.FC<React.PropsWithChildren<Props>> = ({ 
    id, 
    title, 
    description, 
    children,
    gradient = false 
}: React.PropsWithChildren<Props>) => {
    return (
        <section 
            id={id} 
            className={`relative py-16 lg:py-24 overflow-hidden ${
                gradient ? 'bg-gradient-to-b from-transparent via-[rgba(233,238,255,0.3)] to-transparent' : ''
            }`}
        >
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionTitle>
                    <h2 className="text-3xl md:text-4xl font-bold text-center mb-6 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600">{title}</h2>
                </SectionTitle>
                <p className="mb-16 text-center text-lg text-gray-600 max-w-3xl mx-auto">{description}</p>
                <div className="relative">
                    {children}
                </div>
            </div>
            <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:14px_24px]"></div>
        </section>
    )
}

export default Section