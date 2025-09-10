import { User } from "@repo/types/user";
import { faker } from '@faker-js/faker';
import { v7 as uuidv7 } from 'uuid';

const firstName = faker.person.firstName();
const lastName = faker.person.lastName();

// export const mockUser: User = {
//   id: uuidv4(),
//   name: `${firstName} ${lastName}`,
//   email: faker.internet.email({ firstName, lastName, provider: 'barnia.com' }),
//   avatar: faker.image.avatar(),
// };

export const mockUser: User = {
  id: "01965a34-79df-77be-a1aa-393aa8dbaec2",
  name: "Alexander Eklund",
  email: faker.internet.email({ firstName: "Alexander", lastName: "Eklund", provider: "barnia.com" }),
  avatar: faker.image.avatar(),
};
