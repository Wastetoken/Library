import { useState } from 'react';
import { GitBranch, Layout, Component, FileText, Maximize, Home, Sliders, ChevronDown } from 'lucide-react';
import ComponentWrapper from './ComponentWrapper';

const MilTreeViewControl = () => {
    const [expanded, setExpanded] = useState(['root']);
    const toggleExpand = (id: string) => {
        setExpanded(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
    };

    const data = {
        id: 'root', name: 'Project Saturn', icon: GitBranch, children: [
            {
                id: 'src', name: 'src', icon: Layout, children: [
                    {
                        id: 'components', name: 'components', icon: Component, children: [
                            { id: 'button', name: 'Button.jsx', icon: FileText },
                            { id: 'modal', name: 'Modal.jsx', icon: Maximize },
                        ]
                    },
                    {
                        id: 'pages', name: 'pages', icon: FileText, children: [
                            { id: 'dashboard', name: 'Dashboard.jsx', icon: Home },
                        ]
                    },
                ]
            },
            { id: 'config', name: 'config.json', icon: Sliders },
        ]
    };

    const frameStyle = {
        background: 'linear-gradient(145deg, #2e3135, #1a1c1e)',
        boxShadow: `
            inset 0 2px 3px rgba(255, 255, 255, 0.05),
            inset 0 -2px 5px rgba(0, 0, 0, 0.8),
            0 10px 20px rgba(0, 0, 0, 0.6),
            0 5px 10px rgba(0, 0, 0, 0.4)
        `,
        borderTop: '1px solid rgba(255, 255, 255, 0.1)',
        borderLeft: '1px solid rgba(255, 255, 255, 0.08)',
        borderRight: '1px solid rgba(0, 0, 0, 0.5)',
        borderBottom: '1px solid rgba(0, 0, 0, 0.6)',
    };

    const bezelStyle = {
        background: 'linear-gradient(to bottom, #222, #111)',
        boxShadow: 'inset 0 3px 6px rgba(0,0,0,0.7), 0 1px 1px rgba(255,255,255,0.05)',
    };

    const Node = ({ node }: { node: any }) => {
        const isExpanded = expanded.includes(node.id);
        const hasChildren = node.children && node.children.length > 0;
        const Icon = node.icon;

        return (
            <div>
                <div
                    onClick={() => hasChildren && toggleExpand(node.id)}
                    className={`flex items-center gap-2 py-1 px-2 rounded-md cursor-pointer transition-colors text-sm font-mono uppercase tracking-wider ${hasChildren ? 'hover:bg-green-500/10' : 'hover:text-green-400'}`}
                >
                    {hasChildren && <ChevronDown className={`w-3 h-3 text-green-500/50 transition-transform ${isExpanded ? 'rotate-0' : '-rotate-90'}`} />}
                    {!hasChildren && <div className="w-3 h-3"></div>}
                    <Icon className="w-4 h-4 text-green-400" style={{textShadow: '0 0 5px #3f3'}} />
                    <span className="glowing-text">{node.name.toUpperCase()}</span>
                </div>
                {hasChildren && isExpanded && (
                    <div className="ml-5 border-l border-green-500/20">
                        {node.children.map((child: any) => <Node key={child.id} node={child} />)}
                    </div>
                )}
            </div>
        );
    };

    return (
        <ComponentWrapper title="Tree View (Industrial)" description="Hardware-inspired tree view with frame styling and terminal green text.">
            <div className="w-full rounded-lg p-2" style={frameStyle}>
                <div className="rounded-md p-4 terminal-screen" style={bezelStyle}>
                    <Node node={data} />
                </div>
            </div>
        </ComponentWrapper>
    );
};

export default MilTreeViewControl;


