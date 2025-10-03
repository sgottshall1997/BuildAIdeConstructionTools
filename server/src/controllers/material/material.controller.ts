import { db } from "../../database/index.js";
import { generateSpenceTheBuilderResponse } from "../../services/ai/ai.service.js";
import { getMarketData } from "../../services/market-data/marketData.service.js";
import { checkCategoryExistence, createCategory, createMaterialPrice, deleteAllCategories, deleteAllMaterialPrices, deleteMaterialPrice, getAllMaterialPrices, getMaterialCategories, getMaterialPriceById, handleDeleteCategory, updateMaterialPrice } from "../../services/material/index.js";
import { ApiError } from "../../utils/ApiError.js";
import { ApiResponse } from "../../utils/ApiResponse.js";
import { Request, Response } from "express";
import fs from "fs";
import path from "path";

export const getMaterialPrices = async (req: Request, res: Response) => {
    try {

        const { category } = req.query;
        console.log("🚀 ~ getMaterialPrices ~ category:", category)

        const marketData = await getMarketData({ category });
        res.json(marketData);
    } catch (error) {
        console.error("Error fetching material prices:", error);
        res.status(500).json({ error: "Failed to fetch material prices" });
    }
};

export const getMaterialPricesFallback = async (req: Request, res: Response) => {
    try {
        const dataPath = path.join(__dirname, "../data/marketData.json");

        if (fs.existsSync(dataPath)) {
            const data = JSON.parse(fs.readFileSync(dataPath, "utf8"));
            res.json(data.materialPrices || []);
            return
        }

        const fallbackPrices = [
            { id: "lumber-2x4", name: "Lumber 2x4x8", category: "framing", currentPrice: 8.97, previousPrice: 8.45, unit: "board", trend: "up", changePercent: 6.2, lastUpdated: new Date().toISOString() },
            { id: "osb-sheathing", name: "OSB Sheathing 7/16\"", category: "framing", currentPrice: 45.99, previousPrice: 43.50, unit: "sheet", trend: "up", changePercent: 5.7, lastUpdated: new Date().toISOString() },
            { id: "ready-mix", name: "Ready Mix Concrete", category: "concrete", currentPrice: 165.00, previousPrice: 158.00, unit: "cubic yard", trend: "up", changePercent: 4.4, lastUpdated: new Date().toISOString() },
        ];
        res.json(fallbackPrices);
    } catch (error) {
        console.error("Fallback price error:", error);
        res.status(500).json({ error: "Failed to load fallback material prices" });
    }
};

export const getLegacyMaterialPrices = async (req: Request, res: Response) => {
    try {
        res.setHeader("Content-Type", "application/json");
        const legacyPrices = [
            { id: "lumber-2x4", name: "Lumber 2x4x8", category: "framing", currentPrice: 8.97, previousPrice: 8.45, unit: "board", source: "Home Depot", lastUpdated: new Date().toISOString(), trend: "up", changePercent: 6.2 },
            { id: "ready-mix", name: "Ready Mix Concrete", category: "concrete", currentPrice: 165.00, previousPrice: 158.00, unit: "cubic yard", source: "Local Supplier", lastUpdated: new Date().toISOString(), trend: "up", changePercent: 4.4 },
            { id: "romex-12-2", name: "Romex 12-2 Wire", category: "electrical", currentPrice: 1.89, previousPrice: 1.75, unit: "linear ft", source: "Home Depot", lastUpdated: new Date().toISOString(), trend: "up", changePercent: 8.0 },
        ];
        res.json(legacyPrices);
    } catch (error) {
        console.error("Legacy prices error:", error);
        res.status(500).json({ error: "Failed to fetch legacy prices" });
    }
};

export const getMaterialInsights = async (req: Request, res: Response) => {
    try {
        const prompt = `You are a senior cost estimator for a residential construction company in Maryland. Based on current material pricing trends, provide market insights in this exact JSON format:

{
  "summary": "Brief summary of current market conditions (2-3 sentences)",
  "forecast": "Price forecast for next 30-60 days (2-3 sentences)", 
  "recommendations": ["Actionable recommendation 1", "Actionable recommendation 2", "Actionable recommendation 3"],
  "updatedAt": "${new Date().toISOString()}"
}

Current trends: Lumber and OSB prices up 5-6%, copper surging 10% due to supply constraints, concrete costs rising 4% due to increased demand, roofing materials stable with slight increases.`;

        const aiResponse = await generateSpenceTheBuilderResponse(prompt, null, []);

        try {
            const insights = JSON.parse(aiResponse);
            res.json(insights);
        } catch {
            res.json({
                summary: "Material prices continue to show upward pressure across most categories.",
                forecast: "Expect continued volatility for copper and structural materials in the next 30–60 days.",
                recommendations: [
                    "Lock in copper pricing for plumbing jobs",
                    "Order framing lumber early to avoid cost surges",
                    "Reevaluate budget assumptions for Q3 bids"
                ],
                updatedAt: new Date().toISOString()
            });
        }
    } catch (error) {
        console.error("Material insight generation failed:", error);
        res.json({
            summary: "Material prices continue to show upward pressure across most categories.",
            forecast: "Expect continued volatility for copper and structural materials in the next 30–60 days.",
            recommendations: [
                "Lock in copper pricing for plumbing jobs",
                "Order framing lumber early to avoid cost surges",
                "Reevaluate budget assumptions for Q3 bids"
            ],
            updatedAt: new Date().toISOString()
        });
    }
};


export const handleGetMaterialCategories = async (req: Request, res: Response) => {
    try {
        const resp = await getMaterialCategories();
        res.status(200).json(new ApiResponse(resp, 'Fetch categories successful'));
        return;
    } catch (error) {
        console.log("🚀 ~ getMaterialCategories ~ error:", error);
        res.status(500).json(new ApiError(500, 'Failed to fetch categories', error));
    }
};

export const handleDeleteAllMaterialCategories = async (req: Request, res: Response) => {
    try {

        const resp = await getMaterialCategories();
        if (resp.length === 0) {
            res.json(new ApiResponse(null, 'No categories exist'));
            return;
        }

        const result = await deleteAllCategories();

        if (!result) throw new Error('Failed to delete all categories');

        res.json(new ApiResponse(
            null,
            'All material categories deleted successfully'
        ));
    } catch (error) {
        console.log("🚀 ~ handleDeleteAllMaterialCategories ~ error:", error);
        res.status(500).json(new ApiError(500, 'Failed to delete all categories', error));
    }
};

export const handleDeleteMaterialCategory = async (req: Request, res: Response) => {
    try {
        const { category } = req.params;

        if (!category) {
            res.status(400).json(new ApiError(400, 'Category value is required'));
            return;
        }

        // Check if the category exists
        const existing = await checkCategoryExistence(category)

        if (existing.length === 0) {
            res.status(404).json(new ApiResponse(null, `Category "${category}" not found`));
            return;
        }

        // Delete the category
        const deleted = await handleDeleteCategory(category);

        if (deleted.rowCount === 0) {
            res
                .status(404)
                .json(new ApiResponse(null, `No category found with value "${category}"`));
            return;
        }

        res.json(new ApiResponse(null, `Category "${category}" deleted successfully`));
    } catch (error) {
        console.error('❌ Error deleting category:', error);
        res.status(500).json(new ApiError(500, 'Failed to delete category', error));
    }
};


export const handleGetAllMaterialPrices = async (_: Request, res: Response) => {
    try {
        const prices = await getAllMaterialPrices();
        res.json(new ApiResponse(prices, 'Material prices fetched successfully'));
    } catch (error) {
        res.status(500).json(new ApiError(500, 'Failed to fetch prices', error));
    }
};

export const handleGetMaterialPriceById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const price = await getMaterialPriceById(Number(id));

        if (price.length === 0) {
            res.status(404).json(new ApiResponse(null, `Price ID ${id} not found`));
            return
        }

        res.json(new ApiResponse(price, 'Material price fetched'));
    } catch (error) {
        res.status(500).json(new ApiError(500, 'Failed to fetch price', error));
    }
};

export const handleCreateMaterialPrice = async (req: Request, res: Response) => {
    try {
        const { category } = req.body;

        // Check if category exists
        const exists = await checkCategoryExistence(category);

        if (!exists.length) {
            // Create the category if it doesn't exist (capitalize name)
            await createCategory({
                id: category,
                name: category.charAt(0).toUpperCase() + category.slice(1)
            });
        }

        // Now create the price
        const price = await createMaterialPrice(req.body);

        res.status(201).json(new ApiResponse(price, 'Material price created'));
    } catch (error) {
        console.log("🚀 ~ handleCreateMaterialPrice ~ error:", error);
        res.status(500).json(new ApiError(500, 'Failed to create price', error));
    }
};

export const handleUpdateMaterialPrice = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const updated = await updateMaterialPrice(Number(id), req.body);

        if (updated.length === 0) {
            res.status(404).json(new ApiResponse(null, `Price ID ${id} not found`));
            return
        }

        res.json(new ApiResponse(updated, 'Material price updated'));
    } catch (error) {
        res.status(500).json(new ApiError(500, 'Failed to update price', error));
    }
};

export const handleDeleteMaterialPrice = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const deleted = await deleteMaterialPrice(Number(id));

        if (!deleted) {
            res.status(404).json(new ApiResponse(null, `Price ID ${id} not found`));
            return
        }

        res.json(new ApiResponse(null, `Price ID ${id} deleted`));
    } catch (error) {
        res.status(500).json(new ApiError(500, 'Failed to delete price', error));
    }
};

export const handleDeleteAllMaterialPrices = async (_: Request, res: Response) => {
    try {
        const all = await getAllMaterialPrices();

        if (all.length === 0) {
            res.json(new ApiResponse(null, 'No material prices to delete'));
            return
        }

        await deleteAllMaterialPrices();
        res.json(new ApiResponse(null, 'All material prices deleted'));
    } catch (error) {
        res.status(500).json(new ApiError(500, 'Failed to delete all prices', error));
    }
};
