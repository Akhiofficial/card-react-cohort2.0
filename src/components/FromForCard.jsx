import React, { useState } from 'react'



const FromForCard = ({ handleFormSubmit }) => {
    const [bgImage, setBgImage] = useState('');
    const [profileImage, setProfileImage] = useState('');
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [Likes, setLikes] = useState('');
    const [Posts, setPosts] = useState('');
    const [Views, setViews] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        handleFormSubmit({
            bgImage,
            profileImage,
            name,
            description,
            Likes,
            Posts,
            Views
        });

        // Reset form
        setBgImage('');
        setProfileImage('');
        setName('');
        setDescription('');
        setLikes('');
        setPosts('');
        setViews('');
    }

    return (
        <div className='w-full max-w-lg mb-10'>
            <form className='grid grid-cols-2 gap-4' onSubmit={handleSubmit}>
                <input
                    className='bg-transparent border border-gray-600 rounded-lg py-2 px-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors col-span-2'
                    type="text"
                    placeholder='bg image url'
                    value={bgImage}
                    onChange={(e) => setBgImage(e.target.value)}
                />
                <input
                    className='bg-transparent border border-gray-600 rounded-lg py-2 px-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors col-span-2'
                    type="text"
                    placeholder='profile image url'
                    value={profileImage}
                    onChange={(e) => setProfileImage(e.target.value)}
                />
                <input
                    className='bg-transparent border border-gray-600 rounded-lg py-2 px-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors'
                    type="text"
                    placeholder='name'
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <input
                    className='bg-transparent border border-gray-600 rounded-lg py-2 px-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors'
                    type="text"
                    placeholder='description'
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />

                <input
                    className='bg-transparent border border-gray-600 rounded-lg py-2 px-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors'
                    type="number"
                    placeholder="likes-counts"
                    value={Likes}
                    onChange={(e) => setLikes(e.target.value)} />

                <input
                    className='bg-transparent border border-gray-600 rounded-lg py-2 px-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors'
                    type="number"
                    placeholder="Posts-counts"
                    value={Posts}
                    onChange={(e) => setPosts(e.target.value)} />

                <input
                    className='bg-transparent border border-gray-600 rounded-lg py-2 px-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors col-span-2'
                    type="number"
                    placeholder="Views-counts"
                    value={Views}
                    onChange={(e) => setViews(e.target.value)} />

                <button className='bg-amber-700 col-span-2 text-white px-4 py-2 rounded-lg font-semibold mt-2 hover:bg-amber-800 transition-colors shadow-lg'>
                    Submit
                </button>
            </form>
        </div>
    )
}

export default FromForCard