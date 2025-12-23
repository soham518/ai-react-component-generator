import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

interface PreviewFrameProps {
    children: React.ReactNode;
    title?: string;
    className?: string; // For the iframe element itself
}

const PreviewFrame: React.FC<PreviewFrameProps> = ({ children, title = 'Preview', className = '' }) => {
    const iframeRef = useRef<HTMLIFrameElement>(null);
    const [mountNode, setMountNode] = useState<HTMLElement | null>(null);

    useEffect(() => {
        const iframe = iframeRef.current;
        if (!iframe) return;

        const doc = iframe.contentDocument;
        if (!doc) return;

        // Set up the initial document structure
        doc.open();
        doc.write('<!DOCTYPE html><html><head></head><body style="margin:0; background-color: #ffffff;"></body></html>');
        doc.close();

        // Inject Tailwind Play CDN
        const script = doc.createElement('script');
        script.src = "https://unpkg.com/@tailwindcss/browser@4";
        script.async = true;
        doc.head.appendChild(script);
        
        // Add basic base styles if needed (though Tailwind reset handles most)
        const style = doc.createElement('style');
        style.textContent = `
            body { font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif; }
            /* Custom scrollbar to match app feel if desired, or keep native */
        `;
        doc.head.appendChild(style);

        // Set mount node
        setMountNode(doc.body);

        // Cleanup? Usually not needed for srcDoc-less iframe unless we want to clear it explicitly
    }, []);

    return (
        <iframe 
            ref={iframeRef} 
            title={title} 
            className={`w-full h-full border-0 ${className}`}
            // We don't use srcDoc to allow easier programmatic manipulation of head
        >
            {mountNode && createPortal(children, mountNode)}
        </iframe>
    );
};

export default PreviewFrame;
