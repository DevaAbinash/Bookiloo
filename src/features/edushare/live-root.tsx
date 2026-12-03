import type { ReactNode } from 'react';
import { LiveProvider,LiveShell } from './live';
export function BookilooRoot({children}:{children:ReactNode}){return <LiveProvider><LiveShell>{children}</LiveShell></LiveProvider>}
