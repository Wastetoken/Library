import { FileText } from 'lucide-react';
import ComponentWrapper from './ComponentWrapper';

const MilTableComponent = () => {
    const data = [
        { name: "Alpha", status: "Active", latency: "23ms" },
        { name: "Beta", status: "Idle", latency: "80ms" },
        { name: "Gamma", status: "Error", latency: "N/A" },
    ];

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

    return (
        <ComponentWrapper title="Data Table (Industrial)" description="Hardware-inspired table with frame styling and terminal green text." maxWidth="max-w-full">
            <div className="w-full rounded-lg p-2" style={frameStyle}>
                <div className="rounded-md overflow-x-auto terminal-screen" style={bezelStyle}>
                    <table className="min-w-full glowing-text font-mono text-sm">
                        <thead>
                            <tr className="uppercase text-green-500/70 text-xs font-bold border-b border-green-500/20">
                                <th className="py-3 px-4 text-left tracking-widest">ARTIFACT_NAME</th>
                                <th className="py-3 px-4 text-left tracking-widest">STATUS</th>
                                <th className="py-3 px-4 text-left tracking-widest">LATENCY</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.map((row, index) => (
                                <tr key={index} className="hover:bg-green-500/10 transition-colors border-b border-green-500/10 last:border-b-0">
                                    <td className="py-3 px-4 font-bold flex items-center gap-2 uppercase tracking-wider">
                                        <FileText className="w-4 h-4 text-green-400" style={{textShadow: '0 0 5px #3f3'}} />
                                        {row.name}
                                    </td>
                                    <td className={`py-3 px-4 font-bold uppercase tracking-wider ${row.status === 'Active' ? 'glowing-text' : row.status === 'Error' ? 'text-red-400' : 'text-green-500/50'}`} style={row.status === 'Error' ? {textShadow: '0 0 5px #ef4444'} : {}}>
                                        {row.status}
                                    </td>
                                    <td className="py-3 px-4 font-bold uppercase tracking-wider">
                                        {row.latency}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </ComponentWrapper>
    );
};

export default MilTableComponent;

