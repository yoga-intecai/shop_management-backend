import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

export enum shopGrocery {
    Fruit = "fruit",
    Vegetable = "Vegetable",
}
@Entity()
export class ShopGrocery {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: "varchar", length: 100 })
    name!: string;

    @Column()
    groceryId!: number;

    @Column()
    shopId!: string;

    @Column("decimal")
    price!: number;





}