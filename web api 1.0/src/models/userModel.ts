import { Table, Model, Column, DataType, HasMany, BelongsTo, HasOne } from 'sequelize-typescript';
import Chat from './chatModel';

interface IUser {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  password: number;
  isActive: boolean;
  isDelete: boolean;
  createdDate: Date;
  modifiedDate: Date;
  createdBy: number;
  updatedBy: number;
}

@Table({
  tableName: 'users',
})
export default class User extends Model<IUser> {
  @Column({ type: DataType.INTEGER, autoIncrement: true, primaryKey: true, allowNull: false })
  declare id: number;
  @Column({ type: DataType.STRING, allowNull: false })
  declare firstName: string;

  @Column({ type: DataType.STRING, allowNull: false })
  declare lastName: string;

  @Column({ type: DataType.STRING(400), allowNull: false })
  declare email: string;

  @Column({ type: DataType.STRING(400), allowNull: false })
  declare password: string;

  @Column({ type: DataType.BOOLEAN, allowNull: true, defaultValue: true })
  declare isActive: boolean;

  @Column({ type: DataType.BOOLEAN, allowNull: true, defaultValue: false })
  declare isDelete: boolean;

  @Column({ type: DataType.INTEGER })
  declare createdBy: number;

  @Column({ type: DataType.INTEGER })
  declare updatedBy: number;

  @HasOne(() => Chat, { foreignKey: 'senderId' })
  senderName?: Chat;

  @HasOne(() => Chat, { foreignKey: 'receiverId' })
  receiverName?: Chat;

}
