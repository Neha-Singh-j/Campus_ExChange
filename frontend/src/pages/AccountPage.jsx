import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ShieldCheck,
  Pencil,
  Trash2,
  Loader2,
  MapPin,
  Plus,
  Heart,
  CheckCircle2,
  MessageSquare,
  Package,
  Clock,
} from 'lucide-react';
import api from '../services/api';
import { useCampus } from '../context/useCampus';
import { formatMoney, initialsOf } from '../utils/format';

const STATUS_STYLE = {
  available: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  reserved: 'bg-amber-50 text-amber-800 border-amber-200',
  sold: 'bg-slate-100 text-slate-600 border-slate-200',
};
const WANTED_STATUS_STYLE = {
  open: { label: 'Active', cls: 'bg-blue-50 text-blue-800 border-blue-200' },
  fulfilled: { label: 'Completed', cls: 'bg-emerald-50 text-emerald-800 border-emerald-200' },
  closed: { label: 'Done / Closed', cls: 'bg-slate-100 text-slate-600 border-slate-200' },
};
const YEARS = ['1st Year', '2nd Year', '3rd Year', '4th Year', '5th Year', 'Postgraduate', 'Alumni'];
const INPUT = 'w-full px-3 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-600 focus:outline-hidden text-slate-900 text-sm bg-white';

export default function AccountPage({
  user,
  userCampus,
  onUserUpdated,
  onEditListing,
  onPostItem,
  onOpenWantedModal,
  onListingsChanged,
  onToggleWishlist,
  onMakeOffer,
  onSetWantedStatus,
  onDeleteWanted,
  onToast,
  refreshKey,
}) {
  const { campus, campuses } = useCampus();
  const verifiedCampus = useMemo(
    () => campuses.find((c) => c.id === user.campusId) || userCampus || campus,
    [campuses, user.campusId, userCampus, campus]
  );
  const money = (n) => formatMoney(n, verifiedCampus.currency || campus.currency);

  const [section, setSection] = useState('all'); // 'all' | 'listings' | 'wishlist' | 'wanted'
  const [listingFilter, setListingFilter] = useState('all'); // 'all' | 'available' | 'reserved' | 'sold'
  const [wantedFilter, setWantedFilter] = useState('all'); // 'all' | 'open' | 'done'

  const [profile, setProfile] = useState({ name: user.name, department: user.department || '', year: user.year || '' });
  const [saving, setSaving] = useState(false);
  const [profileError, setProfileError] = useState('');

  const [mine, setMine] = useState(null);
  const [wishlist, setWishlist] = useState(null);
  const [myWanted, setMyWanted] = useState(null);
  const [loadError, setLoadError] = useState('');
  const [busyId, setBusyId] = useState(null);
  const [offersFor, setOffersFor] = useState(null);

  const loadProfileData = useCallback(async () => {
    try {
      const [listingsRes, wishlistRes, wantedRes] = await Promise.all([
        api.getMyListings(),
        api.getWishlist(),
        api.getMyWanted(),
      ]);
      setMine(listingsRes.data);
      setWishlist(wishlistRes.data);
      setMyWanted(wantedRes.data);
      setLoadError('');
    } catch (err) {
      setLoadError(err.message);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- fetch-on-mount; state is set after the await
    loadProfileData();
  }, [loadProfileData, refreshKey]);

  const saveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    setProfileError('');
    try {
      const res = await api.updateMe(profile);
      onUserUpdated(res.user);
      onToast('Profile updated.');
    } catch (err) {
      setProfileError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const changeStatus = async (listing, status) => {
    setBusyId(listing.id);
    try {
      await api.setListingStatus(listing.id, status);
      onToast(status === 'sold' ? 'Marked as sold.' : status === 'reserved' ? 'Item reserved.' : 'Item is available again.');
      await loadProfileData();
      onListingsChanged();
    } catch (err) {
      onToast(err.message);
    } finally {
      setBusyId(null);
    }
  };

  const removeListing = async (listing) => {
    if (!window.confirm(`Delete "${listing.title}"? This also cancels any offers on it.`)) return;
    setBusyId(listing.id);
    try {
      await api.deleteListing(listing.id);
      onToast('Listing deleted.');
      await loadProfileData();
      onListingsChanged();
    } catch (err) {
      onToast(err.message);
    } finally {
      setBusyId(null);
    }
  };

  const unlikeItem = async (id) => {
    setWishlist((prev) => prev?.filter((item) => item.id !== id) ?? prev);
    await onToggleWishlist(id, false);
  };

  const viewWantedOffers = async (req) => {
    setOffersFor({ request: req, offers: null, error: '' });
    try {
      const res = await api.getWantedOffers(req.id);
      setOffersFor({ request: req, offers: res.data, error: '' });
    } catch (err) {
      setOffersFor({ request: req, offers: [], error: err.message });
    }
  };

  const filteredListings = useMemo(() => {
    if (!mine) return [];
    if (listingFilter === 'all') return mine;
    return mine.filter((l) => l.status === listingFilter);
  }, [mine, listingFilter]);

  const filteredWanted = useMemo(() => {
    if (!myWanted) return [];
    if (wantedFilter === 'open') return myWanted.filter((w) => w.status === 'open');
    if (wantedFilter === 'done') return myWanted.filter((w) => w.status === 'fulfilled' || w.status === 'closed');
    return myWanted;
  }, [myWanted, wantedFilter]);

  const activeWantedCount = myWanted ? myWanted.filter((w) => w.status === 'open').length : 0;
  const doneWantedCount = myWanted ? myWanted.filter((w) => w.status !== 'open').length : 0;
  const activeListingsCount = mine ? mine.filter((l) => l.status === 'available').length : 0;
  const soldListingsCount = mine ? mine.filter((l) => l.status === 'sold').length : 0;

  const sectionBtn = (id, label, count) => (
    <button
      key={id}
      type="button"
      onClick={() => setSection(id)}
      className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition-all ${
        section === id ? 'bg-blue-900 text-white shadow-xs' : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
      }`}
    >
      {label}
      {count !== undefined && (
        <span className={`ml-1.5 px-1.5 py-0.5 rounded-full text-[10px] ${section === id ? 'bg-blue-800 text-blue-100' : 'bg-slate-100 text-slate-600'}`}>
          {count}
        </span>
      )}
    </button>
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Header & Quick Stats */}
      <div className="bg-gradient-to-r from-blue-950 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-white/15 border border-white/25 text-white text-xl font-black flex items-center justify-center shrink-0">
              {initialsOf(user.name)}
            </div>
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">{user.name}</h1>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                  <ShieldCheck className="w-3.5 h-3.5" /> Verified • {verifiedCampus.short}
                </span>
              </div>
              <p className="text-xs text-slate-300 truncate">
                {user.email}
                {user.department ? ` · ${user.department}` : ''}
                {user.year ? ` · ${user.year}` : ''}
              </p>
              <p className="text-[11px] text-blue-200">{verifiedCampus.name}</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setSection('listings')}
              className="bg-white/10 hover:bg-white/15 border border-white/15 rounded-2xl px-4 py-3 text-left cursor-pointer transition-colors"
            >
              <div className="text-2xl font-black">{mine?.length ?? 0}</div>
              <div className="text-[10px] uppercase tracking-wider text-slate-300 font-bold">My Listings</div>
              <div className="text-[10px] text-emerald-300 font-semibold mt-0.5">{activeListingsCount} active · {soldListingsCount} sold</div>
            </button>
            <button
              type="button"
              onClick={() => setSection('wishlist')}
              className="bg-white/10 hover:bg-white/15 border border-white/15 rounded-2xl px-4 py-3 text-left cursor-pointer transition-colors"
            >
              <div className="text-2xl font-black">{wishlist?.length ?? 0}</div>
              <div className="text-[10px] uppercase tracking-wider text-slate-300 font-bold">Liked Items</div>
              <div className="text-[10px] text-rose-300 font-semibold mt-0.5">Saved wishlist</div>
            </button>
            <button
              type="button"
              onClick={() => setSection('wanted')}
              className="bg-white/10 hover:bg-white/15 border border-white/15 rounded-2xl px-4 py-3 text-left cursor-pointer transition-colors"
            >
              <div className="text-2xl font-black">{myWanted?.length ?? 0}</div>
              <div className="text-[10px] uppercase tracking-wider text-slate-300 font-bold">Wanted Posts</div>
              <div className="text-[10px] text-amber-300 font-semibold mt-0.5">{activeWantedCount} active · {doneWantedCount} done</div>
            </button>
          </div>
        </div>
      </div>

      {/* Section Switcher */}
      <div className="flex flex-wrap items-center gap-2">
        {sectionBtn('all', 'All Profile Activity')}
        {sectionBtn('listings', 'My Listings', mine?.length ?? 0)}
        {sectionBtn('wishlist', 'Liked Items (Wishlist)', wishlist?.length ?? 0)}
        {sectionBtn('wanted', 'My Wanted Posts', myWanted?.length ?? 0)}
      </div>

      {loadError && (
        <div role="alert" className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs font-semibold">
          {loadError}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left column: Profile Details + Meetup Spots */}
        <div className="lg:col-span-1 space-y-6">
          <section className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
            <div>
              <h2 className="text-base font-bold text-slate-900">Profile Details</h2>
              <p className="text-xs text-slate-500">Update your display name, branch, or year.</p>
            </div>

            <form onSubmit={saveProfile} className="space-y-3 text-xs">
              {profileError && <div role="alert" className="p-2.5 rounded-lg bg-red-50 border border-red-200 text-red-800 font-semibold">{profileError}</div>}
              <label className="block">
                <span className="block font-bold text-slate-700 mb-1">Name</span>
                <input className={INPUT} required minLength={2} maxLength={80} value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} />
              </label>
              <label className="block">
                <span className="block font-bold text-slate-700 mb-1">Course / department</span>
                <input className={INPUT} maxLength={80} value={profile.department} onChange={(e) => setProfile({ ...profile, department: e.target.value })} />
              </label>
              <label className="block">
                <span className="block font-bold text-slate-700 mb-1">Year</span>
                <select className={INPUT} value={profile.year} onChange={(e) => setProfile({ ...profile, year: e.target.value })}>
                  {!YEARS.includes(profile.year) && profile.year && <option>{profile.year}</option>}
                  {YEARS.map((y) => <option key={y}>{y}</option>)}
                </select>
              </label>
              <button type="submit" disabled={saving} className="w-full justify-center px-4 py-2 rounded-lg bg-blue-900 hover:bg-blue-800 disabled:opacity-60 text-white font-bold flex items-center gap-1.5 cursor-pointer">
                {saving && <Loader2 className="w-3.5 h-3.5 animate-spin" />} Save profile
              </button>
            </form>
          </section>

          <section className="bg-white rounded-2xl border border-slate-200 p-5">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-blue-800" /> Safe spots at {verifiedCampus.short}
            </h2>
            <p className="text-xs text-slate-500 mt-1">Meet only at busy, well-lit campus locations.</p>
            <div className="flex flex-wrap gap-2 mt-3">
              {(verifiedCampus.meetupSpots || []).map((s) => (
                <span key={s} className="px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-900 text-[11px] font-semibold">
                  {s}
                </span>
              ))}
            </div>
          </section>
        </div>

        {/* Right column: My Listings, Liked Wishlist, My Wanted Posts */}
        <div className="lg:col-span-2 space-y-8">
          {/* 1. MY LISTINGS */}
          {(section === 'all' || section === 'listings') && (
            <section className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Package className="w-5 h-5 text-blue-800" />
                  <h2 className="text-lg font-bold text-slate-900">My Listings {mine && `(${mine.length})`}</h2>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {[
                    { id: 'all', label: 'All' },
                    { id: 'available', label: 'Active' },
                    { id: 'reserved', label: 'Reserved' },
                    { id: 'sold', label: 'Sold' },
                  ].map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setListingFilter(f.id)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                        listingFilter === f.id ? 'bg-blue-900 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                  <button onClick={onPostItem} className="ml-1 px-3 py-1.5 rounded-lg bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold flex items-center gap-1 cursor-pointer">
                    <Plus className="w-3.5 h-3.5" /> Post item
                  </button>
                </div>
              </div>

              {!mine && !loadError && <p className="text-sm text-slate-500">Loading listings…</p>}
              {mine && filteredListings.length === 0 && (
                <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-sm text-slate-500">
                  {mine.length === 0 ? 'You have not listed any items yet.' : 'No listings in this status.'}
                </div>
              )}

              {filteredListings.map((l) => (
                <div key={l.id} className="bg-white rounded-2xl border border-slate-200 p-4 flex gap-4">
                  <div className="w-20 h-20 rounded-xl bg-slate-100 overflow-hidden shrink-0">
                    {l.image && <img src={l.image} alt="" className="w-full h-full object-cover" />}
                  </div>
                  <div className="flex-1 min-w-0 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-bold text-sm text-slate-900 truncate">{l.title}</h3>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border capitalize ${STATUS_STYLE[l.status]}`}>{l.status}</span>
                      {l.openOffers > 0 && <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300">{l.openOffers} open offer{l.openOffers > 1 ? 's' : ''}</span>}
                    </div>
                    <div className="text-xs text-slate-600">{money(l.price)} · {l.condition} · {l.meetupLocation}</div>
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      {l.status !== 'sold' && (
                        <>
                          <select
                            aria-label="Listing status"
                            value={l.status}
                            disabled={busyId === l.id}
                            onChange={(e) => changeStatus(l, e.target.value)}
                            className="px-2 py-1.5 rounded-lg border border-slate-300 bg-white font-semibold"
                          >
                            <option value="available">Available</option>
                            <option value="reserved">Reserved</option>
                            <option value="sold">Sold</option>
                          </select>
                          <button onClick={() => onEditListing(l)} className="px-2.5 py-1.5 rounded-lg border border-slate-300 hover:bg-slate-100 font-bold flex items-center gap-1 cursor-pointer">
                            <Pencil className="w-3.5 h-3.5" /> Edit
                          </button>
                        </>
                      )}
                      <button onClick={() => removeListing(l)} disabled={busyId === l.id} className="px-2.5 py-1.5 rounded-lg border border-red-200 text-red-700 hover:bg-red-50 font-bold flex items-center gap-1 disabled:opacity-60 cursor-pointer">
                        <Trash2 className="w-3.5 h-3.5" /> Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </section>
          )}

          {/* 2. LIKED ITEMS (WISHLIST) */}
          {(section === 'all' || section === 'wishlist') && (
            <section className="space-y-3">
              <div className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-rose-500" />
                <h2 className="text-lg font-bold text-slate-900">Liked Items in Wishlist {wishlist && `(${wishlist.length})`}</h2>
              </div>

              {!wishlist && !loadError && <p className="text-sm text-slate-500">Loading wishlist…</p>}
              {wishlist?.length === 0 && (
                <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-sm text-slate-500">
                  No liked items yet. Tap the heart on any listing to save it here.
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {wishlist?.map((item) => {
                  const itemCampus = campuses.find((c) => c.id === item.campusId);
                  return (
                    <div key={item.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col">
                      <div className="relative aspect-16/10 bg-slate-100">
                        {item.image && <img src={item.image} alt="" className="w-full h-full object-cover" />}
                        <button
                          onClick={() => unlikeItem(item.id)}
                          title="Remove from wishlist"
                          aria-label="Remove from wishlist"
                          className="absolute top-2.5 right-2.5 p-1.5 rounded-full bg-white/95 text-rose-500 shadow-xs cursor-pointer"
                        >
                          <Heart className="w-4 h-4" fill="currentColor" />
                        </button>
                        {itemCampus && (
                          <span className="absolute bottom-2 left-2 text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-900/80 text-white">
                            {itemCampus.short}
                          </span>
                        )}
                        {item.status !== 'available' && (
                          <span className="absolute top-2.5 left-2.5 text-[10px] font-bold px-2 py-0.5 rounded bg-slate-900 text-white uppercase">{item.status}</span>
                        )}
                      </div>
                      <div className="p-4 space-y-2 text-xs flex-1 flex flex-col">
                        <div className="flex items-baseline gap-2">
                          <span className="text-base font-black text-slate-900">{money(item.price)}</span>
                          {item.originalPrice && <span className="text-slate-400 line-through">{money(item.originalPrice)}</span>}
                        </div>
                        <h3 className="font-bold text-sm text-slate-900 line-clamp-2">{item.title}</h3>
                        <div className="flex items-center gap-1 text-slate-600">
                          <MapPin className="w-3.5 h-3.5 text-blue-700 shrink-0" />
                          <span className="truncate">{item.meetupLocation}</span>
                        </div>
                        <div className="text-slate-500">by {item.seller?.name || 'Student'}</div>
                        {!item.isOwner && (
                          <button
                            disabled={item.status !== 'available'}
                            onClick={() => onMakeOffer(item)}
                            className="mt-auto w-full py-2 rounded-lg bg-blue-900 hover:bg-blue-800 disabled:opacity-50 text-white font-bold cursor-pointer"
                          >
                            {item.campusId && item.campusId !== user.campusId ? `Same-campus only (${itemCampus?.short || item.campusId})` : 'Make an offer'}
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* 3. MY WANTED POSTS (ACTIVE & COMPLETED / DONE ONLY) */}
          {(section === 'all' || section === 'wanted') && (
            <section className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-indigo-700" />
                  <h2 className="text-lg font-bold text-slate-900">My Wanted Posts {myWanted && `(${myWanted.length})`}</h2>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {[
                    { id: 'all', label: `All (${myWanted?.length ?? 0})` },
                    { id: 'open', label: `Active (${activeWantedCount})` },
                    { id: 'done', label: `Done & Completed (${doneWantedCount})` },
                  ].map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setWantedFilter(f.id)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                        wantedFilter === f.id ? 'bg-blue-900 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                  <button onClick={onOpenWantedModal} className="ml-1 px-3 py-1.5 rounded-lg bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold flex items-center gap-1 cursor-pointer">
                    <Plus className="w-3.5 h-3.5" /> Post wanted
                  </button>
                </div>
              </div>

              {!myWanted && !loadError && <p className="text-sm text-slate-500">Loading your wanted posts…</p>}
              {myWanted && filteredWanted.length === 0 && (
                <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-sm text-slate-500">
                  {myWanted.length === 0 ? 'You have not posted any wanted requests yet.' : 'No wanted posts in this status.'}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {filteredWanted.map((req) => {
                  const badge = WANTED_STATUS_STYLE[req.status] || WANTED_STATUS_STYLE.open;
                  const isOpen = req.status === 'open';
                  return (
                    <div key={req.id} className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col justify-between space-y-3 text-xs">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border inline-flex items-center gap-1 ${badge.cls}`}>
                            {!isOpen && <CheckCircle2 className="w-3 h-3" />}
                            {badge.label}
                          </span>
                          <span className="text-[11px] text-slate-400">{req.timeAgo}</span>
                        </div>
                        <h3 className="font-bold text-sm text-slate-900">{req.title}</h3>
                        {req.description && <p className="text-slate-600 line-clamp-2">{req.description}</p>}
                        <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-500 pt-1">
                          <span className="font-bold text-slate-800">Budget: {req.budget}</span>
                          <span>Zone: {req.campus}</span>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-slate-100 space-y-2">
                        <button
                          type="button"
                          onClick={() => viewWantedOffers(req)}
                          className="w-full py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <MessageSquare className="w-3.5 h-3.5 text-blue-700" />
                          <span>View offers ({req.offersCount})</span>
                        </button>

                        <div className="flex gap-2">
                          {isOpen && (
                            <button
                              type="button"
                              onClick={async () => {
                                await onSetWantedStatus(req.id, 'fulfilled');
                                loadProfileData();
                              }}
                              className="flex-1 py-1.5 rounded-lg border border-emerald-300 text-emerald-800 hover:bg-emerald-50 font-bold cursor-pointer"
                            >
                              Mark completed
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={async () => {
                              await onDeleteWanted(req.id);
                              loadProfileData();
                            }}
                            className="px-3 py-1.5 rounded-lg border border-red-200 text-red-700 hover:bg-red-50 font-bold cursor-pointer"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      </div>

      {/* Wanted Offers Modal */}
      {offersFor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 overflow-y-auto" onClick={() => setOffersFor(null)}>
          <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl border border-slate-200 overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="p-5 border-b border-slate-200 flex justify-between items-start gap-3">
              <div>
                <div className="text-[11px] font-bold text-blue-800 uppercase tracking-wider">Offers received</div>
                <h3 className="text-sm font-bold text-slate-900 mt-0.5">{offersFor.request.title}</h3>
              </div>
              <button onClick={() => setOffersFor(null)} className="text-slate-500 hover:text-slate-900 font-bold" aria-label="Close">✕</button>
            </div>
            <div className="p-5 space-y-3 text-xs max-h-96 overflow-y-auto">
              {offersFor.offers === null && <p className="text-slate-500">Loading…</p>}
              {offersFor.error && <p className="text-red-700 font-semibold">{offersFor.error}</p>}
              {offersFor.offers?.length === 0 && !offersFor.error && <p className="text-slate-500">No offers yet.</p>}
              {offersFor.offers?.map((o) => (
                <div key={o.id} className="p-3 rounded-xl border border-slate-200 bg-slate-50">
                  <div className="flex justify-between font-bold text-slate-900">
                    <span>{o.from.name}</span>
                    {o.amount !== null && <span className="text-emerald-700">{money(o.amount)}</span>}
                  </div>
                  <div className="text-[11px] text-slate-500">{o.from.role}</div>
                  <p className="mt-1.5 text-slate-700">{o.message}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
