import { faker } from "@faker-js/faker";

export type Person = {
  id: string;
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  age: string;
};

/** Builds a unique fake person; pass overrides for the fields a test cares about. */
export function createPerson(overrides: Partial<Person> = {}): Person {
  const unique = faker.string.alphanumeric({ length: 8, casing: "lower" });
  return {
    id: String(faker.number.int({ min: 1000, max: 9999 })),
    firstName: `QA-${faker.person.firstName()}`,
    lastName: faker.person.lastName(),
    username: `@qa-${unique}`,
    email: `qa-${unique}@example.com`,
    age: String(faker.number.int({ min: 18, max: 65 })),
    ...overrides,
  };
}
