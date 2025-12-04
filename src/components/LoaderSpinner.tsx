import { Loader2 } from 'lucide-react';
import ComponentWrapper from './ComponentWrapper';

const LoaderSpinner = () => (
    <ComponentWrapper title="20. Loader/Spinner" description="A simple, non-intrusive indicator signaling that content or data is actively loading.">
        <div className="flex flex-col items-center justify-center space-y-4">
            <Loader2 className="w-10 h-10 text-orange-400 animate-spin" strokeWidth={3} />
            <p className="text-neutral-400 text-sm">Awaiting System Response...</p>
        </div>
    </ComponentWrapper>
);

export default LoaderSpinner;
