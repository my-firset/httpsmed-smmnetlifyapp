import React from 'react';
import { ChevronLeft } from 'lucide-react';

interface SettingsCardProps {
  icon: React.ElementType;
  title: string;
  description: string;
  tag?: string;
  tagColor?: string;
  action?: () => void;
  children?: React.ReactNode;
}

const SettingsCard: React.FC<SettingsCardProps> = ({ icon: Icon, title, description, tag, tagColor = 'bg-green-500/20 text-green-400', action, children }) => {
  const CardContent = (
    <>
      <div className="flex items-start gap-4">
        <div className="bg-border/50 p-3 rounded-lg">
          <Icon className="w-6 h-6 text-primary" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h3 className="font-bold text-text">{title}</h3>
            {tag && (
              <span className={`px-2 py-0.5 text-xs font-semibold rounded-full ${tagColor}`}>
                {tag}
              </span>
            )}
          </div>
          <p className="text-sm text-text-dim mt-1">{description}</p>
        </div>
        {action && !children && (
          <div className="flex items-center">
            <ChevronLeft className="w-5 h-5 text-text-dim" />
          </div>
        )}
      </div>
      {children && <div className="mt-4 pl-16">{children}</div>}
    </>
  );

  if (action && !children) {
    return (
      <button onClick={action} className="w-full text-right p-4 rounded-lg hover:bg-border/30 transition-colors">
        {CardContent}
      </button>
    );
  }

  return (
    <div className="p-4 rounded-lg">
      {CardContent}
    </div>
  );
};

export default SettingsCard;
