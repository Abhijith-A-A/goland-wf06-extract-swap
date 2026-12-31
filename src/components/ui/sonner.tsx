import {
  CircleCheckIcon,
  InfoIcon,
  Loader2Icon,
  OctagonXIcon,
  TriangleAlertIcon,
} from 'lucide-react';
import { Toaster as Sonner, type ToasterProps } from 'sonner';

const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner
      theme="light"
      className="toaster group"
      icons={{
        success: <CircleCheckIcon className="size-4 text-[#35502f]" />,
        info: <InfoIcon className="size-4 text-[#c98229]" />,
        warning: <TriangleAlertIcon className="size-4 text-[#c98229]" />,
        error: <OctagonXIcon className="size-4 text-[#a13524]" />,
        loading: <Loader2Icon className="size-4 animate-spin" />,
      }}
      style={
        {
          '--normal-bg': '#fbf6ee',
          '--normal-text': '#231c17',
          '--normal-border': '#cbb99e',
          '--border-radius': '14px',
        } as React.CSSProperties
      }
      {...props}
    />
  );
};

export { Toaster };
