import fetch from 'node-fetch';
import 'dotenv/config'
//-------------------------------------------------- Interfaces imports ---------------------------------------------------
import {
    PropertySearchParams,
    StandardizedProperty,
    PropertySearchResult
} from '../../interfaces/property-search/propertySearch.interface.js';
import { get_attom_demographic, get_attom_properties_route, get_property_details_route } from '../../api-routes/index.js';

import { getDaysSince } from '@server/utils/generate-day-ago.js';


export class PropertyDataService {
    private readonly cache = new Map<string, { data: any; timestamp: number }>();
    private readonly cacheTimeout = 3600000; // 1 hour
    private esriToken: string | null = null;
    private esriTokenExpiry: number = 0;

    constructor() { }

    /**
     * Searches properties using RealtyMole or RentSpree APIs with fallback and caching.
     * @param params - Property search filters such as zip code, price, and sqft range.
     * @returns A standardized property search result with market summary.
     */
    async searchProperties(params: PropertySearchParams): Promise<PropertySearchResult> {
        const cacheKey = this.generateCacheKey(params);

        // Check cache first
        const cached = this.getCached(cacheKey);
        if (cached) {
            return cached;
        }

        let result: PropertySearchResult;

        try {
            // Try RealtyMole API first
            result = await this.fetchFromRealtyMole(params);
        } catch (error) {
            console.log('RealtyMole API failed, trying RentSpree...');
            try {
                // Try RentSpree API as backup
                result = await this.fetchFromRentSpree(params);
            } catch (backupError) {
                console.log('All APIs failed, requesting API keys from user...');
                throw new Error('Property data APIs are not configured. Please provide valid API keys for RealtyMole or RentSpree.');
            }
        }

        // Cache the result
        this.setCache(cacheKey, result);
        return result;
    }

    /**
     * Fetches property listings from RealtyMole API and standardizes the result.
     * @param params - Property search parameters.
     * @returns Standardized property search result.
     */
    private async fetchFromRealtyMole(params: PropertySearchParams): Promise<PropertySearchResult> {
        const apiKey = process.env.REALTYMOLE_API_KEY;
        if (!apiKey) {
            throw new Error('RealtyMole API key not configured');
        }

        const url = new URL('https://api.realtymole.com/v1/listings');
        url.searchParams.append('zipcode', params.zipCode);
        if (params.minPrice) url.searchParams.append('price_min', params.minPrice.toString());
        if (params.maxPrice) url.searchParams.append('price_max', params.maxPrice.toString());
        if (params.minSqft) url.searchParams.append('sqft_min', params.minSqft.toString());
        if (params.maxSqft) url.searchParams.append('sqft_max', params.maxSqft.toString());

        const response = await fetch(url.toString(), {
            headers: {
                'X-API-Key': apiKey,
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            throw new Error(`RealtyMole API error: ${response.status}`);
        }

        const data = await response.json() as any;
        return this.standardizeRealtyMoleData(data);
    }

    private async getEsriToken(): Promise<string> {
        const now = Date.now();
        if (this.esriToken && now < this.esriTokenExpiry) return this.esriToken;

        const response = await fetch('https://www.arcgis.com/sharing/rest/generateToken', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: new URLSearchParams({
                username: process.env.ESRI_USERNAME!,
                password: process.env.ESRI_PASSWORD!,
                referer: 'https://www.arcgis.com',
                expiration: '60',
                f: 'json'
            })
        });

        const data: any = await response.json();
        if (!data.token) throw new Error('Failed to fetch Esri access token');

        this.esriToken = data.token;
        this.esriTokenExpiry = now + data.expires * 1000;
        return this.esriToken || "";
    }

    async getATTOMProperties(params: PropertySearchParams): Promise<any> {
        try {
            const url = new URL(get_attom_properties_route);
            url.searchParams.append('postalcode', params.zipCode);
            url.searchParams.append('page', params.page.toString() || "1");
            url.searchParams.append('pageSize', params.pageSize.toString() || "20");

            if (params.minPrice) url.searchParams.append('price_min', params.minPrice.toString());
            if (params.maxPrice) url.searchParams.append('price_max', params.maxPrice.toString());
            if (params.minSqft) url.searchParams.append('sqft_min', params.minSqft.toString());
            if (params.maxSqft) url.searchParams.append('sqft_max', params.maxSqft.toString());

            const response = await fetch(url.toString(), {
                headers: {
                    'apiKey': process.env.ATTOM_API_KEY || "",
                    'Content-Type': 'application/json'
                }
            });

            if (!response.ok) {
                throw new Error(`ATTOM API error: ${response.status}`);
            }

            const data = await response.json() as any;
            return data;

        } catch (error) {

        }
    }


    async getPropertyDetails(params: {
        propertiesAddress: any[]
    }): Promise<any[]> {
        try {
            const { propertiesAddress } = params;


            const results = await Promise.all(
                propertiesAddress.map(async ({ address1, address2, geoIdv4 }) => {

                    const url = new URL(get_property_details_route);
                    url.searchParams.append("address1", address1);
                    url.searchParams.append("address2", address2);

                    // const demographyUrl = new URL(get_attom_demographic);
                    // demographyUrl.searchParams.append("geoIdv4", geoIdv4);
                    const token: string = await this.getEsriToken();


                    const response = await fetch(url.toString(), {
                        headers: {
                            apiKey: process.env.ATTOM_API_KEY || "",
                            "Content-Type": "application/json",
                        },
                    });

                    if (!response.ok) {
                        throw new Error(
                            `Failed to get property details of ${address1}, ${address2} - ${response.status}`
                        );
                    }
                    const raw: any = await response.json();

                    const longitude = raw.property[0].location.longitude;
                    const latitude = raw.property[0].location.latitude;

                    const esriResponse = await fetch('https://geoenrich.arcgis.com/arcgis/rest/services/World/geoenrichmentserver/GeoEnrichment/enrich', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                        body: new URLSearchParams({
                            token,
                            f: 'json',
                            inSR: '4326',
                            outSR: '4326',
                            returnGeometry: 'false',
                            studyAreas: JSON.stringify([{ geometry: { x: parseFloat(longitude), y: parseFloat(latitude) } }]),
                            studyAreasOptions: JSON.stringify({ areaType: "RingBuffer", bufferUnits: "esriMiles", bufferRadii: [1] }),
                            dataCollections: JSON.stringify(["KeyGlobalFacts"])
                        })
                    });

                    const response2: any = await esriResponse.json();
                    const demographic = response2.results[0].value.FeatureSet[0].features[0].attributes;
                    return this.formatAttomResponse(raw.property[0], demographic);
                })
            );

            return results;
        } catch (error) {
            console.error("🚀 ~ PropertyDataService ~ getPropertyDetails ~ error:", error);
            throw error;
        }
    }

    private formatAttomResponse(data: any, data2: any): any {
        const property = {
            attomId: data.identifier?.attomId,
            address: data.address?.oneLine,
            city: data.address?.locality,
            state: data.address?.countrySubd,
            zip: data.address?.postal1,
            latitude: data.location?.latitude,
            longitude: data.location?.longitude,
            yearBuilt: data.summary?.yearBuilt,
            propertyType: data.summary?.propertyType || "Family Property",
            sqft: data.lot?.lotSize2,
            buildingSqFt: data.building?.size?.livingSize,
            bedrooms: data.building?.rooms?.beds || 0,
            bathrooms: data.building?.rooms?.bathsTotal,
            owner: data.assessment?.owner?.owner1?.fullName,
            price: data.sale?.saleAmountData?.saleAmt,
            saleDate: data.sale?.saleTransDate,
            lastModified: data.vintage?.lastModified,
            geoIdV4: data.location?.geoIdV4?.['CO'],
            daysOnMarket: getDaysSince(data?.vintage?.pubDate),
            condition: data?.building?.construction?.condition,
            parking: data?.building?.parking?.garageType,
            description: data?.summary?.propClass
        };

        // Using only crime, weather, population data from data2
        const demographic = {
            // Crime data
            // crimeRate: data2?.crime?.crime_Index,
            // crimeIncidents: data2?.crime?.incidents,

            // Weather data
            // temperaturePerAnnual: data2.climate?.annual_Avg_Temp,
            // weatherCondition: data2.naturalDisasters?.weather_Index,
            // precipitation: data2.weather?.precipitation,
            // airQuality: data2?.airQuality?.air_Pollution_Index,
            // earthQuake: data2?.naturalDisasters?.earthquake_Index,

            // Current population/population data
            // population: data2.population?.currentPopulation,
            // populationDensity: data2.demographics?.population_Density_Sq_Mi,
            total_population: data2?.TOTPOP,
            total_house_hold: data2?.TOTHH,
            total_males: data2?.TOTMALES,
            total_females: data2?.TOTFEMALES

        };

        return { property, demographic };
    }


    /**
     * Fetches property listings from RentSpree API and standardizes the result.
     * @param params - Property search parameters.
     * @returns Standardized property search result.
     */
    private async fetchFromRentSpree(params: PropertySearchParams): Promise<PropertySearchResult> {
        const apiKey = process.env.RENTSPREE_API_KEY;
        if (!apiKey) {
            throw new Error('RentSpree API key not configured');
        }

        const response = await fetch('https://api.rentspree.com/v1/listings', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                location: params.zipCode,
                price_min: params.minPrice,
                price_max: params.maxPrice,
                size_min: params.minSqft,
                size_max: params.maxSqft,
                limit: 50
            })
        });

        if (!response.ok) {
            throw new Error(`RentSpree API error: ${response.status}`);
        }

        const data = await response.json() as any;
        return this.standardizeRentSpreeData(data);
    }


    /**
     * Transforms RealtyMole API response into a standardized property format.
     * @param data - Raw data from RealtyMole API.
     * @returns A structured property search result.
     */
    private standardizeRealtyMoleData(data: any): PropertySearchResult {
        const properties: StandardizedProperty[] = (data.listings || []).map((listing: any) => ({
            id: listing.id || `rm_${Date.now()}_${Math.random()}`,
            address: `${listing.address}, ${listing.city}, ${listing.state} ${listing.zipcode}`,
            price: listing.price || 0,
            sqft: listing.sqft || 0,
            bedrooms: listing.bedrooms || 0,
            bathrooms: listing.bathrooms || 0,
            propertyType: listing.property_type || 'Single Family',
            daysOnMarket: listing.days_on_market || 0,
            photos: listing.photos || [],
            description: listing.description || '',
            mls_id: listing.mls_id,
            lot_size: listing.lot_size,
            year_built: listing.year_built,
            latitude: listing.latitude,
            longitude: listing.longitude,
            status: listing.status || 'active'
        }));

        const averagePrice = properties.reduce((sum, p) => sum + p.price, 0) / (properties.length || 1);
        const totalSqft = properties.reduce((sum, p) => sum + p.sqft, 0);
        const pricePerSqft = totalSqft > 0 ? (properties.reduce((sum, p) => sum + (p.price * p.sqft), 0) / totalSqft) : 0;
        const medianDaysOnMarket = this.calculateMedian(properties.map(p => p.daysOnMarket));

        return {
            properties,
            totalCount: properties.length,
            marketSummary: {
                averagePrice,
                pricePerSqft,
                medianDaysOnMarket,
                inventoryLevel: properties.length > 30 ? 'High' : properties.length > 15 ? 'Moderate' : 'Low'
            }
        };
    }


    /**
     * Transforms RentSpree API response into a standardized property format.
     * @param data - Raw data from RentSpree API.
     * @returns A structured property search result.
     */
    private standardizeRentSpreeData(data: any): PropertySearchResult {
        const properties: StandardizedProperty[] = (data.listings || []).map((listing: any) => ({
            id: listing.id || `rs_${Date.now()}_${Math.random()}`,
            address: listing.full_address || listing.address,
            price: listing.rent || listing.price || 0,
            sqft: listing.square_feet || 0,
            bedrooms: listing.bedrooms || 0,
            bathrooms: listing.bathrooms || 0,
            propertyType: listing.property_type || 'Single Family',
            daysOnMarket: listing.days_on_market || 0,
            photos: listing.photos || [],
            description: listing.description || '',
            latitude: listing.latitude,
            longitude: listing.longitude,
            status: listing.status || 'active'
        }));

        const averagePrice = properties.reduce((sum, p) => sum + p.price, 0) / (properties.length || 1);
        const totalSqft = properties.reduce((sum, p) => sum + p.sqft, 0);
        const pricePerSqft = totalSqft > 0 ? (properties.reduce((sum, p) => sum + (p.price * p.sqft), 0) / totalSqft) : 0;
        const medianDaysOnMarket = this.calculateMedian(properties.map(p => p.daysOnMarket));

        return {
            properties,
            totalCount: properties.length,
            marketSummary: {
                averagePrice,
                pricePerSqft,
                medianDaysOnMarket,
                inventoryLevel: properties.length > 30 ? 'High' : properties.length > 15 ? 'Moderate' : 'Low'
            }
        };
    }


    /**
     * Calculates the median value from an array of numbers.
     * @param numbers - Array of numeric values.
     * @returns Median number.
     */
    private calculateMedian(numbers: number[]): number {
        const sorted = numbers.sort((a, b) => a - b);
        const mid = Math.floor(sorted.length / 2);
        return sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];
    }


    /**
     * Generates a unique cache key based on search parameters.
     * @param params - Property search parameters.
     * @returns A string used as cache key.
     */
    private generateCacheKey(params: PropertySearchParams): string {
        return `property_search_${JSON.stringify(params)}`;
    }



    /**
     * Retrieves a cached result if it exists and hasn't expired.
     * @param key - Cache key.
     * @returns Cached property result or null.
     */
    private getCached(key: string): PropertySearchResult | null {
        const cached = this.cache.get(key);
        if (cached && Date.now() - cached.timestamp < this.cacheTimeout) {
            return cached.data;
        }
        if (cached) {
            this.cache.delete(key);
        }
        return null;
    }


    /**
     * Stores property data in cache with a timestamp.
     * @param key - Cache key.
     * @param data - Property result to cache.
     */
    private setCache(key: string, data: PropertySearchResult): void {
        this.cache.set(key, { data, timestamp: Date.now() });
    }
}

export const propertyDataService = new PropertyDataService();
