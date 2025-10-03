import { db } from '../../database/index.js';
import { eq, sql } from 'drizzle-orm';
import { material_categories, material_prices } from '../../schema/schema.js';

export const getMaterialCategories = async () => {
    try {
        const data = await db.select().from(material_categories);
        return data;
    } catch (error) {
        console.log("🚀 ~ constgetMaterialCategories= ~ error:", error)
        throw error;
    }
}

export const deleteAllCategories = async () => {
    try {
        const result = await db.delete(material_categories).where(sql`TRUE`);
        return result;
    } catch (error) {
        throw error;
    }
};


export const handleDeleteCategory = async (category: string) => {
    try {
        const result = await db
            .delete(material_categories)
            .where(eq(material_categories.id, category));

        return result;
    } catch (error) {
        console.log("🚀 ~ handleDeleteCategory ~ error:", error);
        throw error;

    }
}

export const checkCategoryExistence = async (category: string) => {
    try {
        const result = await db
            .select()
            .from(material_categories)
            .where(eq(material_categories.id, category));
        console.log("🚀 ~ checkCategoryExistence ~ result:", result)

        return result;
    } catch (error) {
        console.log("🚀 ~ checkCategoryExistence ~ error:", error)
        throw error;
    }
}

export const createCategory = async (category: { id: string; name: string }) => {
    try {
        const result = await db.insert(material_categories).values(category).returning();
        return result[0];
    } catch (error) {
        console.log("🚀 ~ createCategory ~ error:", error);
        throw error;
    }
};




export const getAllMaterialPrices = async () => {
    try {
        return await db.select().from(material_prices);
    } catch (error) {
        console.log("🚀 ~ getAllMaterialPrices ~ error:", error);
        throw error;
    }
};

export const getMaterialPriceById = async (id: number) => {
    try {
        return await db.select().from(material_prices).where(eq(material_prices.id, id));
    } catch (error) {
        throw error;
    }
};

export const createMaterialPrice = async (payload: typeof material_prices.$inferInsert) => {
    try {
        return await db.insert(material_prices).values(payload).returning();
    } catch (error) {
        throw error;
    }
};

export const updateMaterialPrice = async (id: number, payload: Partial<typeof material_prices.$inferInsert>) => {
    try {
        return await db.update(material_prices).set(payload).where(eq(material_prices.id, id)).returning();
    } catch (error) {
        throw error;
    }
};

export const deleteMaterialPrice = async (id: number) => {
    try {
        return await db.delete(material_prices).where(eq(material_prices.id, id));
    } catch (error) {
        throw error;
    }
};

export const deleteAllMaterialPrices = async () => {
    try {
        return await db.delete(material_prices).where(sql`TRUE`);
    } catch (error) {
        throw error;
    }
};
