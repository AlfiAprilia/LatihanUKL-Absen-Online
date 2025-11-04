import { PrismaClient } from '@prisma/client';
import md5 from 'md5';
const prisma = new PrismaClient();

export const getAllUser = async (req, res) => {
    try {
        const result = await prisma.user.findMany()
        res.status(200).json(result)
    } catch (error) {
        res.status(500).json({ msg: error.message })
    }
}

//getbykode -> parameter
export const getUserById = async (req, res) => {
    try {
        const result = await prisma.user.findUnique({
            where: {
                User_id: Number(req.params.User_id)
            }
        })
        console.log(req.params)
        res.status(200).json(result)
    } catch (error) {
        res.status(404).json({ msg: error.message })
    }
}

//add -> req.body
export const addUser = async (req, res) => {
  const {Name, Username, Password, role } = req.body;
  try {
    const result = await prisma.user.create({
      data: {
        Name : Name,
        Username : Username,
        Password : md5(Password),
        role : role    
      },
    });
    res.status(201).json({
      message: "User berhasil ditambahkan",
      data: result,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

//Update -> pakai parameter dan req.body
export const editUser = async (req, res) => {
    const {Name, Username, Password, role } = req.body;
    try {
        const result = await prisma.user.update({
            where: {
                User_id: Number(req.params.User_id)
            },
            data: {
                Name : Name,
                Username : Username,
                Password : md5(Password),
                role : role
            }
        })
        console.log(req.params)
        res.status(200).json(
            {
                message: "pengguna berikut berhasil rubah",
                data: result
            }
        )
    } catch (error) {
        res.status(400).json({ msg: error.message })
    }
}

//delete -> pakai parameter
export const deleteUser = async (req, res) => {
    try {
        const result = await prisma.user.delete({
            where: {
                id: Number(req.params.id)
            },
        })
        res.status(200).json(
            {
                message: "data berikut berhasil dihapus",
                data: result
            }
        )
    } catch (error) {
        res.status(400).json({ msg: error.message })
    }
}