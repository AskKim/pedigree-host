/**
 * @license
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * PART 1 — FOR HUMANS: The shared app shell toolkit (dialogs, page headers, print preview,
 * file downloads, and route checks) handed once to every pedigree plugin screen.
 * PART 2 — FOR AI / DEVELOPERS:
 *
 * Host UI context exported as `@askkim/pedigree-host/ui`. The host app mounts
 * `<PedigreeHostUiProvider value={...}>` once at its route wrapper so extracted plugin screens
 * call `usePedigreeHostUi()` instead of importing host components (`DialogShell`, `HubPageHeader`,
 * `PrintPreviewModal`, `downloadTextFile`) or passing per-screen `render*` slot props.
 */

import {
  createContext,
  useContext,
  type ComponentType,
  type ReactNode,
  type RefObject,
} from 'react';
import type { LucideIcon } from 'lucide-react';

export interface PedigreeHostDialogShellProps {
  dialogRef?: RefObject<HTMLDivElement | null>;
  className: string;
  ariaLabel?: string;
  ariaLabelledBy?: string;
  onBackdropDismiss?: () => void;
  tabIndex?: number | null;
  children: ReactNode;
}

export interface PedigreeHostHubPageHeaderProps {
  icon: LucideIcon;
  title: ReactNode;
  description: ReactNode;
  onBack: () => void;
  descriptionClassName?: string;
  backTextClassName?: string;
  backLabel?: string;
}

export interface PedigreeHostPrintPreviewModalProps {
  title: string;
  filename: string;
  htmlContent: string;
  headerNotice?: ReactNode;
  extraToolbarContent?: ReactNode;
  mailtoUrl?: string;
  plainTextSummary?: string;
  moduleBadgeId?: string;
  onDownloadPdf?: () => Promise<void>;
  onClose: () => void;
}

export interface PedigreeHostUiValue {
  DialogShell: ComponentType<PedigreeHostDialogShellProps>;
  HubPageHeader: ComponentType<PedigreeHostHubPageHeaderProps>;
  PrintPreviewModal: ComponentType<PedigreeHostPrintPreviewModalProps>;
  downloadTextFile: (
    filename: string,
    content: string,
    mimeType: string
  ) => Promise<void> | void;
  isAppRouteEnabled?: (route: string) => boolean;
}

const PedigreeHostUiContext = createContext<PedigreeHostUiValue | null>(null);

export interface PedigreeHostUiProviderProps {
  value: PedigreeHostUiValue;
  children: ReactNode;
}

export function PedigreeHostUiProvider({
  value,
  children,
}: PedigreeHostUiProviderProps) {
  return (
    <PedigreeHostUiContext.Provider value={value}>
      {children}
    </PedigreeHostUiContext.Provider>
  );
}

/**
 * Reads the shared host UI contract supplied by `<PedigreeHostUiProvider>`.
 * Throws a descriptive error if a plugin screen is mounted outside a host provider.
 */
export function usePedigreeHostUi(): PedigreeHostUiValue {
  const value = useContext(PedigreeHostUiContext);
  if (!value) {
    throw new Error(
      'usePedigreeHostUi() must be used inside <PedigreeHostUiProvider>.'
    );
  }
  return value;
}

/** Optional-safe accessor for standalone tests or partial preview harnesses. */
export function useOptionalPedigreeHostUi(): PedigreeHostUiValue | null {
  return useContext(PedigreeHostUiContext);
}
