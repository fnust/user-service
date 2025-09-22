import * as bcrypt from 'bcrypt';

export const hash = async (data: string): Promise<string> => {
    const saltRounds = 10;
    const salt = await bcrypt.genSalt(saltRounds);

    return bcrypt.hash(data, salt);
};

export const verify = (data: string, hashedData: string) => {
    return bcrypt.compare(data, hashedData);
};
