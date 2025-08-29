import React, { useState, useEffect } from 'react';

// --- Helper Icon Components ---
const SearchIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-search w-5 h-5 text-slate-400"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
);

const UsersIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-users w-4 h-4 mr-1.5"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
);

const FollowingIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-user-plus w-4 h-4 mr-1.5"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" x2="19" y1="8" y2="14"/><line x1="22" x2="16" y1="11" y2="11"/></svg>
);

const RepositoryIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-git-branch-plus w-4 h-4 mr-1.5"><path d="M6 3v12"/><path d="M18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"/><path d="M6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"/><path d="M15 6a9 9 0 0 0-9 9"/></svg>
);

const Loader = () => (
    <div className="w-12 h-12 border-4 border-t-transparent border-cyan-400 rounded-full animate-spin"></div>
);


// --- Main App Component ---
export default function App() {
    // --- State Management ---
    const [username, setUsername] = useState('');
    const [userData, setUserData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // --- Mouse position for glowing border effect ---
    useEffect(() => {
        const card = document.querySelector('.glow-card');
        if (card) {
            const handleMouseMove = (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                card.style.setProperty('--mouse-x', `${x}px`);
                card.style.setProperty('--mouse-y', `${y}px`);
            };
            window.addEventListener('mousemove', handleMouseMove);
            return () => window.removeEventListener('mousemove', handleMouseMove);
        }
    }, []);

    // --- API Call Logic ---
    const fetchUserData = async () => {
        if (!username) {
            setError('Please enter a username to search.');
            return;
        }
        setLoading(true);
        setUserData(null);
        setError(null);

        try {
            await new Promise(resolve => setTimeout(resolve, 600)); // Delay for animation
            const response = await fetch(`https://api.github.com/users/${username}`);
            if (!response.ok) {
                if (response.status === 404) throw new Error('User not found.');
                throw new Error('An error occurred. Please try again.');
            }
            const data = await response.json();
            setUserData(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    // --- Event Handlers ---
    const handleSubmit = (e) => {
        e.preventDefault();
        fetchUserData();
    };

    // --- Render Logic ---
    return (
        <div className="bg-slate-900 min-h-screen font-sans flex items-center justify-center p-4 overflow-hidden relative">
            {/* Animated Aurora Background */}
            <div className="aurora-background">
                <div className="aurora-one"></div>
                <div className="aurora-two"></div>
                <div className="aurora-three"></div>
            </div>
            
            <div className="w-full max-w-lg mx-auto z-10">
                <div className="glow-card bg-slate-800/50 backdrop-blur-xl rounded-2xl shadow-2xl shadow-cyan-500/10 p-6 md:p-8">
                    <div className="text-center mb-8">
                        <h1 className="text-4xl font-bold text-white mb-2 tracking-tight">GitHub Profile Finder</h1>
                        <p className="text-slate-400">Discover developers from around the globe.</p>
                    </div>
                    
                    <form onSubmit={handleSubmit} className="flex items-center gap-3 mb-6">
                        <div className="relative flex-grow">
                           <span className="absolute inset-y-0 left-0 flex items-center pl-4">
                                <SearchIcon />
                           </span>
                           <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                placeholder="e.g., octocat"
                                className="w-full pl-12 pr-4 py-3 bg-slate-700/50 text-white border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 placeholder-slate-400 transition-all duration-300"
                            />
                        </div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="bg-cyan-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-opacity-50 disabled:bg-slate-600 disabled:cursor-not-allowed transform hover:scale-105 transition-all duration-300"
                        >
                            Search
                        </button>
                    </form>

                    <div className="mt-6 min-h-[300px] flex items-center justify-center">
                        {loading && <Loader />}
                        {error && <p className="text-red-400 text-center animate-fade-in">{error}</p>}
                        
                        {!userData && !loading && !error && (
                            <p className="text-slate-500 text-center animate-fade-in">Enter a username to begin your search.</p>
                        )}

                        {userData && (
                            <div className="w-full flex flex-col items-center text-center p-4 animate-fade-in-up">
                                <img
                                    src={userData.avatar_url}
                                    alt={`${userData.login}'s avatar`}
                                    className="w-32 h-32 rounded-full shadow-lg mb-4 border-4 border-slate-700/50"
                                />
                                <h2 className="text-3xl font-bold text-white">{userData.name || userData.login}</h2>
                                <a href={userData.html_url} target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline text-lg">
                                    @{userData.login}
                                </a>
                                <p className="text-slate-300 mt-4 max-w-md">{userData.bio || 'This user prefers to keep an air of mystery.'}</p>
                                
                                <div className="flex justify-center gap-4 md:gap-8 mt-6 pt-6 border-t border-slate-700 w-full">
                                    <StatCard icon={<UsersIcon />} value={userData.followers} label="Followers" />
                                    <StatCard icon={<FollowingIcon />} value={userData.following} label="Following" />
                                    <StatCard icon={<RepositoryIcon />} value={userData.public_repos} label="Repositories" />
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
            <style>
                {`
                    .glow-card {
                        position: relative;
                        overflow: hidden;
                    }
                    .glow-card:before {
                        content: '';
                        position: absolute;
                        left: var(--mouse-x, -500px);
                        top: var(--mouse-y, -500px);
                        width: 250px;
                        height: 250px;
                        background: radial-gradient(circle, rgba(0, 255, 255, 0.2), transparent 70%);
                        transform: translate(-50%, -50%);
                        transition: left 0.3s ease, top 0.3s ease;
                        pointer-events: none;
                    }
                    .aurora-background {
                        position: absolute;
                        top: 0; left: 0; right: 0; bottom: 0;
                        overflow: hidden;
                        filter: blur(80px);
                    }
                    .aurora-one, .aurora-two, .aurora-three {
                        position: absolute;
                        border-radius: 50%;
                        opacity: 0.4;
                    }
                    .aurora-one {
                        width: 500px; height: 500px;
                        background: #00ffff;
                        top: -150px; left: -100px;
                        animation: move-one 15s infinite alternate;
                    }
                    .aurora-two {
                        width: 400px; height: 400px;
                        background: #ff00ff;
                        bottom: -100px; right: -50px;
                        animation: move-two 18s infinite alternate;
                    }
                    .aurora-three {
                        width: 300px; height: 300px;
                        background: #ffff00;
                        bottom: 50px; left: 100px;
                        animation: move-three 20s infinite alternate;
                    }
                    @keyframes move-one {
                        from { transform: translate(0, 0) rotate(0deg); }
                        to { transform: translate(100px, 150px) rotate(90deg); }
                    }
                    @keyframes move-two {
                        from { transform: translate(0, 0) rotate(0deg); }
                        to { transform: translate(-150px, -100px) rotate(180deg); }
                    }
                    @keyframes move-three {
                        from { transform: translate(0, 0) rotate(0deg); }
                        to { transform: translate(50px, -100px) rotate(45deg); }
                    }
                    @keyframes fade-in {
                        from { opacity: 0; }
                        to { opacity: 1; }
                    }
                    .animate-fade-in {
                        animation: fade-in 0.6s ease-out forwards;
                    }
                    @keyframes fade-in-up {
                        from { opacity: 0; transform: translateY(20px) scale(0.98); }
                        to { opacity: 1; transform: translateY(0) scale(1); }
                    }
                    .animate-fade-in-up {
                        animation: fade-in-up 0.6s ease-out forwards;
                    }
                `}
            </style>
        </div>
    );
}

// A reusable component for displaying stats
const StatCard = ({ icon, value, label }) => (
    <div className="text-center flex flex-col items-center transition-transform duration-300 hover:scale-110 group">
        <div className="flex items-center justify-center text-slate-400 group-hover:text-cyan-400 transition-colors">
            {icon}
            <span className="font-bold text-xl text-white ml-1">{value}</span>
        </div>
        <p className="text-xs text-slate-500 group-hover:text-slate-300 transition-colors">{label}</p>
    </div>
);
