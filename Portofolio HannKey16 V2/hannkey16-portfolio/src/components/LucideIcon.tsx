/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import * as Icons from 'lucide-react';

interface LucideIconProps extends React.ComponentPropsWithoutRef<'svg'> {
  name: string;
  className?: string;
  size?: number | string;
}

export default function LucideIcon({ name, className = '', size = 20, ...props }: LucideIconProps) {
  // Safe lookup with fallback
  const IconComponent = (Icons as Record<string, React.ComponentType<{ className?: string; size?: number | string }>>)[name];
  
  if (!IconComponent) {
    // Return a default icon like Code or Terminal if the requested one is missing
    const Fallback = Icons.Code;
    return <Fallback className={className} size={size} {...props} />;
  }
  
  return <IconComponent className={className} size={size} {...props} />;
}
