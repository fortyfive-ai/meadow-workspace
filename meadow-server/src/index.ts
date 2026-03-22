import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { prisma } from './context.js';
import type { Context } from './context.js';

const typeDefs = `#graphql
  type User {
    id: ID!
    email: String!
    name: String
    createdAt: String!
  }

  type Query {
    hello: String
    users: [User!]!
    user(id: ID!): User
  }

  type Mutation {
    createUser(email: String!, name: String): User!
  }
`;

const resolvers = {
  Query: {
    hello: () => 'Hello from Meadow!',
    users: (_parent: unknown, _args: unknown, context: Context) => {
      return context.prisma.user.findMany();
    },
    user: (_parent: unknown, args: { id: string }, context: Context) => {
      return context.prisma.user.findUnique({ where: { id: args.id } });
    },
  },
  Mutation: {
    createUser: (
      _parent: unknown,
      args: { email: string; name?: string },
      context: Context
    ) => {
      return context.prisma.user.create({
        data: { email: args.email, name: args.name },
      });
    },
  },
};

const server = new ApolloServer<Context>({ typeDefs, resolvers });

const { url } = await startStandaloneServer(server, {
  context: async () => ({ prisma }),
  listen: { port: 4000 },
});

console.log(`Server ready at: ${url}`);
