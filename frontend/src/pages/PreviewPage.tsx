import * as LucideIcons from 'lucide-react';
import { ArrowLeft } from 'lucide-react';
import React, { useCallback, useContext, useEffect, useMemo, useReducer, useRef, useState } from 'react';
import { LivePreview, LiveProvider } from 'react-live';
import { Link } from 'react-router-dom';

const PreviewPage = () => {
    const [code, setCode] = useState('');

    useEffect(() => {
        const storedCode = localStorage.getItem('previewCode');
        if (storedCode) {
            setCode(storedCode);
        }

        // Inject Tailwind Play CDN for dynamic styling support
        const script = document.createElement('script');
        script.src = "https://unpkg.com/@tailwindcss/browser@4";
        script.async = true;
        document.head.appendChild(script);

        return () => {
            if (document.head.contains(script)) {
                document.head.removeChild(script);
            }
        };
    }, []);

    const transformCode = (code: string) => {
        // 1. Extract and check lucide imports for missing icons
        const lucideImportMatch = code.match(/import\s+{([^}]+)}\s+from\s+['"]lucide-react['"]/);
        const missingIcons: string[] = [];
        
        if (lucideImportMatch) {
             const imports = lucideImportMatch[1].split(',').map(s => s.trim()).filter(Boolean);
             imports.forEach(iconName => {
                 const name = iconName.split(' as ')[0].trim();
                 // @ts-ignore
                 if (!LucideIcons[name]) {
                     missingIcons.push(name);
                 }
             });
        }

        let cleanCode = code.replace(/import\s+.*\s+from\s+['"].*['"];?\n?/g, '');
        
        // 3. Prepend fallbacks for missing icons
        if (missingIcons.length > 0) {
            const fallbackDefs = missingIcons.map(icon => 
                `const ${icon} = (props) => React.createElement('div', { ...props, style: { ...props.style, width: 24, height: 24, border: '1px dashed #64748b', borderRadius: 4, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, color: '#64748b' } }, '?');`
            ).join('\n');
            cleanCode = `${fallbackDefs}\n${cleanCode}`;
        }
        
        const inlineExportMatch = cleanCode.match(/export\s+default\s+function\s+(\w+)/);
        if (inlineExportMatch) {
            cleanCode = cleanCode.replace(/export\s+default\s+function/, 'function');
            cleanCode += `\nrender(<${inlineExportMatch[1]} />);`;
            return cleanCode;
        }

        const exportMatch = cleanCode.match(/export\s+default\s+(\w+);?/);
        if (exportMatch) {
             cleanCode = cleanCode.replace(/export\s+default\s+(\w+);?/, `render(<$1 />)`);
             return cleanCode;
        }
        
        const functionMatch = cleanCode.match(/function\s+(\w+)/g);
        if (functionMatch) {
             const lastFunction = functionMatch[functionMatch.length - 1].match(/function\s+(\w+)/);
             if (lastFunction) {
                 cleanCode += `\nrender(<${lastFunction[1]} />);`;
             }
        }
        
        return cleanCode;
    };

    const scope = { ...LucideIcons, React, useState, useEffect, useRef, useMemo, useCallback, useContext, useReducer };

    if (!code) {
        return (
            <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center">
                <p className="text-slate-400 mb-4">No component code found to preview.</p>
                <Link to="/" className="text-blue-400 hover:underline flex items-center gap-2">
                    <ArrowLeft className="w-4 h-4" /> Go back
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white flex flex-col">
            <div className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex items-center justify-between z-10 sticky top-0">
                 <div className="flex items-center gap-4">
                    <Link to="/" className="p-2 -ml-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors">
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <h1 className="text-white font-semibold">Component Preview</h1>
                 </div>
                 <div className="text-xs text-slate-500">
                    Full Page View
                 </div>
            </div>
            
            <div className="flex-1">
                 <LiveProvider 
                    code={transformCode(code)} 
                    scope={scope} 
                    noInline={true}
                >
                    <LivePreview />
                    {/* Optional: Show errors nicely if needed, or keep hidden for 'user-like' experience */}
                    {/* <LiveError className="fixed bottom-0 left-0 right-0 bg-red-500/90 text-white p-2 text-xs font-mono" /> */}
                 </LiveProvider>
            </div>
        </div>
    );
};

export default PreviewPage;
