import React from 'react';

const Card = (props) => {

    let user = props.user;
    



    return (
        <div className='flex justify-center items-center h-full w-full flex-wrap gap-5'>
            {/* Card Container */}
            <div className="w-75 h-130 bg-white rounded-3xl shadow-xl overflow-hidden font-sans border border-gray-100">

                {/* Header Image */}
                <div className="relative h-36">
                    <img
                        className="w-full h-full object-cover"
                        src={user.bgImage}
                        alt="Background"
                    />
                    <button className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm px-4 py-1.5 rounded-full text-sm font-semibold text-gray-800 shadow-sm hover:bg-white transition-colors">
                        Follow +
                    </button>
                </div>

                {/* Profile Section */}
                <div className="flex justify-center items-end px-4 -mt-12 mb-3 relative z-10 pointer-events-none">
                    {/* Profile Image */}
                    <div className="p-1.5 bg-white rounded-full pointer-events-auto shadow-sm">
                        <img
                            className="w-24 h-24 rounded-full object-cover border border-gray-100"
                            src={user.profileImage}
                            alt="Profile"
                        />
                    </div>
                </div>

                {/* Exp Detail - Absolutely positioned or flexed? 
               Looking at the design again, it seems to be floating right, 
               but centering looks cleaner. I'll add the "exp" detail below name or near it.
               For faithful reproduction, I'll put it absolutely next to the avatar if needed,
               but for now, let's keep the layout robust. 
            */}

                {/* Body Content */}
                <div className="text-center px-6 pb-6 pt-0">
                    <div className='flex items-center justify-center gap-2 mb-1'>
                        <h2 className="text-xl font-bold text-gray-900">{user.name}</h2>
                    </div>

                    <p className="text-gray-500 text-sm leading-relaxed mb-4">
                        {user.description}
                    </p>

                    {/* Exp Bar Decoration (Visual) */}
                    <div className="flex items-center justify-center gap-1.5 opacity-80 mb-6">
                        <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest">exp.</span>
                        <div className="flex gap-0.5 h-2">
                            {[...Array(5)].map((_, i) => (
                                <div key={i} className="w-0.5 h-full bg-blue-500 rounded-full"></div>
                            ))}
                            {[...Array(3)].map((_, i) => (
                                <div key={i} className="w-0.5 h-full bg-red-400 rounded-full"></div>
                            ))}
                            {[...Array(4)].map((_, i) => (
                                <div key={i} className="w-0.5 h-full bg-green-400 rounded-full"></div>
                            ))}
                            {[...Array(5)].map((_, i) => (
                                <div key={i} className="w-0.5 h-full bg-gray-200 rounded-full"></div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 border-t border-gray-100 py-5">
                    <div className="text-center border-r border-gray-100 px-2">
                        <div className="font-bold text-lg text-gray-900">{user.Likes}</div>
                        <div className="text-xs text-gray-400 font-medium mt-0.5">Likes</div>
                    </div>
                    <div className="text-center border-r border-gray-100 px-2">
                        <div className="font-bold text-lg text-gray-900">{user.Posts}</div>
                        <div className="text-xs text-gray-400 font-medium mt-0.5">Posts</div>
                    </div>
                    <div className="text-center px-2">
                        <div className="font-bold text-lg text-gray-900">{user.Views}</div>
                        <div className="text-xs text-gray-400 font-medium mt-0.5">Views</div>
                    </div>
                </div>

                {/* Footer Socials */}
                <div className="flex justify-center items-center gap-10 py-5 bg-gray-50/50 border-t border-gray-100">
                    {/* Instagram */}
                    <button className="text-gray-900 hover:text-pink-600 transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                    </button>

                    {/* X / Twitter */}
                    <button className="text-gray-900 hover:text-black transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4l11.733 16h4.267l-11.733 -16z" /><path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" /></svg>
                    </button>

                    {/* Threads / Generic Link */}
                    <button className="text-gray-900 hover:text-black transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36.5-8 3C6.72 6.5 9 7.5 11 8c-2.4-.7-5.2-.6-7.5.3-2.1 1.7-2.6 4.7-1 6.8 1.4 1.8 3.8 2.6 5.5 1.7.5 3 2.5 5 5 5v4z"></path></svg>
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Card;