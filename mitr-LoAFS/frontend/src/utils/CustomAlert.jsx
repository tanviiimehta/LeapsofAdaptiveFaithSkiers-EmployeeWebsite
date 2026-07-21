import React from 'react';

export const CustomAlert = ({ children, variant = 'error' }) => {
    const styles = {
        error: 'bg-red-100 border border-red-400 text-red-700',
        success: 'bg-green-100 border border-green-400 text-green-700',
        warning: 'bg-yellow-100 border border-yellow-400 text-yellow-700',
    };

    return (
        <div className={`${styles[variant]} px-4 py-3 rounded relative`} role="alert">
            <span className="block sm:inline">{children}</span>
        </div>
    );
};