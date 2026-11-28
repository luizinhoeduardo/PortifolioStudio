import { DataTypes } from "sequelize";
import { conn } from "../config/conn.js";

export const alunoModel = conn.define(
    "alunos",
    {
        nome: {
            type: DataTypes.STRING,
            allowNull: false
        },
        serie: {
            type: DataTypes.STRING
        },
        turma: {
            type: DataTypes.STRING
        },
        itinerario: {
            type: DataTypes.STRING
        }
    }
)
