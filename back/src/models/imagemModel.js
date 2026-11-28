import { DataTypes } from "sequelize";
import { conn } from "../config/conn.js";
import { registroModel } from "./registroModel.js";

// imagens de um registro (um registro pode ter várias imagens)
export const imagemModel = conn.define(
    "imagens",
    {
        imagem: {
            type: DataTypes.STRING, // nome do arquivo na pasta public (imagem-123.png)
            allowNull: false
        }
    },
    {
        timestamps: false
    }
)

registroModel.hasMany(imagemModel, { as: "imagens", foreignKey: "registroId", onDelete: "CASCADE" })
imagemModel.belongsTo(registroModel, { foreignKey: "registroId" })
