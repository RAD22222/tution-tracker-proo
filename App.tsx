import React, { useRef, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { AppProvider } from './context/AppContext';
import { ToastProvider } from './context/ToastContext';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import CalendarPage from './pages/Calendar';
import TuitionsPage from './pages/Tuitions';
import ReportsPage from './pages/Reports';

const AnimatedRoutes: React.FC = () => {
  const location = useLocation();

  const navPaths = ['/', '/calendar', '/tuitions', '/reports'];
  const getPageIndex = (pathname: string) => navPaths.indexOf(pathname);
  const currentIndex = getPageIndex(location.pathname);
  const prevIndex = useRef(currentIndex);

  useEffect(() => {
    prevIndex.current = currentIndex;
  }, [currentIndex]);

  const direction = currentIndex >= 0 && prevIndex.current >= 0
    ? (currentIndex > prevIndex.current ? 1 : -1)
    : 0;

  const pageVariants = {
    initial: (direction: number) => ({
      x: direction > 0 ? '100%' : '-100%',
      opacity: 0,
    }),
    in: {
      x: 0,
      opacity: 1,
    },
    out: (direction: number) => ({
      x: direction < 0 ? '100%' : '-100%',
      opacity: 0,
    })
  };

  const pageTransition = {
    type: "spring",
    stiffness: 300,
    damping: 30
  };

  return (
    <AnimatePresence mode='popLayout' custom={direction}>
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={
          <motion.div custom={direction} variants={pageVariants} initial="initial" animate="in" exit="out" transition={pageTransition} className="h-full">
            <Dashboard />
          </motion.div>
        } />
        <Route path="/calendar" element={
          <motion.div custom={direction} variants={pageVariants} initial="initial" animate="in" exit="out" transition={pageTransition} className="h-full">
            <CalendarPage />
          </motion.div>
        } />
        <Route path="/tuitions" element={
          <motion.div custom={direction} variants={pageVariants} initial="initial" animate="in" exit="out" transition={pageTransition} className="h-full">
            <TuitionsPage />
          </motion.div>
        } />
        <Route path="/reports" element={
          <motion.div custom={direction} variants={pageVariants} initial="initial" animate="in" exit="out" transition={pageTransition} className="h-full">
            <ReportsPage />
          </motion.div>
        } />
      </Routes>
    </AnimatePresence>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <ToastProvider>
        <Router>
          <Layout>
            <AnimatedRoutes />
          </Layout>
        </Router>
      </ToastProvider>
    </AppProvider>
  );
};

export default App;
