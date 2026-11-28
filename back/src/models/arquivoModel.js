import { DataTypes } from "sequelize";
import { conn } from "../config/conn.js";
import { registroModel } from "./registroModel.js";

// vídeos, documentos e links de um registro
// caminho: nome do arquivo na pasta public (ou o endereço, quando for link)
export const arquivoModel = conn.define(
    "arquivos",
    {
        tipo: {
            type: DataTypes.STRING,
            allowNull: false
        },
        nome: {
            type: DataTypes.STRING
        },
        caminho: {
            type: DataTypes.TEXT,
            allowNull: false
        }
    }
)

registroModel.hasMany(arquivoModel, { as: "arquivos", foreignKey: "registroId", onDelete: "CASCADE" })
arquivoModel.belongsTo(registroModel, { foreignKey: "registroId" })
