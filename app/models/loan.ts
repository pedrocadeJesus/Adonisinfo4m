import { BaseModel, column, belongsTo, BelongsTo } from '@ioc:Adonis/Lucid/Orm'
import User from './user.js'
import Book from './book.js'

export default class Loan extends BaseModel {
  @column({ isPrimary: true })
    public id!: number

  @column()
    public userId!: number

  @column()
    public bookId!: number

  @column()
    public borrowedAt!: Date

  @column()
    public dueDate!: Date

  @column()
  public returnedAt?: Date

  @belongsTo(() => User)
  public user: BelongsTo<typeof User>

  @belongsTo(() => Book)
  public book: BelongsTo<typeof Book>
}
