import { CheckCircle2, Code2, Settings2, Wind } from 'lucide-react';
import type { Configuration } from '../App';

interface ConfigurationPanelProps {
  isOpen: boolean;
  configuration: Configuration;
  setConfiguration: (config: Configuration) => void;
  onGenerate: () => void;
  isGenerating: boolean;
}

const ConfigurationPanel = ({ isOpen, configuration, setConfiguration, onGenerate, isGenerating }: ConfigurationPanelProps) => {
    
    const updateConfig = (key: keyof Configuration, value: any) => {
        setConfiguration({ ...configuration, [key]: value });
    };

    return (
        <aside 
            className={`bg-slate-900 border-l border-slate-800 h-screen flex flex-col text-slate-300 overflow-y-auto custom-scrollbar transition-all duration-300 ease-in-out flex-shrink-0 ${
                isOpen ? 'w-80 opacity-100' : 'w-0 opacity-0 border-none'
            }`}
        >
            <div className="p-5 border-b border-slate-800">
                <div className="flex items-center gap-2 font-semibold text-white">
                    <Settings2 className="w-5 h-5" />
                    <h2>Configuration</h2>
                </div>
            </div>

            <div className="p-5 space-y-8">
                {/* Styling System */}
                <div>
                    <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Styling System</h3>
                    <div className="grid grid-cols-2 gap-3">
                        <button 
                            onClick={() => updateConfig('stylingSystem', 'tailwind')}
                            className={`relative p-3 rounded-xl border-2 flex flex-col items-center justify-center gap-2 transition-all ${
                                configuration.stylingSystem === 'tailwind' 
                                ? 'border-blue-600 bg-blue-600/10' 
                                : 'border-slate-700 bg-slate-800/30 hover:bg-slate-800'
                            }`}
                        >
                            {configuration.stylingSystem === 'tailwind' && (
                                <div className="absolute top-2 right-2 text-blue-500">
                                    <CheckCircle2 className="w-4 h-4 fill-blue-600 text-slate-900" />
                                </div>
                            )}
                            <Wind className={`w-6 h-6 ${configuration.stylingSystem === 'tailwind' ? 'text-blue-500' : 'text-slate-500'}`} />
                            <span className={`text-xs font-semibold ${configuration.stylingSystem === 'tailwind' ? 'text-blue-400' : 'text-slate-500'}`}>Tailwind CSS</span>
                        </button>

                        <button 
                            onClick={() => updateConfig('stylingSystem', 'css')}
                            className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-2 transition-all group ${
                                configuration.stylingSystem === 'css'
                                ? 'border-blue-600 bg-blue-600/10'
                                : 'border-slate-700 bg-slate-800/30 hover:bg-slate-800'
                            }`}
                        >
                             {configuration.stylingSystem === 'css' && (
                                <div className="absolute top-2 right-2 text-blue-500">
                                    <CheckCircle2 className="w-4 h-4 fill-blue-600 text-slate-900" />
                                </div>
                            )}
                             <span className={`text-lg font-bold ${configuration.stylingSystem === 'css' ? 'text-blue-400' : 'text-slate-500'} group-hover:text-slate-300`}>css</span>
                             <span className={`text-xs font-semibold ${configuration.stylingSystem === 'css' ? 'text-blue-400' : 'text-slate-500'} group-hover:text-slate-300`}>Normal CSS</span>
                        </button>
                    </div>
                </div>

                {/* Component Syntax */}
                <div>
                     <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Component Syntax</h3>
                     <div className="space-y-2">
                        <label 
                            onClick={() => updateConfig('componentSyntax', 'arrowFunction')}
                            className={`flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-all ${
                                configuration.componentSyntax === 'arrowFunction'
                                ? 'border-blue-600 bg-blue-600/5'
                                : 'border-slate-700 bg-slate-800/30 hover:bg-slate-800'
                            }`}
                        >
                            <div className="flex items-center gap-3">
                                <Code2 className={`w-4 h-4 ${configuration.componentSyntax === 'arrowFunction' ? 'text-blue-500' : 'text-slate-500'}`} />
                                <span className="text-sm font-medium text-slate-300">Arrow Function</span>
                            </div>
                            <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${configuration.componentSyntax === 'arrowFunction' ? 'border-blue-500' : 'border-slate-600'}`}>
                                {configuration.componentSyntax === 'arrowFunction' && <div className="w-2 h-2 rounded-full bg-blue-500"></div>}
                            </div>
                        </label>

                        <label 
                            onClick={() => updateConfig('componentSyntax', 'functionalComponent')}
                            className={`flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-all ${
                                configuration.componentSyntax === 'functionalComponent'
                                ? 'border-blue-600 bg-blue-600/5'
                                : 'border-slate-700 bg-slate-800/30 hover:bg-slate-800'
                            }`}
                        >
                             <div className="flex items-center gap-3">
                                <span className={`font-mono ${configuration.componentSyntax === 'functionalComponent' ? 'text-blue-500' : 'text-slate-500'}`}>Σ</span>
                                <span className="text-sm font-medium text-slate-300">Functional Component</span>
                            </div>
                             <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${configuration.componentSyntax === 'functionalComponent' ? 'border-blue-500' : 'border-slate-600'}`}>
                                {configuration.componentSyntax === 'functionalComponent' && <div className="w-2 h-2 rounded-full bg-blue-500"></div>}
                            </div>
                        </label>
                     </div>
                </div>

                 {/* Language */}
                <div>
                     <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Language</h3>
                     <div className="grid grid-cols-2 p-1 bg-slate-800 rounded-lg">
                        <button 
                            onClick={() => updateConfig('language', 'typescript')}
                            className={`flex items-center justify-between px-4 py-2 rounded-md text-xs font-medium transition-colors ${
                                configuration.language === 'typescript' 
                                ? 'bg-slate-700 text-slate-200 shadow-sm' 
                                : 'text-slate-400 hover:text-slate-200'
                            }`}
                        >
                            <span className="text-blue-400 font-mono text-[10px]">TS</span>
                            <span>TypeScript</span>
                        </button>
                        <button 
                             onClick={() => updateConfig('language', 'javascript')}
                             className={`flex items-center justify-between px-4 py-2 rounded-md text-xs font-medium transition-colors ${
                                configuration.language === 'javascript' 
                                ? 'bg-slate-700 text-slate-200 shadow-sm' 
                                : 'text-slate-400 hover:text-slate-200'
                            }`}
                        >
                            <span className="text-yellow-500 font-mono text-[10px]">{`{}`}</span>
                            <span>JavaScript</span>
                        </button>
                     </div>
                </div>

                {/* Props Definition */}
                <div>
                    <div className="flex items-center justify-between mb-3">
                         <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Props Definition</h3>
                         <span className="text-[10px] bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded border border-slate-700">Optional</span>
                    </div>
                    <input 
                        type="text" 
                        value={configuration.propsDefinition}
                        onChange={(e) => updateConfig('propsDefinition', e.target.value)}
                        placeholder="e.g. title, imageUrl, isActive" 
                        className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-3 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-mono"
                    />
                </div>
            </div>

            <div className="p-5 mt-auto mb-20 bg-gradient-to-t from-slate-900 via-slate-900 to-transparent">
                <button 
                    onClick={onGenerate}
                    disabled={isGenerating}
                    className={`w-full text-white font-medium py-3 rounded-xl shadow-lg shadow-blue-900/20 flex items-center justify-center gap-2 transition-all transform active:scale-95 ${
                        isGenerating ? 'bg-blue-600/50 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-500'
                    }`}
                >
                    <span className="text-lg">{isGenerating ? '⏳' : '✨'}</span>
                    {isGenerating ? 'Generating...' : 'Generate Component'}
                </button>
                <p className="text-center text-[10px] text-slate-500 mt-2">Generates code in ~5 seconds</p>
            </div>
        </aside>
    );
};

export default ConfigurationPanel;
