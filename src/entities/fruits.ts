import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, } from "typeorm";

@Entity()
export class Fruits {
    @PrimaryGeneratedColumn()
    id !: number;
    @Column()
    shopId!: string;
    @Column()
    name!: string;
    @Column("decimal", { precision: 10, scale: 2 })
    price!: number;
    @CreateDateColumn() 
    CreatedAt!: Date;
    @UpdateDateColumn()
    UpdatedAt!: Date;
}