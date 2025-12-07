import React from 'react'

const Bubble = () => {
    return (
        <div className="absolute top-1/4 right-0 w-1/2 h-3/4 pointer-events-none">
            {/* Large droplet pair - top */}
            <div className="absolute top-20 right-32 flex gap-4">
                <div className="w-32 h-32 bg-gradient-to-br from-blue-200 via-blue-300 to-blue-400 rounded-full opacity-80 shadow-xl backdrop-blur-sm"></div>
                <div className="w-32 h-32 bg-gradient-to-br from-blue-200 via-blue-300 to-blue-400 rounded-full opacity-80 shadow-xl backdrop-blur-sm"></div>
            </div>

            {/* Large droplet pair - middle */}
            <div className="absolute top-56 right-16 flex gap-4">
                <div className="w-40 h-40 bg-gradient-to-br from-blue-200 via-blue-300 to-blue-400 rounded-full opacity-80 shadow-xl backdrop-blur-sm"></div>
                <div className="w-40 h-40 bg-gradient-to-br from-blue-200 via-blue-300 to-blue-400 rounded-full opacity-80 shadow-xl backdrop-blur-sm"></div>
            </div>

            {/* Medium droplet - center */}
            <div className="absolute top-80 left-20 w-36 h-36 bg-gradient-to-br from-blue-200 via-blue-300 to-blue-400 rounded-full opacity-80 shadow-xl backdrop-blur-sm"></div>

            {/* Bottom droplet cluster */}
            <div className="absolute bottom-32 left-0 flex gap-6">
                <div className="w-28 h-28 bg-gradient-to-br from-blue-200 via-blue-300 to-blue-400 rounded-full opacity-80 shadow-xl backdrop-blur-sm"></div>
                <div className="w-32 h-32 bg-gradient-to-br from-blue-200 via-blue-300 to-blue-400 rounded-full opacity-80 shadow-xl backdrop-blur-sm"></div>
                <div className="w-24 h-24 bg-gradient-to-br from-blue-200 via-blue-300 to-blue-400 rounded-full opacity-80 shadow-xl backdrop-blur-sm"></div>
            </div>

            {/* Rotating droplet - bottom right with animation */}
            <div className="absolute bottom-16 right-64 animate-spin" style={{ animationDuration: '8s' }}>
                <div className="w-48 h-48 bg-gradient-to-br from-blue-200 via-blue-300 to-blue-400 rounded-full opacity-80 shadow-xl backdrop-blur-sm"></div>
            </div>

            {/* Small droplet - far right */}
            <div className="absolute bottom-48 right-12 w-20 h-20 bg-gradient-to-br from-blue-200 via-blue-300 to-blue-400 rounded-full opacity-80 shadow-xl backdrop-blur-sm"></div>
        </div>

    )
}

export default Bubble