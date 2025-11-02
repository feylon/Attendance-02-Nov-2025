import { Attendance } from "src/attendance/attendance.entity/attendance.entity";
import { Department } from "src/department/department.entity/department.entity";
import { Leaves } from "src/leaves/leaves.entity/leaves.entity";
import { User } from "src/user/user.entity/user.entity";
import { Column, CreateDateColumn, Entity, JoinColumn, JoinTable, ManyToOne, OneToMany, OneToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: 'employee' })
export class Employee {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ length: 500, nullable: false })
    firstname: string;

    @Column({ length: 500, nullable: false })
    lastname: string;

    @Column({ length: 500, nullable: false })
    position: string;

    @Column({  nullable: false, default : true })
    status: boolean;

    @Column({  nullable: false, default : false })
    delete: boolean

    @CreateDateColumn()
    createdAt: Date;
    // 1:1 User <=> Employee
    @OneToOne(() => User, ((user) => user.employee), { cascade: true })
    @JoinColumn()
    user: User


    // N:1 employee[] => department
    @ManyToOne(() => Department, ((department) => department.employees), { onDelete: "CASCADE" })
    department: Department

    // N : 1  leaves[] => employee
    @OneToMany(() => Leaves, ((leaves) => leaves.employee), { cascade: true })
    leaves: Leaves[];

    // 1 : N   employee => attendance[]
    @OneToMany(() => Attendance, ((attendance) => attendance.employee), { cascade: true })
    attendance: Attendance[]
}