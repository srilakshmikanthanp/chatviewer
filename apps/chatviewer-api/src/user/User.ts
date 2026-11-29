// Copyright (c) 2022 Sri Lakshmi Kanthan P
//
// This software is released under the MIT License.
// https://opensource.org/licenses/MIT

import { JWT_EXPIRATION_TIME } from "../constants";
import { IJwtAuthPayload } from "../types/jwt";
import { sequelize } from "../database";
import * as jwt from "jsonwebtoken";
import Chat from "../chat/Chat";
import * as env from "../env/env";

import {
  DataTypes,
  Model,
  InferAttributes,
  InferCreationAttributes,
  CreationOptional,
  HasManyAddAssociationMixin,
  HasManyCountAssociationsMixin,
  HasManyCreateAssociationMixin,
  HasManyGetAssociationsMixin,
  HasManyHasAssociationMixin,
  HasManyRemoveAssociationMixin
} from "sequelize";

class User extends Model<InferAttributes<User>, InferCreationAttributes<User>> {
  declare createChat  : HasManyCreateAssociationMixin<Chat>;
  declare getChats    : HasManyGetAssociationsMixin<Chat>;
  declare addChat     : HasManyAddAssociationMixin<Chat, number>;
  declare removeChat  : HasManyRemoveAssociationMixin<Chat, number>;
  declare hasChat     : HasManyHasAssociationMixin<Chat, number>;
  declare countChats  : HasManyCountAssociationsMixin;

  declare userId      : CreationOptional<number>;
  declare name        : string;
  declare email       : string;
  declare createdAt   : CreationOptional<Date>;
  declare updatedAt   : CreationOptional<Date>;

  createAuthJwtToken = async (): Promise<string> => {
    const payload: IJwtAuthPayload = {
      userId: this.userId,
      name: this.name,
      email: this.email,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt
    };

    return jwt.sign(payload, env.getJwtSecret(), {
      expiresIn: JWT_EXPIRATION_TIME
    });
  }
}

User.init({
  userId: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  createdAt: {
    type: DataTypes.DATE,
    allowNull: false
  },
  updatedAt: {
    type: DataTypes.DATE,
    allowNull: false
  }
}, { sequelize });

User.hasMany(Chat, {
  foreignKey  : { name: "userId", allowNull: false },
  constraints : false
});

export default User;
