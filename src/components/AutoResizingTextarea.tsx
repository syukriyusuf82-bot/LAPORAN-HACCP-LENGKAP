import React, { useRef, useEffect } from 'react';

interface Props extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  className?: string;
  placeholder?: string;
}

export function AutoResizingTextarea({ value, onChange, className = '', ...props }: Props) {
  const ref = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (ref.current) {
      ref.current.style.height = 'auto';
      ref.current.style.height = ref.current.scrollHeight + 'px';
    }
  }, [value]);

  return (
    <textarea
      ref={ref}
      value={value}
      onChange={onChange}
      className={`resize-none overflow-hidden bg-transparent outline-none focus:ring-2 focus:ring-blue-200 rounded p-1 transition-shadow print:p-0 print:resize-none w-full ${className}`}
      rows={1}
      {...props}
    />
  );
}
