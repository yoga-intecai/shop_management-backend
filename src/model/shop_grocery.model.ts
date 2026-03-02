import{Entity,PrimaryGeneratedColumn,Column,CreateDateColumn,UpdateDateColumn,} from "typeorm";

@Entity("Shops_Groceries")
export class Shop_Grocery{
    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    shopId!: string;

    @Column()
    groceryId!: number;

    @Column({type:"float"})
    price!:number;

    @CreateDateColumn()
    createdAt!: Date;

    @UpdateDateColumn()
    updatedAt!: Date;
    
}