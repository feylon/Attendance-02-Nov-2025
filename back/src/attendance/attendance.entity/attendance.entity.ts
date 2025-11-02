import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { attendance_status } from "../type/attendance"
import { Employee } from "src/employee/employee.entity/employee.entity";

@Entity({ name: "attendance" })
export class Attendance {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ type: "timestamptz", nullable: false })
    check_in: Date;

    @Column({ type: "timestamptz", nullable: true })
    check_out: Date | null;

    @Column({type :"enum", enum : attendance_status})
    status: string;
    
    @Column({type : "text", nullable : true})
    reason?: string;

    // N : 1 attendance => employee
    @ManyToOne(()=>Employee, ((employee)=>employee.attendance), {onDelete : "CASCADE"})
    employee : Employee
}