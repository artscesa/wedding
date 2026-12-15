import { useCallback, useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { Loader2, Heart } from 'lucide-react';
import { DashboardHome } from './components/DashboardHome';
import { ErrorBoundary } from './components/ErrorBoundary';
import { OnboardingSurvey } from './components/OnboardingSurvey';
import { ProfileEditModal } from './components/ProfileEditModal';
import { WelcomeAuthView } from './components/WelcomeAuthView';
import { AttirePage } from './components/pages/AttirePage';
import { CardsStudioPage } from './components/pages/CardsStudioPage';
import { ExtrasPage } from './components/pages/ExtrasPage';
import { FavorsPage } from './components/pages/FavorsPage';
import { PhotoVideoPage } from './components/pages/PhotoVideoPage';
import { PreWeddingPage } from './components/pages/PreWeddingPage';
import { RingsPage } from './components/pages/RingsPage';
import { VenuePage } from './components/pages/VenuePage';
import {
  auth,
  createCoupleProfile,
  fetchCategoryPlans,
  fetchCoupleProfile,
  saveCategoryPlan,
  signInWithGoogle,
  signOutCouple,
  updateCoupleChecklist,
  updateCoupleDetails,
} from './lib/firebase';
import type {
  CategoryId,
  CategoryPlan,
  CoupleProfile,
} from './types/wedding';

function WeddingPlannerContent() {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [loadingProfile, setLoadingProfile] = useState(false);
  const [profile, setProfile] = useState<CoupleProfile | null>(null);
  const [plans, setPlans] = useState<Partial<Record<CategoryId, CategoryPlan>>>({});
  const [activeCategory, setActiveCategory] = useState<CategoryId | null>(null);
  const [showProfileModal, setShowProfileModal] = useState(false);

  const loadCoupleData = useCallback(async (uid: string) => {
    setLoadingProfile(true);
    try {
      const [fetchedProfile, fetchedPlans] = await Promise.all([
        fetchCoupleProfile(uid),
        fetchCategoryPlans(uid),
      ]);
      setProfile(fetchedProfile);
      setPlans(fetchedPlans);
    } finally {
      setLoadingProfile(false);
    }
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
      if (currentUser) {
        loadCoupleData(currentUser.uid);
      } else {
        setProfile(null);
        setPlans({});
        setActiveCategory(null);
      }
    });
    return unsubscribe;
  }, [loadCoupleData]);

  const handleAuthClick = async (_mode: 'signup' | 'login') => {
    setIsSigningIn(true);
    setAuthError(null);
    try {
      await signInWithGoogle();
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      if (msg.includes('popup-closed-by-user')) {
        setAuthError('คุณได้ปิดหน้าต่างเข้าสู่ระบบ กรุณากดปุ่มใหม่อีกครั้ง');
      } else {
        setAuthError('ไม่สามารถเข้าสู่ระบบด้วย Google ได้ในขณะนี้ กรุณาลองใหม่อีกครั้ง');
      }
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleOnboardingComplete = async (
    profileData: Omit<CoupleProfile, 'ownerId' | 'createdAt' | 'updatedAt'>
  ) => {
    if (!user) return;
    const created = await createCoupleProfile(user.uid, profileData);
    setProfile(created);
  };

  const handleSelectCategory = (catId: CategoryId) => {
    setActiveCategory(catId);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleBackToDashboard = () => {
    setActiveCategory(null);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleToggleChecklist = async (catId: CategoryId) => {
    if (!user || !profile) return;
    const nextCompleted = !profile.checklist[catId];
    const nextChecklist = {
      ...profile.checklist,
      [catId]: nextCompleted,
    };

    setProfile({ ...profile, checklist: nextChecklist });
    await updateCoupleChecklist(user.uid, nextChecklist);

    const existingPlan = plans[catId];
    if (existingPlan) {
      const updatedPlan = await saveCategoryPlan(
        user.uid,
        catId,
        {
          ...existingPlan,
          completed: nextCompleted,
        },
        true
      );
      setPlans((prev) => ({ ...prev, [catId]: updatedPlan }));
    }
  };

  const handleSaveCategoryStatus = async (
    categoryId: CategoryId,
    completed: boolean,
    notes: string,
    budget?: number,
    vendorOverride?: { id?: string; name?: string; phone?: string },
    extraMeta?: Partial<CategoryPlan>
  ) => {
    if (!user || !profile) return;

    const existingPlan = plans[categoryId];
    const existsInDb = Boolean(existingPlan);

    const savedPlan = await saveCategoryPlan(
      user.uid,
      categoryId,
      {
        ...extraMeta,
        completed,
        notes,
        ...(budget !== undefined ? { estimatedBudget: budget } : {}),
        ...(vendorOverride?.id ? { selectedVendorId: vendorOverride.id } : {}),
        ...(vendorOverride?.name ? { selectedVendorName: vendorOverride.name } : {}),
        ...(vendorOverride?.phone ? { vendorPhone: vendorOverride.phone } : {}),
      },
      existsInDb
    );

    const nextChecklist = {
      ...profile.checklist,
      [categoryId]: completed,
    };

    setPlans((prev) => ({ ...prev, [categoryId]: savedPlan }));
    setProfile({ ...profile, checklist: nextChecklist });
    await updateCoupleChecklist(user.uid, nextChecklist);
  };

  const handleSaveProfileUpdates = async (updates: {
    partner1FirstName: string;
    partner1LastName: string;
    partner2FirstName: string;
    partner2LastName: string;
    timeline: CoupleProfile['timeline'];
    targetDateLabel?: string;
    province: string;
    district: string;
  }) => {
    if (!user || !profile) return;
    await updateCoupleDetails(user.uid, updates);
    setProfile({
      ...profile,
      ...updates,
    });
  };

  const handleSignOut = async () => {
    setShowProfileModal(false);
    await signOutCouple();
  };

  if (!authReady || (user && loadingProfile)) {
    return (
      <div className="min-h-screen bg-[#FDFCFB] flex flex-col items-center justify-center p-6 text-center">
        <Heart className="w-8 h-8 text-[#8C2D46] fill-[#8C2D46] mb-4" />
        <Loader2 className="w-6 h-6 text-[#8C2D46] animate-spin mb-3" />
        <p className="text-sm text-[#5E5256]">กำลังโหลดข้อมูลการวางแผนของคุณ...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <WelcomeAuthView
        onAuthClick={handleAuthClick}
        isSigningIn={isSigningIn}
        authError={authError}
      />
    );
  }

  if (!profile || !profile.onboardingCompleted) {
    return (
      <OnboardingSurvey
        initialEmail={user.email}
        onComplete={handleOnboardingComplete}
        onSignOut={handleSignOut}
      />
    );
  }

  if (activeCategory) {
    const plan = plans[activeCategory];
    switch (activeCategory) {
      case 'venue':
        return (
          <VenuePage
            profile={profile}
            plan={plan}
            onBack={handleBackToDashboard}
            onSaveStatus={(completed, notes, budget, vendorOverride, extraMeta) =>
              handleSaveCategoryStatus('venue', completed, notes, budget, vendorOverride, extraMeta)
            }
          />
        );
      case 'rings':
        return (
          <RingsPage
            profile={profile}
            plan={plan}
            onBack={handleBackToDashboard}
            onSaveStatus={(completed, notes, budget, vendorOverride, extraMeta) =>
              handleSaveCategoryStatus('rings', completed, notes, budget, vendorOverride, extraMeta)
            }
          />
        );
      case 'attire':
        return (
          <AttirePage
            profile={profile}
            plan={plan}
            onBack={handleBackToDashboard}
            onSaveStatus={(completed, notes, budget, vendorOverride) =>
              handleSaveCategoryStatus('attire', completed, notes, budget, vendorOverride)
            }
          />
        );
      case 'prewedding':
        return (
          <PreWeddingPage
            profile={profile}
            plan={plan}
            onBack={handleBackToDashboard}
            onSaveStatus={(completed, notes, budget, vendorOverride, extraMeta) =>
              handleSaveCategoryStatus(
                'prewedding',
                completed,
                notes,
                budget,
                vendorOverride,
                extraMeta
              )
            }
          />
        );
      case 'favors':
        return (
          <FavorsPage
            profile={profile}
            plan={plan}
            onBack={handleBackToDashboard}
            onSaveStatus={(completed, notes, budget, vendorOverride, extraMeta) =>
              handleSaveCategoryStatus('favors', completed, notes, budget, vendorOverride, extraMeta)
            }
          />
        );
      case 'photoVideo':
        return (
          <PhotoVideoPage
            profile={profile}
            plan={plan}
            onBack={handleBackToDashboard}
            onSaveStatus={(completed, notes, budget, vendorOverride) =>
              handleSaveCategoryStatus('photoVideo', completed, notes, budget, vendorOverride)
            }
          />
        );
      case 'cards':
        return (
          <CardsStudioPage
            profile={profile}
            plan={plan}
            onBack={handleBackToDashboard}
            onSaveStatus={(completed, notes, budget, vendorOverride, extraMeta) =>
              handleSaveCategoryStatus('cards', completed, notes, budget, vendorOverride, extraMeta)
            }
          />
        );
      case 'extras':
        return (
          <ExtrasPage
            profile={profile}
            plan={plan}
            onBack={handleBackToDashboard}
            onSaveStatus={(completed, notes, budget, vendorOverride, extraMeta) =>
              handleSaveCategoryStatus('extras', completed, notes, budget, vendorOverride, extraMeta)
            }
          />
        );
    }
  }

  return (
    <>
      <DashboardHome
        profile={profile}
        plans={plans}
        onSelectCategory={handleSelectCategory}
        onToggleChecklist={handleToggleChecklist}
        onOpenProfileModal={() => setShowProfileModal(true)}
        onSignOut={handleSignOut}
      />

      {showProfileModal && (
        <ProfileEditModal
          profile={profile}
          onSave={handleSaveProfileUpdates}
          onSignOut={handleSignOut}
          onClose={() => setShowProfileModal(false)}
        />
      )}
    </>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <WeddingPlannerContent />
    </ErrorBoundary>
  );
}
