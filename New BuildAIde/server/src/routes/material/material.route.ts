import express from "express";
import {
  getMaterialPrices,
  getMaterialPricesFallback,
  getLegacyMaterialPrices,
  getMaterialInsights,
  handleGetMaterialCategories,
  handleDeleteAllMaterialCategories,
  handleDeleteMaterialCategory,
  handleGetAllMaterialPrices,
  handleGetMaterialPriceById,
  handleCreateMaterialPrice,
  handleUpdateMaterialPrice,
  handleDeleteMaterialPrice,
  handleDeleteAllMaterialPrices,
} from "../../controllers/material/material.controller.js";

const materialRoutes = express.Router();

materialRoutes.get("/material-prices", getMaterialPrices);
materialRoutes.get("/material-prices-fallback", getMaterialPricesFallback); // optional backup
materialRoutes.get("/material-prices-legacy", getLegacyMaterialPrices);
materialRoutes.get("/material-insights", getMaterialInsights);
materialRoutes.get("/material-categories", handleGetMaterialCategories);
materialRoutes.delete('/material-categories', handleDeleteAllMaterialCategories);
materialRoutes.delete('/material-categories/:category', handleDeleteMaterialCategory);

materialRoutes.get('/material-prices/all', handleGetAllMaterialPrices);
materialRoutes.get('/material-prices/:id', handleGetMaterialPriceById);
materialRoutes.post('/material-prices', handleCreateMaterialPrice);
materialRoutes.put('/material-prices/:id', handleUpdateMaterialPrice);
materialRoutes.delete('/material-prices/:id', handleDeleteMaterialPrice);
materialRoutes.delete('/material-prices', handleDeleteAllMaterialPrices);



export default materialRoutes;
