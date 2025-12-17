import { BaseModel, column, belongsTo, BelongsTo } from '@ioc:Adonis/Lucid/Orm'
import Loan from './loan.js'

export default class Fine extends BaseModel {
  @column({ isPrimary: true })
    public id!: number

  @column()
    public loanId!: number

  @column()
    public amount!: number

  @column()
    public paid!: boolean

  @belongsTo(() => Loan)
  public loan: BelongsTo<typeof Loan>
}
