import { PanelLeft, PanelRight } from 'lucide-react';
import { useState } from 'react';
import ConfigurationPanel from './components/ConfigurationPanel';
import OutputDisplay from './components/OutputDisplay';
import PromptEditor from './components/PromptEditor';
import Sidebar from './components/Sidebar';

export interface Configuration {
    stylingSystem: 'tailwind' | 'css';
    componentSyntax: 'arrowFunction' | 'functionalComponent';
    language: 'typescript' | 'javascript';
    propsDefinition: string;
}

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isConfigOpen, setIsConfigOpen] = useState(true);

  const [generatedCode, setGeneratedCode] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  // Lifted state
  const [prompt, setPrompt] = useState('');
  const [configuration, setConfiguration] = useState<Configuration>({
      stylingSystem: 'tailwind',
      componentSyntax: 'arrowFunction',
      language: 'typescript',
      propsDefinition: '',
  });

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
        const response = await fetch('http://localhost:3000/generate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                prompt,
                configuration,
            }),
        });

        if (!response.ok) {
            throw new Error('Failed to generate component');
        }

        const data = await response.json();
        setGeneratedCode(data.code);
    } catch (error) {
        console.error('Error generating component:', error);
        // Ideally show a toast/error message here
    } finally {
        setIsGenerating(false);
    }
  };

  return (
    <div className="flex h-screen bg-slate-950 text-slate-300 overflow-hidden font-sans selection:bg-blue-500/30 selection:text-white">
      {/* Sidebar */}
      <Sidebar isOpen={isSidebarOpen} />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 transition-all duration-300 ease-in-out">
        {/* Header (User/Context) */}
        <header className="h-16 border-b border-slate-800 flex items-center justify-between px-4 bg-slate-950/50 backdrop-blur-xl z-10 sticky top-0">
            <div className="flex items-center gap-4">
               {/* Left Toggle */}
                <button 
                  onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                  className={`p-2 rounded-lg hover:bg-slate-800 transition-colors ${!isSidebarOpen ? 'text-blue-400 bg-blue-500/10' : 'text-slate-400'}`}
                  title={isSidebarOpen ? "Close Sidebar" : "Open Sidebar"}
                >
                    <PanelLeft className="w-5 h-5" />
                </button>

                <h1 className="text-xl font-bold text-white flex items-center gap-2">
                    <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">React Component Generator</span>
                </h1>
            </div>
            
            <div className="flex items-center gap-4">
                 <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-800 rounded-lg text-xs font-medium text-slate-400 border border-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                    v2.0 Model
                 </div>
                  
                  {/* Right Toggle */}
                 <button 
                  onClick={() => setIsConfigOpen(!isConfigOpen)}
                  className={`p-2 rounded-lg hover:bg-slate-800 transition-colors ${!isConfigOpen ? 'text-blue-400 bg-blue-500/10' : 'text-slate-400'}`}
                  title={isConfigOpen ? "Close Settings" : "Open Settings"}
                >
                    <PanelRight className="w-5 h-5" />
                </button>

                 <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-purple-600 p-[1px]">
                    <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center text-xs font-bold text-white">
                        US
                    </div>
                 </div>
            </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-2">
            <div className="max-w-5xl mx-auto space-y-6 pt-6 px-6 pb-20">
                
                {/* Intro Section */}
                <div className="space-y-2">
                     <h2 className="text-3xl font-bold text-white tracking-tight">Create New Component</h2>
                     <p className="text-slate-400 text-lg max-w-2xl">
                        Describe your UI requirements, logic, and structure in natural language.
                     </p>
                </div>

                {/* Prompt Editor */}
                <PromptEditor prompt={prompt} setPrompt={setPrompt} />

                {/* Generated Output */}
                <div className="space-y-4">
                     <div className="flex items-center gap-2 text-white font-semibold pt-4 border-t border-slate-800/50">
                        <div className="p-1 rounded bg-blue-500/20 text-blue-400">
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                            </svg>
                        </div>
                        <h3>Generated Output</h3>
                     </div>
                     <div className="h-[600px]">
                         <OutputDisplay generatedCode={generatedCode} />
                     </div>
                </div>

            </div>
        </div>
      </main>

      {/* Configuration Panel */}
      <ConfigurationPanel 
        isOpen={isConfigOpen} 
        configuration={configuration}
        setConfiguration={setConfiguration}
        onGenerate={handleGenerate}
        isGenerating={isGenerating}
      />
    </div>
  );
}

export default App;
