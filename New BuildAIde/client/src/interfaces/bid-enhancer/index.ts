export interface AIBidEnhancerProps {
    originalText: string;
    section: string;
    onTextImproved?: (improvedText: string) => void;
    className?: string;
}