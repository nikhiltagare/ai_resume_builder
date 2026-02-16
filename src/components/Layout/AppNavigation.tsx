import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export const AppNavigation: React.FC = () => {
    const location = useLocation();

    const isActive = (path: string) => location.pathname === path;
    const linkClass = (path: string) =>
        `text-sm font-medium transition-colors ${isActive(path) ? 'text-blue-600' : 'text-gray-500 hover:text-gray-900'}`;

    return (
        <nav className="h-16 border-b border-gray-200 bg-white/80 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-50">
            <div className="flex items-center gap-8">
                <Link to="/" className="text-xl font-bold text-gray-900 tracking-tight">
                    ResumeAI
                </Link>

                <div className="hidden md:flex items-center gap-6">
                    <Link to="/builder" className={linkClass('/builder')}>Builder</Link>
                    <Link to="/preview" className={linkClass('/preview')}>Preview</Link>
                    <Link to="/proof" className={linkClass('/proof')}>Proof</Link>
                </div>
            </div>

            <div className="flex items-center gap-4">
                <Link to="/rb/01-problem" className="text-xs text-gray-400 hover:text-gray-600">
                    Back to Build Track
                </Link>
            </div>
        </nav>
    );
};
