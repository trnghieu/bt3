import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../config/db";

export interface IUserAttributes {
  id?: number;
  email: string;
  first_name: string;
  last_name: string;
  address: string;
}

export interface IUserCreationAttributes
  extends Optional<IUserAttributes, "id"> {}

class User
  extends Model<IUserAttributes, IUserCreationAttributes>
  implements IUserAttributes
{
  public id!: number;
  public email!: string;
  public first_name!: string;
  public last_name!: string;
  public address!: string;
}

User.init(
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    first_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    last_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    address: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: "users",
    timestamps: false,
  }
);

export default User;
