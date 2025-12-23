
interface PromptEditorProps {
    prompt: string;
    setPrompt: (prompt: string) => void;
}

const PromptEditor = ({ prompt, setPrompt }: PromptEditorProps) => {
    return (
        <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl opacity-20 blur transition duration-1000 group-hover:opacity-40"></div>
            <div className="relative bg-slate-900 rounded-xl border border-slate-700/50 p-1">
                {/* Editor Header */}
                <div className="flex items-center justify-between px-4 py-2 border-b border-slate-800">
                    <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-500/20 border border-red-500/50"></div>
                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/20 border border-yellow-500/50"></div>
                        <div className="w-2.5 h-2.5 rounded-full bg-green-500/20 border border-green-500/50"></div>
                    </div>
                    <span className="text-[10px] font-bold text-slate-500 tracking-widest uppercase">Prompt Editor</span>
                </div>
                
                {/* Editor Content */}
                <div className="relative">
                    <textarea 
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        className="w-full h-48 bg-transparent text-slate-300 p-4 font-mono text-sm focus:outline-none resize-none placeholder:text-slate-600 leading-relaxed"
                        placeholder="// Describe your component here...
e.g., Create a responsive dashboard card with a chart area, a statistic value in large bold font, and a trend indicator (green arrow up or red arrow down).
properties: title, value, trend."
                    />
                     <div className="absolute bottom-3 right-4 text-[10px] text-slate-600 font-mono">
                        Markdown supported <span className="mx-2">|</span> {prompt.length} / 2000 chars
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PromptEditor;
