export const GA_MEASUREMENT_ID = 'G-0ML2TBDBYT';
export const GOOGLE_ADS_ID = 'AW-11334344212';
export const GOOGLE_ADS_PURCHASE_SEND_TO = 'AW-11334344212/-ZaLCL6TqbQaEJS80Zwq';

declare global {
    interface Window {
        dataLayer: unknown[];
        gtag?: (...args: unknown[]) => void;
    }
}

/**
 * Fires the Google Ads Purchase conversion event with a unique transaction_id
 * to prevent duplicate conversion counting.
 */
export function trackPurchaseConversion(transactionId: string, value?: number) {
    if (typeof window === 'undefined' || typeof window.gtag !== 'function') {
        return;
    }

    const params: Record<string, unknown> = {
        send_to: GOOGLE_ADS_PURCHASE_SEND_TO,
        transaction_id: transactionId,
    };

    if (typeof value === 'number' && value > 0) {
        params.value = value;
        params.currency = 'INR';
    }

    window.gtag('event', 'conversion', params);
}

/** Records an enquiry in Google Analytics. An enquiry is a lead, not a purchase. */
export function trackLead(source: string) {
    if (typeof window === 'undefined' || typeof window.gtag !== 'function') {
        return;
    }
    window.gtag('event', 'generate_lead', { lead_source: source });
}
