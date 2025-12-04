import { useState } from 'react';
import { GitBranch, Layout, Component, FileText, Maximize, Home, Sliders, ChevronDown } from 'lucide-react';
import ComponentWrapper from './ComponentWrapper';
import { INNER_WELL_STYLE } from '../constants/styles';

const TreeViewControl = () => {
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

    const Node = ({ node }: { node: any }) => {
        const isExpanded = expanded.includes(node.id);
        const hasChildren = node.children && node.children.length > 0;
        const Icon = node.icon;

        return (
            <div>
                <div
                    onClick={() => hasChildren && toggleExpand(node.id)}
                    className={`flex items-center gap-2 py-1 px-2 rounded-lg cursor-pointer transition-colors text-sm ${hasChildren ? 'hover:bg-white/10' : 'hover:text-orange-400'}`}
                >
                    {hasChildren && <ChevronDown className={`w-3 h-3 text-neutral-500 transition-transform ${isExpanded ? 'rotate-0' : '-rotate-90'}`} />}
                    {!hasChildren && <div className="w-3 h-3"></div>} {/* Spacer */}
                    <Icon className="w-4 h-4 text-orange-400/80" />
                    <span className="text-white/90">{node.name}</span>
                </div>
                {hasChildren && isExpanded && (
                    <div className="ml-5 border-l border-white/5">
                        {node.children.map((child: any) => <Node key={child.id} node={child} />)}
                    </div>
                )}
            </div>
        );
    };

    return (
        <ComponentWrapper title="17. Tree View" description="A hierarchical list structure used for file systems, sitemaps, or deeply nested configuration.">
            <div className={`p-4 rounded-xl ${INNER_WELL_STYLE}`}>
                <Node node={data} />
            </div>
        </ComponentWrapper>
    );
};

export default TreeViewControl;
