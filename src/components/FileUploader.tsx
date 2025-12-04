import { useState } from 'react';
import { UploadCloud, Paperclip, X } from 'lucide-react';
import ComponentWrapper from './ComponentWrapper';

const FileUploader = () => {
    const [fileName, setFileName] = useState('');
    const [isHovering, setIsHovering] = useState(false);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setFileName(file.name);
        } else {
            setFileName('');
        }
    };

    return (
        <ComponentWrapper title="8. File Uploader" description="A visually engaging drag-and-drop zone for uploading files, featuring focus and active states.">
            <div
                className={`relative w-full p-6 border-2 border-dashed rounded-xl transition-all duration-300 cursor-pointer 
                    ${isHovering || fileName
                        ? 'border-orange-500/60 bg-orange-900/10'
                        : 'border-white/10 hover:border-white/20'
                    }`}
                onDragOver={() => setIsHovering(true)}
                onDragLeave={() => setIsHovering(false)}
                onDrop={() => setIsHovering(false)}
            >
                <input
                    type="file"
                    onChange={handleFileChange}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                    aria-label="File upload input"
                />
                <div className="text-center space-y-2">
                    <UploadCloud className={`w-8 h-8 mx-auto transition-colors ${fileName ? 'text-orange-400' : 'text-neutral-500'}`} />
                    <p className="text-sm font-medium text-white">
                        {fileName || (isHovering ? "Drop file here" : "Drag & drop or click to upload")}
                    </p>
                    <p className="text-xs text-neutral-500">
                        Max size 5MB (PNG, JPG, PDF)
                    </p>
                </div>
                {fileName && (
                    <div className="mt-3 flex items-center justify-between p-2 rounded-lg bg-[#2A2A2A]">
                        <span className="text-xs text-neutral-300 flex items-center gap-2">
                            <Paperclip className="w-3 h-3 text-orange-400" />
                            {fileName}
                        </span>
                        <button onClick={(e) => { e.stopPropagation(); setFileName(''); }} className="text-neutral-500 hover:text-red-400">
                            <X className="w-3 h-3" />
                        </button>
                    </div>
                )}
            </div>
        </ComponentWrapper>
    );
};

export default FileUploader;
