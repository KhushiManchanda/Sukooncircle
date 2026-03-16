import { useEffect } from 'react';

const SEO = ({ title, description, keywords }) => {
    useEffect(() => {
        // Update Title
        const prevTitle = document.title;
        if (title) {
            document.title = `${title} | Sukoon Circle`;
        }

        // Update Meta Tags
        const metaDescription = document.querySelector('meta[name="description"]');
        const prevDescription = metaDescription?.getAttribute('content');
        if (description && metaDescription) {
            metaDescription.setAttribute('content', description);
        }

        const metaKeywords = document.querySelector('meta[name="keywords"]');
        const prevKeywords = metaKeywords?.getAttribute('content');
        if (keywords && metaKeywords) {
            metaKeywords.setAttribute('content', keywords);
        }

        // Cleanup function to restore tags when component unmounts
        return () => {
            document.title = prevTitle;
            if (prevDescription && metaDescription) {
                metaDescription.setAttribute('content', prevDescription);
            }
            if (prevKeywords && metaKeywords) {
                metaKeywords.setAttribute('content', prevKeywords);
            }
        };
    }, [title, description, keywords]);

    return null;
};

export default SEO;
