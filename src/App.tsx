/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AppProvider, useApp } from './context/AppContext';
import ToastContainer from './components/Toast';
import Layout from './components/Layout';
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import UserDashboard from './pages/UserDashboard';
import RequestPickup from './pages/RequestPickup';
import RecyclingCenters from './pages/RecyclingCenters';
import PickupTracking from './pages/PickupTracking';
import RecyclingHistory from './pages/RecyclingHistory';
import ImpactDashboard from './pages/ImpactDashboard';
import CollectorDashboard from './pages/CollectorDashboard';
import AdminDashboard from './pages/AdminDashboard';

function AppRouter() {
  const { activePage, currentUser } = useApp();

  if (activePage === 'landing') {
    return <LandingPage />;
  }

  if (activePage === 'public-centers') {
    return <RecyclingCenters isPublic />;
  }

  if (activePage === 'auth' || !currentUser) {
    return <AuthPage />;
  }

  const renderPage = () => {
    switch (activePage) {
      case 'user-dashboard':
        return <UserDashboard />;
      case 'request-pickup':
        return <RequestPickup />;
      case 'recycling-centers':
        return <RecyclingCenters />;
      case 'pickup-tracking':
        return <PickupTracking />;
      case 'recycling-history':
        return <RecyclingHistory />;
      case 'impact-dashboard':
        return <ImpactDashboard />;
      case 'collector-dashboard':
        return <CollectorDashboard />;
      case 'admin-dashboard':
        return <AdminDashboard />;
      default:
        return currentUser.role === 'collector' ? (
          <CollectorDashboard />
        ) : currentUser.role === 'admin' ? (
          <AdminDashboard />
        ) : (
          <UserDashboard />
        );
    }
  };

  return <Layout>{renderPage()}</Layout>;
}

export default function App() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-[#F1F8F1] text-[#14532D]">
        <ToastContainer />
        <AppRouter />
      </div>
    </AppProvider>
  );
}
