import User from "../models/user";

export interface IUserInput {
  id?: number;
  email: string;
  firstName: string;
  lastName: string;
  address: string;
}

const createNewUser = async (data: IUserInput) => {
  try {
    console.log("Dữ liệu đầu vào:", data);
    const user = await User.create({
      email: data.email,
      first_name: data.firstName,
      last_name: data.lastName,
      address: data.address,
    });
    return user;
  } catch (err: any) {
    console.error("❌ Sequelize error:", err.message);
    console.error(err);
    throw err;
  }
};

const getAllUser = async () => {
  return await User.findAll();
};

const getUserInfoById = async (userId: string | number) => {
  return await User.findByPk(userId);
};

const updateUserData = async (data: IUserInput) => {
  return await User.update(
    {
      email: data.email,
      first_name: data.firstName,
      last_name: data.lastName,
      address: data.address,
    },
    { where: { id: data.id } }
  );
};

const deleteUserById = async (userId: string | number) => {
  return await User.destroy({ where: { id: userId } });
};

export {
  createNewUser,
  getAllUser,
  getUserInfoById,
  updateUserData,
  deleteUserById,
};
