'use client';

import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import {
  ROOMS,
  SEASONS,
  type OfferId,
  type RoomId,
  type SeasonId,
} from '../data/laAlamosaData';
import {
  addBagItem,
  addDaysToIso,
  calculateBagTotals,
  getDefaultStayDates,
  removeBagItem,
  updateBagQuantity,
  type BagLineItem,
  type BagTotals,
} from '../lib/estateLogic';

export interface StayDraft {
  checkIn: string;
  checkOut: string;
  guests: number;
  roomId: RoomId;
  offerId: OfferId | '';
  selectedSpaIds: string[];
  campoDinnerPreference: string;
}

interface EstateContextValue {
  seasonId: SeasonId;
  setSeasonId: (id: SeasonId) => void;
  bagItems: BagLineItem[];
  bagTotals: BagTotals;
  giftWrap: boolean;
  setGiftWrap: (val: boolean) => void;
  bagAnnouncement: string;
  addToBag: (productId: string, productName: string) => void;
  changeBagQty: (productId: string, delta: number, productName: string) => void;
  removeFromBag: (productId: string, productName: string) => void;
  clearBagOrderReady: () => void;
  bagDrawerOpen: boolean;
  openBagDrawer: () => void;
  closeBagDrawer: () => void;
  stayDraft: StayDraft;
  updateStayDraft: (patch: Partial<StayDraft>) => void;
  toggleSpaTreatment: (treatmentId: string) => void;
  stayDrawerOpen: boolean;
  openStayDrawer: (prefill?: Partial<StayDraft>) => void;
  closeStayDrawer: () => void;
  dossierRoomId: RoomId | null;
  openRoomDossier: (roomId: RoomId) => void;
  closeRoomDossier: () => void;
  mobileMenuOpen: boolean;
  openMobileMenu: () => void;
  closeMobileMenu: () => void;
  anyDialogOpen: boolean;
}

const EstateContext = createContext<EstateContextValue | null>(null);

export function EstateProvider({ children }: { children: React.ReactNode }) {
  const defaults = useMemo(() => getDefaultStayDates(), []);
  const [seasonId, setSeasonId] = useState<SeasonId>('june');
  const [bagItems, setBagItems] = useState<BagLineItem[]>([]);
  const [giftWrap, setGiftWrap] = useState(false);
  const [bagAnnouncement, setBagAnnouncement] = useState('');

  const [stayDraft, setStayDraft] = useState<StayDraft>({
    checkIn: defaults.checkIn,
    checkOut: defaults.checkOut,
    guests: 2,
    roomId: 'meem',
    offerId: '',
    selectedSpaIds: [],
    campoDinnerPreference: 'No preference',
  });

  const [bagDrawerOpen, setBagDrawerOpen] = useState(false);
  const [stayDrawerOpen, setStayDrawerOpen] = useState(false);
  const [dossierRoomId, setDossierRoomId] = useState<RoomId | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const bagTotals = useMemo(() => calculateBagTotals(bagItems), [bagItems]);

  const addToBag = useCallback((productId: string, productName: string) => {
    setBagItems((prev) => {
      const next = addBagItem(prev, productId);
      const totals = calculateBagTotals(next);
      setBagAnnouncement(
        `Added ${productName} to farm bag. ${totals.itemCount} ${totals.itemCount === 1 ? 'item' : 'items'} in bag, $${totals.subtotal} subtotal.`,
      );
      return next;
    });
  }, []);

  const changeBagQty = useCallback((productId: string, delta: number, productName: string) => {
    setBagItems((prev) => {
      const next = updateBagQuantity(prev, productId, delta);
      const totals = calculateBagTotals(next);
      setBagAnnouncement(
        `Updated ${productName}. ${totals.itemCount} ${totals.itemCount === 1 ? 'item' : 'items'} in farm bag, $${totals.subtotal} subtotal.`,
      );
      return next;
    });
  }, []);

  const removeFromBag = useCallback((productId: string, productName: string) => {
    setBagItems((prev) => {
      const next = removeBagItem(prev, productId);
      const totals = calculateBagTotals(next);
      setBagAnnouncement(
        `Removed ${productName}. ${totals.itemCount} ${totals.itemCount === 1 ? 'item' : 'items'} in farm bag.`,
      );
      return next;
    });
  }, []);

  const clearBagOrderReady = useCallback(() => {
    setBagItems([]);
    setGiftWrap(false);
  }, []);

  const updateStayDraft = useCallback((patch: Partial<StayDraft>) => {
    setStayDraft((prev) => {
      const merged = { ...prev, ...patch };
      if (patch.checkIn && !patch.checkOut && merged.checkOut <= patch.checkIn) {
        merged.checkOut = addDaysToIso(patch.checkIn, 2);
      }
      return merged;
    });
  }, []);

  const toggleSpaTreatment = useCallback((treatmentId: string) => {
    setStayDraft((prev) => {
      const exists = prev.selectedSpaIds.includes(treatmentId);
      return {
        ...prev,
        selectedSpaIds: exists
          ? prev.selectedSpaIds.filter((id) => id !== treatmentId)
          : [...prev.selectedSpaIds, treatmentId],
      };
    });
  }, []);

  const openStayDrawer = useCallback((prefill?: Partial<StayDraft>) => {
    if (prefill) {
      setStayDraft((prev) => {
        const next = { ...prev, ...prefill };
        if (prefill.checkIn && !prefill.checkOut && next.checkOut <= prefill.checkIn) {
          next.checkOut = addDaysToIso(prefill.checkIn, 2);
        }
        return next;
      });
    }
    setDossierRoomId(null);
    setBagDrawerOpen(false);
    setMobileMenuOpen(false);
    setStayDrawerOpen(true);
  }, []);

  const closeStayDrawer = useCallback(() => setStayDrawerOpen(false), []);

  const openBagDrawer = useCallback(() => {
    setStayDrawerOpen(false);
    setDossierRoomId(null);
    setMobileMenuOpen(false);
    setBagDrawerOpen(true);
  }, []);

  const closeBagDrawer = useCallback(() => setBagDrawerOpen(false), []);

  const openRoomDossier = useCallback((roomId: RoomId) => {
    if (ROOMS.some((r) => r.id === roomId)) {
      setStayDrawerOpen(false);
      setBagDrawerOpen(false);
      setMobileMenuOpen(false);
      setDossierRoomId(roomId);
    }
  }, []);

  const closeRoomDossier = useCallback(() => setDossierRoomId(null), []);

  const openMobileMenu = useCallback(() => {
    setStayDrawerOpen(false);
    setBagDrawerOpen(false);
    setDossierRoomId(null);
    setMobileMenuOpen(true);
  }, []);

  const closeMobileMenu = useCallback(() => setMobileMenuOpen(false), []);

  const anyDialogOpen =
    bagDrawerOpen || stayDrawerOpen || dossierRoomId !== null || mobileMenuOpen;

  const value = useMemo<EstateContextValue>(
    () => ({
      seasonId: SEASONS.some((s) => s.id === seasonId) ? seasonId : 'june',
      setSeasonId,
      bagItems,
      bagTotals,
      giftWrap,
      setGiftWrap,
      bagAnnouncement,
      addToBag,
      changeBagQty,
      removeFromBag,
      clearBagOrderReady,
      bagDrawerOpen,
      openBagDrawer,
      closeBagDrawer,
      stayDraft,
      updateStayDraft,
      toggleSpaTreatment,
      stayDrawerOpen,
      openStayDrawer,
      closeStayDrawer,
      dossierRoomId,
      openRoomDossier,
      closeRoomDossier,
      mobileMenuOpen,
      openMobileMenu,
      closeMobileMenu,
      anyDialogOpen,
    }),
    [
      seasonId,
      bagItems,
      bagTotals,
      giftWrap,
      bagAnnouncement,
      addToBag,
      changeBagQty,
      removeFromBag,
      clearBagOrderReady,
      bagDrawerOpen,
      openBagDrawer,
      closeBagDrawer,
      stayDraft,
      updateStayDraft,
      toggleSpaTreatment,
      stayDrawerOpen,
      openStayDrawer,
      closeStayDrawer,
      dossierRoomId,
      openRoomDossier,
      closeRoomDossier,
      mobileMenuOpen,
      openMobileMenu,
      closeMobileMenu,
      anyDialogOpen,
    ],
  );

  return <EstateContext.Provider value={value}>{children}</EstateContext.Provider>;
}

export function useEstate(): EstateContextValue {
  const ctx = useContext(EstateContext);
  if (!ctx) {
    throw new Error('useEstate must be used inside EstateProvider');
  }
  return ctx;
}
