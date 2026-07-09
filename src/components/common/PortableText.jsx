import { PortableText as SanityPortableText } from '@portabletext/react';

// Custom components for Portable Text rendering
const components = {
    block: {
        h1: ({ children }) => <h1 className="text-5xl font-bold mb-4">{children}</h1>,
        h2: ({ children }) => <h2 className="text-4xl font-bold mb-3">{children}</h2>,
        h3: ({ children }) => <h3 className="text-3xl font-semibold mb-3">{children}</h3>,
        h4: ({ children }) => <h4 className="text-2xl font-semibold mb-2">{children}</h4>,
        normal: ({ children }) => <p className="text-lg mb-4 leading-relaxed">{children}</p>,
    },
    marks: {
        strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
        em: ({ children }) => <em className="italic">{children}</em>,
        link: ({ value, children }) => {
            const target = (value?.href || '').startsWith('http') ? '_blank' : undefined;
            const rel = target === '_blank' ? 'noopener noreferrer' : undefined;
            return (
                <a
                    href={value?.href}
                    target={target}
                    rel={rel}
                    className="text-primary hover:underline"
                >
                    {children}
                </a>
            );
        },
    },
    list: {
        bullet: ({ children }) => <ul className="list-disc list-inside mb-4 space-y-2">{children}</ul>,
        number: ({ children }) => <ol className="list-decimal list-inside mb-4 space-y-2">{children}</ol>,
    },
    listItem: {
        bullet: ({ children }) => <li className="text-lg leading-relaxed">{children}</li>,
        number: ({ children }) => <li className="text-lg leading-relaxed">{children}</li>,
    },
};

const PortableText = ({ value }) => {
    if (!value || !Array.isArray(value) || value.length === 0) {
        return null;
    }

    return <SanityPortableText value={value} components={components} />;
};

export default PortableText;
