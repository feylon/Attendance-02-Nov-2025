import { Employee } from "src/employee/employee.entity/employee.entity";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: "department" })
export class Department {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({type : "varchar", unique : true, nullable : false})
    name : string;

    @Column({type : "text", nullable : false, default : " "})
    description : string;

    // N:1 employee[] => department
    @OneToMany(()=>Employee, ((employee)=>employee.department), {cascade : true})
    employees : Employee[]
}