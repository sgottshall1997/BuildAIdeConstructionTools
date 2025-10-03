import 'dotenv/config';
import { db } from '../database/index.js';
import { material_categories } from '../schema/schema.js';
const seedCategories = async () => {
    await db.transaction(async (tx) => {
        await tx.insert(material_categories).values([
            { id: 'framing', name: 'Framing' },
            { id: 'roofing', name: 'Roofing' },
            { id: 'plumbing', name: 'Plumbing' },
            { id: 'electrical', name: 'Electrical' },
            { id: 'interior-finishes', name: 'Interior Finishes' },
            { id: 'concrete-masonry', name: 'Concrete & Masonry' },
            { id: 'drywall', name: 'Drywall & Insulation' },
            { id: 'paint', name: 'Paint & Coatings' },
            { id: 'misc', name: 'Miscellaneous' },
            { id: "hvac", name: "HVAC & Ventilation" },
            { id: "flooring", name: "Flooring & Tiles" },
            { id: "paint", name: "Paint & Coatings" },
            { id: "hardware", name: "Hardware & Fasteners" },
            { id: "landscape", name: "Landscape & Sitework" }
        ]);
    });

    console.log("✅ Seeded material categories");
};

seedCategories()
    .then(() => process.exit(0))
    .catch((err) => {
        console.error("❌ Seeder failed:", err.message);
        process.exit(1);
    });
