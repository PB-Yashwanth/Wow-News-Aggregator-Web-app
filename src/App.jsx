import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from "framer-motion";
import { HelmetProvider } from "react-helmet-async";

import { ThemeProvider } from "./context/ThemeContext";
import { BookmarksProvider } from "./context/BookmarksContext";
import { LoadingProvider, useLoading } from "./context/LoadingContext";
import { ToastProvider } from "./context/ToastContext";
import { ArticleProvider } from "./context/ArticleContext";

import TopLoadingBar from "./components/TopLoadingBar";
import ScrollProgress from "./components/ScrollProgress";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Category from "./pages/Category";
import Search from "./pages/Search";
import Bookmarks from "./pages/Bookmarks";
import Article from "./pages/Article";
import LoadingLogo from "./components/LoadingLogo";
import { useOnlineStatus } from "./hooks/useOnlineStatus";

function Page({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.25 }}
    >
      {children}
    </motion.div>
  );
}

function NotFound() {
  return (
    <main className="min-h-screen gradient-bg">
      <div className="max-w-3xl mx-auto px-6 py-24">
        <h1 className="text-3xl font-display font-bold text-gray-900 dark:text-white">
          Page not found
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Check the URL and try again.
        </p>
      </div>
    </main>
  );
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname + location.search}>
        <Route
          path="/"
          element={
            <Page>
              <Home />
            </Page>
          }
        />
        <Route
          path="/bookmarks"
          element={
            <Page>
              <Bookmarks />
            </Page>
          }
        />
        <Route
          path="/category/:category"
          element={
            <Page>
              <Category />
            </Page>
          }
        />
        <Route
          path="/search"
          element={
            <Page>
              <Search />
            </Page>
          }
        />
        <Route
          path="/article/:slug"
          element={
            <Page>
              <Article />
            </Page>
          }
        />
        <Route
          path="*"
          element={
            <Page>
              <NotFound />
            </Page>
          }
        />
      </Routes>
    </AnimatePresence>
  );
}

function RouteChangePulse() {
  const location = useLocation();
  const { pulse } = useLoading();

  useEffect(() => {
    pulse(250);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname, location.search]);

  return null;
}

export default function App() {
  const [bootLoading, setBootLoading] = useState(true);
  const reduceMotion = useReducedMotion();
  const isOnline = useOnlineStatus();

  // FIX 1: Correctly handle the initial loader timer
  useEffect(() => {
    // loader lasts EXACTLY 3000ms
    const BOOT_LOADER_MS = 3000;
    const t = setTimeout(() => setBootLoading(false), BOOT_LOADER_MS);

    return () => clearTimeout(t);
  }, []);

  // FIX 2: Unlock scroll when bootLoading finishes
  // This ensures the body is scrollable so Infinite Scroll can trigger
  useEffect(() => {
    if (bootLoading) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [bootLoading]);

  return (
    <HelmetProvider>
      <ThemeProvider>
        <BookmarksProvider>
          <LoadingProvider>
            <ToastProvider>
              <ArticleProvider>
                <BrowserRouter>
                  <MotionConfig reducedMotion={reduceMotion ? "user" : "never"}>
                    <div className="min-h-screen bg-white dark:bg-gray-950 transition-colors duration-300">
                      <TopLoadingBar />
                      <ScrollProgress />
                      <RouteChangePulse />

                      {!isOnline && (
                        <div className="fixed top-20 left-0 right-0 z-50 p-4 text-center bg-red-500 text-white text-sm">
                          Offline mode: Showing cached news
                        </div>
                      )}

                      {/* Boot Loader */}
                      <AnimatePresence mode="wait">
                        {bootLoading && (
                          <motion.div
                            className="fixed inset-0 z-[80] grid place-items-center gradient-bg"
                            initial={{ opacity: 0, scale: 0.985 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.99 }}
                            transition={{ duration: 0.28, ease: "easeOut" }}
                          >
                            <motion.div
                              className="glass-card rounded-3xl px-10 py-10 shadow-2xl"
                              initial={{ y: 10, opacity: 0 }}
                              animate={{ y: 0, opacity: 1 }}
                              exit={{ y: 6, opacity: 0 }}
                              transition={{ duration: 0.28, ease: "easeOut" }}
                            >
                              <LoadingLogo label="Preparing your feed…" />
                            </motion.div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <Navbar />

                      {/* FIX 3: Removed the <div className="h-20" /> spacer. 
                          The sticky navbar (updated previously) handles spacing naturally. 
                      */}

                      <AnimatedRoutes />
                      <Footer />
                    </div>
                  </MotionConfig>
                </BrowserRouter>
              </ArticleProvider>
            </ToastProvider>
          </LoadingProvider>
        </BookmarksProvider>
      </ThemeProvider>
    </HelmetProvider>
  );
}