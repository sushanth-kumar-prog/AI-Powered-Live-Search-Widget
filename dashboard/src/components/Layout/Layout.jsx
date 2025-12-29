import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';

const Layout = ({ children }) => {
    return (
        <div style={{ display: 'flex', minHeight: '100vh', width: '100%' }}>
            <Sidebar />
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                <Header />
                <main style={{
                    flex: 1,
                    padding: '2rem',
                    position: 'relative',
                    overflowY: 'auto'
                }}>
                    {children}
                </main>
            </div>
        </div>
    );
};

export default Layout;
