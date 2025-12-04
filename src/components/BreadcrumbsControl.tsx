import { Home, FileText, Maximize, Eye, ChevronRight } from 'lucide-react';
import ComponentWrapper from './ComponentWrapper';

const BreadcrumbsControl = () => {
    const path = [
        { name: 'Home', icon: Home, link: '#' },
        { name: 'Artifacts', icon: FileText, link: '#' },
        { name: 'Project Alpha', icon: Maximize, link: '#' },
        { name: 'Data View', icon: Eye, link: '#' },
    ];

    return (
        <ComponentWrapper title="13. Breadcrumbs" description="Hierarchical navigation to indicate the user's location within the application structure.">
            <nav className="flex items-center space-x-2 text-sm">
                {path.map((item, index) => (
                    <div key={item.name} className="flex items-center">
                        <a
                            href={item.link}
                            className={`flex items-center gap-1.5 p-2 rounded-lg transition-colors 
                                ${index === path.length - 1
                                    ? 'text-white font-bold'
                                    : 'text-neutral-400 hover:text-orange-400'
                                }`}
                        >
                            <item.icon className="w-4 h-4" />
                            {item.name}
                        </a>
                        {index < path.length - 1 && (
                            <ChevronRight className="w-4 h-4 text-neutral-600" />
                        )}
                    </div>
                ))}
            </nav>
        </ComponentWrapper>
    );
};

export default BreadcrumbsControl;
