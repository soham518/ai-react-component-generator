import * as LucideIcons from 'lucide-react';
import { Check, Code, Copy, ExternalLink, Play } from 'lucide-react';
import React, { useCallback, useContext, useEffect, useMemo, useReducer, useRef, useState } from 'react';
import { LiveError, LivePreview, LiveProvider } from 'react-live';
import PreviewFrame from './PreviewFrame';

interface OutputDisplayProps {
    generatedCode: string;
}

const OutputDisplay = ({ generatedCode }: OutputDisplayProps) => {
    const [activeTab, setActiveTab] = useState<'code' | 'preview'>('code');
    const [isCopied, setIsCopied] = useState(false);
    const [editableCode, setEditableCode] = useState(generatedCode);

    useEffect(() => {
        setEditableCode(generatedCode || `// Generated component will appear here...`);
    }, [generatedCode]);

    const handleCopy = async () => {
        if (!editableCode) return;
        try {
            await navigator.clipboard.writeText(editableCode);
            setIsCopied(true);
            setTimeout(() => setIsCopied(false), 2000);
        } catch (err) {
            console.error('Failed to copy text: ', err);
        }
    };

    const handleCodeChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setEditableCode(e.target.value);
    };

    // Transform code for react-live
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

        // 2. Remove imports
        let cleanCode = code.replace(/import\s+.*\s+from\s+['"].*['"];?\n?/g, '');
        
        // 3. Prepend fallbacks for missing icons
        if (missingIcons.length > 0) {
            const fallbackDefs = missingIcons.map(icon => 
                `const ${icon} = (props) => React.createElement('div', { ...props, style: { ...props.style, width: 24, height: 24, border: '1px dashed #64748b', borderRadius: 4, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, color: '#64748b' } }, '?');`
            ).join('\n');
            cleanCode = `${fallbackDefs}\n${cleanCode}`;
        }

        // Handle "export default function ComponentName..." -> "function ComponentName..." and render
        const inlineExportMatch = cleanCode.match(/export\s+default\s+function\s+(\w+)/);
        if (inlineExportMatch) {
            cleanCode = cleanCode.replace(/export\s+default\s+function/, 'function');
            cleanCode += `\nrender(<${inlineExportMatch[1]} />);`;
            return cleanCode;
        }

        // Handle "export default ComponentName" -> render(<ComponentName />)
        const exportMatch = cleanCode.match(/export\s+default\s+(\w+);?/);
        if (exportMatch) {
            cleanCode = cleanCode.replace(/export\s+default\s+(\w+);?/, `render(<$1 />)`);
            return cleanCode;
        }
        
        // Fallback: if no export default found but function exists, try to find the last function and render it
        // This is a naive heuristic but better than failing
        const functionMatch = cleanCode.match(/function\s+(\w+)/g);
        if (functionMatch) {
            const lastFunction = functionMatch[functionMatch.length - 1].match(/function\s+(\w+)/);
            if (lastFunction) {
                cleanCode += `\nrender(<${lastFunction[1]} />);`;
            }
        }
        
        return cleanCode;
    };

    const scope = { ...LucideIcons, React, useState, useEffect, useRef, useMemo, useCallback, useContext, useReducer }; // Enhanced scope

    const handleOpenInNewTab = () => {
        if (!editableCode) return;
        localStorage.setItem('previewCode', editableCode);
        window.open('/preview', '_blank');
    };

    return (
        <div className="flex flex-col h-full">
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                    <div className="px-2 py-1 bg-blue-500/10 border border-blue-500/20 rounded text-blue-400">
                        {activeTab === 'code' ? <Code className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    </div>
                    <h2 className="font-semibold text-white">Generated Output</h2>
                </div>
                
                <div className="flex items-center gap-2">
                    <button 
                        onClick={handleOpenInNewTab}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
                        title="Open in new tab (Recommended for best styling)"
                    >
                        <ExternalLink className="w-3.5 h-3.5" />
                        Open in New Tab
                    </button>
                     <button 
                        onClick={handleCopy}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
                    >
                        {isCopied ? <Check className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5" />}
                        {isCopied ? 'Copied!' : 'Copy Code'}
                    </button>
                    <button 
                        onClick={() => setActiveTab(activeTab === 'code' ? 'preview' : 'code')}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors ${
                            activeTab === 'preview' 
                            ? 'bg-blue-600 border-blue-500 text-white' 
                            : 'bg-slate-800 border-slate-700 text-slate-300 hover:text-white hover:bg-slate-700'
                        }`}
                    >
                        {activeTab === 'code' ? <Play className="w-3.5 h-3.5" /> : <Code className="w-3.5 h-3.5" />}
                        {activeTab === 'code' ? 'Preview' : 'Show Code'}
                    </button>
                </div>
            </div>

            <div className="flex-1 bg-slate-950 rounded-xl border border-slate-800 overflow-hidden flex flex-col relative">
                {activeTab === 'code' ? (
                    <div className="flex-1 flex flex-col">
                        <textarea
                            value={editableCode}
                            onChange={handleCodeChange}
                            spellCheck={false}
                            className="flex-1 p-4 bg-transparent text-slate-300 font-mono text-xs leading-relaxed resize-none outline-none custom-scrollbar w-full h-full"
                            placeholder="// Generated component will appear here..."
                        />
                    </div>
                ) : (
                    <div className="flex-1 bg-slate-100 flex flex-col overflow-hidden">
                         <LiveProvider 
                            code={transformCode(editableCode)} 
                            scope={scope} 
                            noInline={true}
                        >
                            <PreviewFrame className="w-full h-full">
                                <LivePreview />
                            </PreviewFrame>
                            <div className="absolute bottom-0 left-0 right-0 bg-red-500/10 border-t border-red-500/20 p-2 pointer-events-none z-10">
                                <LiveError className="text-red-400 text-xs font-mono" />
                            </div>
                         </LiveProvider>
                    </div>
                )}
            </div>
        </div>
    );
};

export default OutputDisplay;
