import { lazy, Suspense } from 'react';
import { Link, Route, Routes } from 'react-router';
import { LOCALES, pageUrl } from '@/site/config';
import { SitePage } from '@/site/shell';
import type { Locale } from '@/site/types';

// L'administration est chargée à part : les visiteurs du site ne la téléchargent pas.
const AdminLayout = lazy(() => import('@/admin/layout').then((m) => ({ default: m.AdminLayout })));
const Login = lazy(() => import('@/admin/auth').then((m) => ({ default: m.Login })));
const ForgotPassword = lazy(() => import('@/admin/auth').then((m) => ({ default: m.ForgotPassword })));
const ResetPassword = lazy(() => import('@/admin/auth').then((m) => ({ default: m.ResetPassword })));
const Account = lazy(() => import('@/admin/pages/account'));
const Dashboard = lazy(() => import('@/admin/pages/dashboard'));
const ForumSettings = lazy(() => import('@/admin/pages/forum'));
const Photos = lazy(() => import('@/admin/pages/photos'));
const ProgramDayForm = lazy(() => import('@/admin/pages/program-days/form'));
const ProgramDaysIndex = lazy(() => import('@/admin/pages/program-days/index'));
const RegistrationsIndex = lazy(() => import('@/admin/pages/registrations/index'));
const RegistrationShow = lazy(() => import('@/admin/pages/registrations/show'));
const SectorForm = lazy(() => import('@/admin/pages/sectors/form'));
const SectorsIndex = lazy(() => import('@/admin/pages/sectors/index'));
const StandOfferForm = lazy(() => import('@/admin/pages/stand-offers/form'));
const StandOffersIndex = lazy(() => import('@/admin/pages/stand-offers/index'));

const locales = Object.keys(LOCALES) as Locale[];

export function AppRoutes() {
    return (
        <Suspense fallback={null}>
        <Routes>
            {/* Site public : /, /exposants, /programme, /en, /en/exhibitors… */}
            {locales.flatMap((locale) =>
                (['home', 'exhibitors', 'programme'] as const).map((page) => (
                    <Route key={`${locale}-${page}`} path={pageUrl(locale, page)} element={<SitePage key={`${locale}-${page}`} locale={locale} page={page} />} />
                )),
            )}

            {/* Administration */}
            <Route path="/admin/connexion" element={<Login />} />
            <Route path="/admin/mot-de-passe-oublie" element={<ForgotPassword />} />
            <Route path="/admin/mot-de-passe" element={<ResetPassword />} />
            <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<Dashboard />} />
                <Route path="demandes" element={<RegistrationsIndex />} />
                <Route path="demandes/:id" element={<RegistrationShow />} />
                <Route path="forum" element={<ForumSettings />} />
                <Route path="filieres" element={<SectorsIndex />} />
                <Route path="filieres/nouvelle" element={<SectorForm />} />
                <Route path="filieres/:id" element={<SectorForm />} />
                <Route path="programme" element={<ProgramDaysIndex />} />
                <Route path="programme/nouvelle" element={<ProgramDayForm />} />
                <Route path="programme/:id" element={<ProgramDayForm />} />
                <Route path="stands" element={<StandOffersIndex />} />
                <Route path="stands/nouvelle" element={<StandOfferForm />} />
                <Route path="stands/:id" element={<StandOfferForm />} />
                <Route path="photos" element={<Photos />} />
                <Route path="compte" element={<Account />} />
            </Route>

            <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
    );
}

function NotFound() {
    return (
        <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', background: '#F6F1E7', fontFamily: 'Manrope, sans-serif', textAlign: 'center', padding: 24 }}>
            <div>
                <p style={{ fontFamily: 'Sora, sans-serif', fontSize: 64, fontWeight: 800, color: '#9A3B1F', margin: 0 }}>404</p>
                <p style={{ margin: '8px 0 24px' }}>Cette page n'existe pas. · This page does not exist. · 页面不存在。</p>
                <Link to="/" style={{ color: '#9A3B1F', fontWeight: 700 }}>
                    FICS
                </Link>
            </div>
        </div>
    );
}
