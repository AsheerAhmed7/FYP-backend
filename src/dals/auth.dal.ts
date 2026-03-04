import prisma from "../config/prisma";
import { SignupDTO } from "../dtos/authDTO";

export const findUserByEmail = (email: string) =>
  prisma.user.findUnique({ where: { email } });

export const findUserById = (id: string) =>
  prisma.user.findUnique({ where: { id } });

export const createUserWithRole = async (data: SignupDTO) => {
  return prisma.$transaction(async (tx: any) => {
    const user = await tx.user.create({
      data: {
        name: data.name,
        email: data.email,
        password: data.password,
        phone: data.phone,
        gender: data.gender,
        dob: data.dob ? new Date(data.dob) : undefined,
        profilePicUrl: data.profilePicUrl,
        address: data.address,
        role: data.role,
      },
    });

    if (data.role === "CLIENT") {
      await tx.client.create({ data: { userId: user.id } });
    } else if (data.role === "LAWYER") {
      await tx.lawyer.create({
        data: {
          userId: user.id,
          specialization: data.specialization as any,
          bio: data.bio,
          experienceYears: data.experienceYears,
          consultationFee: data.consultationFee,
          certificates: data.certificates || [],
        },
      });
    }

    return user;
  });
};
