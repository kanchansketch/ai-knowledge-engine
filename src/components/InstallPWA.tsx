import { useEffect, useState } from 'react';
import { Download, X } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export function InstallPWA() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showInstall, setShowInstall] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    // Check if already installed
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true);
      return;
    }

    // Listen for the beforeinstallprompt event
    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setShowInstall(true);
    };

    // Track online status
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const result = await deferredPrompt.userChoice;
    if (result.outcome === 'accepted') {
      setIsInstalled(true);
      setShowInstall(false);
    }
    setDeferredPrompt(null);
  };

  const handleDismiss = () => {
    setShowInstall(false);
  };

  // Don't show if already installed or no deferred prompt
  if (isInstalled || !showInstall) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 max-w-xs font-mono">
      <div className="rounded-sm border border-[#d4d0c8] bg-[#faf9f5] shadow-lg p-3">
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className="inline-flex p-1.5 rounded-sm bg-[#3da44d]/10 text-[#3da44d]">
              <Download className="size-3.5" />
            </div>
            <div>
              <p className="text-[11px] font-medium text-[#2a2a2a]">Install App</p>
              <p className="text-[10px] text-[#6b6b6b]">Works offline</p>
            </div>
          </div>
          <button
            onClick={handleDismiss}
            className="p-0.5 text-[#b0aca0] hover:text-[#6b6b6b] transition-colors"
          >
            <X className="size-3" />
          </button>
        </div>

        {/* Online/offline status */}
        <div className="flex items-center gap-1.5 mb-2.5">
          <span
            className={`inline-block w-1.5 h-1.5 rounded-full ${
              isOnline ? 'bg-[#3da44d]' : 'bg-[#d4a017]'
            }`}
          />
          <span className="text-[10px] text-[#b0aca0]">
            {isOnline ? 'connected' : 'offline mode'}
          </span>
        </div>

        <button
          onClick={handleInstall}
          className="w-full py-1.5 rounded-sm text-[11px] font-medium bg-[#3da44d] text-white hover:bg-[#35943e] transition-colors"
        >
          Install Knowledge Engine
        </button>

        <p className="mt-1.5 text-[9px] text-[#b0aca0] text-center">
          All data stays in your browser
        </p>
      </div>
    </div>
  );
}
