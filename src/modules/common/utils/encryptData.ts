import * as bcrypt from 'bcrypt';

const encryptData = async (data: string): Promise<string> => {
  return await bcrypt.hash(data, 10);
};

const compareData = async (data: string, hash: string): Promise<boolean> => {
  return await bcrypt.compare(data, hash);
};

export { encryptData, compareData };
