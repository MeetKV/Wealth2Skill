import React from 'react'

const AdminPlaceholder = ({ title }) => {
    return (
        <div style={{ padding: '2rem', textAlign: 'center', color: '#64748b' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#0f172a' }}>{title}</h2>
            <p>This module is currently under development.</p>
        </div>
    )
}

export const ManageWallets = () => <AdminPlaceholder title="Wallet Management" />
export const ManageInvestments = () => <AdminPlaceholder title="Investment Management" />
export const ManageApprovals = () => <AdminPlaceholder title="Pending Approvals" />
export const ManagePayments = () => <AdminPlaceholder title="Payment History" />
export const AdminAnalytics = () => <AdminPlaceholder title="Admin Analytics" />
export const AdminSettings = () => <AdminPlaceholder title="System Settings" />
