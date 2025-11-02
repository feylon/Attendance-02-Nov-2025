import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import  {status} from "../type/leavetypes"
import { Employee } from "src/employee/employee.entity/employee.entity";

@Entity({ name: 'leaves' })

export class Leaves {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({type : "date", nullable : true})
    start_date: Date;

    @Column({type : "date", nullable : true})
    end_date: Date;
    
    @Column({type : "text", nullable : false})
    type: string;

    @Column({type : "enum", enum : status})
    status: string;

    @Column({type : "text"})
    reason: string;

    @CreateDateColumn()
    createdAt: Date;

    @ManyToOne(()=>Employee, (employee)=>employee.leaves, {onDelete : 'CASCADE'})
    employee : Employee
}