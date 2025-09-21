import { ValidationError } from 'sequelize';
import { Table, Model, Column, DataType, Sequelize, BelongsTo } from 'sequelize-typescript';
import validator from 'validator'; // For email validation
import User from './userModel';

interface IChat {
  id: number;
  senderId: number;
  receiverId: number;
  createdAt: string;
  modifiedAt: string;
}

@Table({
  tableName: 'chats',
})
export default class Chat extends Model<IChat> {
  @Column({ type: DataType.INTEGER, autoIncrement: true, primaryKey: true, allowNull: false })
  declare id: number;

  @Column({ type: DataType.INTEGER, allowNull: false })
  declare senderId: number;

  @Column({ type: DataType.INTEGER, allowNull: false })
  declare receiverId: number;

  @BelongsTo(() => User, { foreignKey: 'senderId' })
  senderName?: User;

  @BelongsTo(() => User, { foreignKey: 'receiverId' })
  receiverName?: User;

  // Validate the user (combines built-in and custom validations)
  public async validateUser(this: Chat): Promise<ValidationError | null> {
    const errors: ValidationError = new ValidationError('User validation failed', []);

    // Built-in validation errors (automatically added to `errors`)
    try {
      await this.validate(); // Run built-in Sequelize validation
    } catch (error) {
      if (error instanceof ValidationError) {
        errors.errors.push(...error.errors); // Add built-in errors
      } else {
        throw error; // Re-throw non-validation errors
      }
    }

    // Custom validation logic
    const customErrors = await this.validateCustom();
    if (customErrors.length > 0) {
      //errors.errors.push(...customErrors.map((error) => new ValidationError(error))); // Add custom errors
    }

    if (errors.errors.length === 0) {
      return null; // No validation errors found
    }

    return errors; // Return the ValidationError object with all errors
  }

  // (Optional) Custom validation method for additional checks
  public async validateCustom(this: Chat): Promise<string[]> {
    const errors: string[] = [];
    // Add custom validation logic here, e.g., password complexity
    // You can access the model's data using `this.name`, `this.email`, etc.
    return errors;
  }
}

