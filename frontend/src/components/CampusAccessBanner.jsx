import { ShieldCheck, Lock } from 'lucide-react';
import { useCampus } from '../context/useCampus';

/**
 * Informs visitors when they are browsing a university they are not verified on.
 * Anyone can browse all campuses, while buying, selling, and posting wanted
 * requests require verification within that same campus.
 */
export default function CampusAccessBanner({ campusAccess, className = '' }) {
  const { campus } = useCampus();
  if (!campusAccess) return null;

  const { isLoggedIn, isSameCampus, userCampus, onSwitchToMyCampus, onVerifyCampus } = campusAccess;
  if (isSameCampus) return null;

  return (
    <div
      className={`rounded-2xl border px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs ${
        isLoggedIn
          ? 'bg-amber-50 border-amber-200 text-amber-950'
          : 'bg-blue-50 border-blue-200 text-blue-950'
      } ${className}`}
    >
      <div className="flex items-start sm:items-center gap-2.5">
        {isLoggedIn ? (
          <Lock className="w-4 h-4 text-amber-700 shrink-0 mt-0.5 sm:mt-0" />
        ) : (
          <ShieldCheck className="w-4 h-4 text-blue-700 shrink-0 mt-0.5 sm:mt-0" />
        )}
        <div>
          {isLoggedIn ? (
            <>
              <strong>Browsing {campus.name} (Read-only):</strong> You are verified at{' '}
              <strong>{userCampus?.name || userCampus?.short}</strong>. You can view all listings here, while buying, selling, and posting wanted requests are restricted to your verified campus.
            </>
          ) : (
            <>
              <strong>Browsing {campus.name}:</strong> Anyone can view items across every university. Verify with your{' '}
              <strong>@{campus.domain}</strong> email to buy, sell, or post wanted requests.
            </>
          )}
        </div>
      </div>
      <div className="flex items-center gap-2 shrink-0">
        {isLoggedIn ? (
          <button
            type="button"
            onClick={onSwitchToMyCampus}
            className="px-3 py-1.5 rounded-lg bg-amber-900 hover:bg-amber-800 text-white font-bold cursor-pointer whitespace-nowrap"
          >
            Switch to {userCampus?.short || 'my campus'}
          </button>
        ) : (
          <button
            type="button"
            onClick={onVerifyCampus}
            className="px-3 py-1.5 rounded-lg bg-blue-900 hover:bg-blue-800 text-white font-bold cursor-pointer whitespace-nowrap"
          >
            Verify @{campus.domain}
          </button>
        )}
      </div>
    </div>
  );
}
