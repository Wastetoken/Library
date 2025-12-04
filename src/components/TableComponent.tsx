import { FileText } from 'lucide-react';
import { INNER_WELL_STYLE } from '../constants/styles';
import ComponentWrapper from './ComponentWrapper';

const TableComponent = () => {
    const data = [
        { name: "Alpha", status: "Active", latency: "23ms" },
        { name: "Beta", status: "Idle", latency: "80ms" },
        { name: "Gamma", status: "Error", latency: "N/A" },
    ];
    
    return (
        <ComponentWrapper title="29. Data Table" description="Structured presentation of data, using clean separation and subtle volumetric hover effects." maxWidth="max-w-full">
            <div className={`overflow-x-auto rounded-[16px] ${INNER_WELL_STYLE}`}>
                <table className="min-w-full text-white/90 text-sm">
                    <thead>
                        <tr className="uppercase text-neutral-500 text-xs font-semibold border-b border-white/5">
                            <th className="py-3 px-4 text-left">Artifact Name</th>
                            <th className="py-3 px-4 text-left">Status</th>
                            <th className="py-3 px-4 text-left">Latency</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((row, index) => (
                            <tr key={index} className="hover:bg-white/5 transition-colors border-b border-white/5 last:border-b-0">
                                <td className="py-3 px-4 font-medium flex items-center gap-2">
                                    <FileText className="w-4 h-4 text-orange-400" />
                                    {row.name}
                                </td>
                                <td className={`py-3 px-4 ${row.status === 'Active' ? 'text-green-400' : row.status === 'Error' ? 'text-red-400' : 'text-neutral-400'}`}>
                                    {row.status}
                                </td>
                                <td className="py-3 px-4 font-mono text-neutral-300">
                                    {row.latency}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </ComponentWrapper>
    );
};

export default TableComponent;
