import { ValidationError } from 'sequelize';
import { Table, Model, Column, DataType, Sequelize } from 'sequelize-typescript';
import validator from 'validator'; // For email validation

interface IUserSession {
  id: number;
  userId: number;
  sessionToken: string;
  expireAt: string;
  ipAddress: string
  validateTime: string
  createdAt: string;
  modifiedAt: string;
}

@Table({
  tableName: 'usersessions',
})
export default class UserSession extends Model<IUserSession> {
  @Column({ type: DataType.INTEGER, autoIncrement: true, primaryKey: true, allowNull: false })
  declare id: number;

  @Column({ type: DataType.INTEGER, allowNull: false })
  declare userId: number;

  @Column({ type: DataType.STRING, allowNull: false })
  declare sessionToken: string;

  @Column({ type: DataType.DATE, allowNull: false })
  declare expireAt: string;

  @Column({ type: DataType.STRING, allowNull: false })
  declare ipAddress: string

  @Column({ type: DataType.BOOLEAN, allowNull: false })
  declare isLogout: boolean;



  // Validate the user (combines built-in and custom validations)
  public async validateUser(this: UserSession): Promise<ValidationError | null> {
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
  public async validateCustom(this: UserSession): Promise<string[]> {
    const errors: string[] = [];
    // Add custom validation logic here, e.g., password complexity
    // You can access the model's data using `this.name`, `this.email`, etc.
    return errors;
  }
}

