import { HashRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";

// Lazy load heavy components
const TripGenerator = lazy(() => import("./components/TripGenerator").then(m => ({ default: m.TripGenerator })));
const Login = lazy(() => import("./components/Login").then(m => ({ default: m.Login })));
const Signup = lazy(() => import("./components/Signup").then(m => ({ default: m.Signup })));
const AdminLayout = lazy(() => import("./components/AdminLayout").then(m => ({ default: m.AdminLayout })));
const AdminOverview = lazy(() => import("./components/AdminOverview").then(m => ({ default: m.AdminOverview })));
const AdminTrips = lazy(() => import("./components/AdminTrips").then(m => ({ default: m.AdminTrips })));
const AdminUsers = lazy(() => import("./components/AdminUsers").then(m => ({ default: m.AdminUsers })));
const AdminBookings = lazy(() => import("./components/AdminBookings").then(m => ({ default: m.AdminBookings })));

function LoadingFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
        <p className="text-muted-foreground">Loading...</p>
      </div>
    </div>
  );
}

function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
    </>
  );
}

function GeneratePage() {
  return (
    <>
      <Navbar />
      <Suspense fallback={<LoadingFallback />}>
        <TripGenerator />
      </Suspense>
    </>
  );
}

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route 
          path="/generate" 
          element={<GeneratePage />} 
        />
        <Route 
          path="/login" 
          element={
            <Suspense fallback={<LoadingFallback />}>
              <Login />
            </Suspense>
          } 
        />
        <Route 
          path="/signup" 
          element={
            <Suspense fallback={<LoadingFallback />}>
              <Signup />
            </Suspense>
          } 
        />
        <Route 
          path="/admin" 
          element={
            <Suspense fallback={<LoadingFallback />}>
              <AdminLayout />
            </Suspense>
          }
        >
          <Route 
            index 
            element={
              <Suspense fallback={<LoadingFallback />}>
                <AdminOverview />
              </Suspense>
            } 
          />
          <Route 
            path="trips" 
            element={
              <Suspense fallback={<LoadingFallback />}>
                <AdminTrips />
              </Suspense>
            } 
          />
          <Route 
            path="users" 
            element={
              <Suspense fallback={<LoadingFallback />}>
                <AdminUsers />
              </Suspense>
            } 
          />
          <Route 
            path="bookings" 
            element={
              <Suspense fallback={<LoadingFallback />}>
                <AdminBookings />
              </Suspense>
            } 
          />
        </Route>
      </Routes>
    </HashRouter>
  );
}