import { BeforeInsert, BeforeUpdate, Column, CreateDateColumn, Entity, JoinTable, ManyToOne, OneToMany, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { role } from "./user.type";
import { RefreshToken } from "src/refreshtoken/refreshtoken.entity/refreshtoken.entity";
import { Employee } from "src/employee/employee.entity/employee.entity";
import * as bcrypt from "bcrypt"

@Entity({ name: "users" })
export class User {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ nullable: false, unique: true })
    username: string;

    @Column({ type: "text", nullable: false })
    password_hash: string;


    @Column({ type: 'enum', enum: role })
    role: string;

    @Column({ default: '/pictures/f81d4fae-7dec-11d0-a765-00a0c91e6bf6.jpg', length: 500 })
    profileImg: string;

    @CreateDateColumn()
    createdAt: Date;

    // RefreshToken[] => User N:1
    @OneToMany(() => RefreshToken, ((refreshtoken) => refreshtoken.token), { cascade: true })
    refreshtokens: RefreshToken[]

    // 1:1 User <=> Employee
    @OneToOne(() => Employee, ((employee) => employee.user))
    employee: Employee;

    async hashPasswordFunction(password: string): Promise<string> {
        const salt = bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, 10);
        return hashedPassword;
    }


    @BeforeInsert()
    @BeforeUpdate()
    async BeforeInsert() {
        if (this.password_hash) {
            this.password_hash = await this.hashPasswordFunction(this.password_hash);
        }
    }
}