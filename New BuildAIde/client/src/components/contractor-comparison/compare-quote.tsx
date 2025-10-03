import React from 'react'
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users } from 'lucide-react';

const CompareQuotes = ({ compareQuotesMutation, handleCompare }: any) => {
    return (
        <Card>
            <CardContent className="p-6">
                <Button
                    onClick={handleCompare}
                    disabled={compareQuotesMutation.isPending}
                    className="w-full bg-green-600 hover:bg-green-700"
                    size="lg"
                >
                    {compareQuotesMutation.isPending ? (
                        <>
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                            Analyzing Quotes...
                        </>
                    ) : (
                        <>
                            <Users className="w-5 h-5 mr-2" />
                            Compare Quotes with AI
                        </>
                    )}
                </Button>
            </CardContent>
        </Card>)
}

export default CompareQuotes