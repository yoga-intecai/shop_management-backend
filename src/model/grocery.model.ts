import{
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
} from "typeorm";
@Entity("groceries")
export class Grocery{
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({type: "varchar", length: 100})
    name!: string;

    @Column({type: "varchar",length: 50})
    type!: string; 

    @CreateDateColumn()
    createdAt!: Date;

    @UpdateDateColumn()
    updatedAt!: Date;
}