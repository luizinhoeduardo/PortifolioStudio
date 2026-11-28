import { DataTypes } from "sequelize";
import { conn } from "../config/conn.js";

// cada registro é uma "ficha" do portfólio
// curso: sesi ou senai | secao: "area.atividade" (ex.: linguagens.crit) | bimestre: 0 (anual) ou 1 a 4
// campos: textos preenchidos no formulário (JSON)
export const registroModel = conn.define(
    "registros",
    {
        curso: {
            type: DataTypes.STRING,
            allowNull: false
        },
        secao: {
            type: DataTypes.STRING,
            allowNull: false
        },
        bimestre: {
            type: DataTypes.INTEGER,
            defaultValue: 0
        },
        campos: {
            type: DataTypes.JSON
        }
    }
)
