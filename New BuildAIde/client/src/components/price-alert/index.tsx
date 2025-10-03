import React from 'react'
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertTriangle } from 'lucide-react';

const PriceAlert = () => {
    return (
        <Alert>
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
                Material prices are automatically updated daily at 12:01 AM from multiple sources including FRED API, retail pricing, and industry indices.
                Significant price changes (greater than 5%) are highlighted for immediate attention.
            </AlertDescription>
        </Alert>
    )
}

export default PriceAlert