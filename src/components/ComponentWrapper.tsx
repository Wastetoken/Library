import { CARD_STYLE } from '../constants/styles';

interface ComponentWrapperProps {
  title: string;
  description: string;
  children: React.ReactNode;
  maxWidth?: string;
}

const ComponentWrapper = ({
  title,
  description,
  children,
  maxWidth = 'max-w-5xl',
}: ComponentWrapperProps) => (
  <div className="mb-24">
    <div className="flex items-center justify-center mb-10">
      <h1 className="text-6xl font-extrabold text-white tracking-tight leading-tight uppercase text-center" style={{ fontFamily: '"Foldit", sans-serif', fontWeight: 700 }}>
        {title}
      </h1>
    </div>
    <p className="text-neutral-300 text-2xl leading-relaxed mb-12 max-w-5xl">
      {description}
    </p>
    <div className={`p-8 text-base space-y-6 ${CARD_STYLE} ${maxWidth}`}>
      {children}
    </div>
  </div>
);

export default ComponentWrapper;
