import { Receipt } from 'lucide-react'
import React from 'react'

const Header = () => {
    return (
        <div className="mb-8">
            <div className="text-center">
                <h1 className="text-3xl font-bold text-slate-900 flex items-center justify-center gap-3 mb-4">
                    <Receipt className="w-8 h-8 text-blue-600" />
                    💰 AI Expense Tracker
                </h1>
                <p className="text-slate-600 mb-6">
                    Track project expenses in real-time with intelligent cost analysis and budget monitoring
                </p>
            </div>
        </div>)
}

export default Header