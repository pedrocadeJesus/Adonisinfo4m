import { BaseModel, column, hasMany } from '@ioc:Adonis/Lucid/Orm'
import Loan from './loan.js'

export default class Book extends BaseModel {
  static query() {
      throw new Error('Method not implemented.')
  }
  static findOrFail(id: any) {
      throw new Error('Method not implemented.')
  }
  static create(data: any) {
      throw new Error('Method not implemented.')
  }
  static all() {
      throw new Error('Method not implemented.')
  }
  @column({ isPrimary: true })
    public id!: number

  @column()
    public title!: string

  @column()
    public isbn!: string

  @column()
    public authors!: string

  @column()
    public publisher!: string

  @column()
    public year!: number

  @column()
    public edition!: string

  @column()
    public pages!: number

  @column()
    public category!: string

  @column()
    public quantity!: number

  @column()
    public shelfLocation!: string

  @hasMany(() => Loan)
    public loans!: typeof Loan[]
}
