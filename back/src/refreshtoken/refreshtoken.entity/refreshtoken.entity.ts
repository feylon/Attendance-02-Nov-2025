import { User } from "src/user/user.entity/user.entity";
import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: 'refreshtoken' })
export class RefreshToken {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ type: "text", nullable: false })
    token: string;

    @CreateDateColumn()
    createdAt: Date;


    // RefreshToken[] => User N:1
    @ManyToOne(() => User, ((user) => user.refreshtokens), { onDelete: "CASCADE" })
    user: User;
}